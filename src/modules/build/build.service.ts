import { Injectable, NotFoundException } from '@nestjs/common';
import { BuildPlan } from '../../common/entities/build';
import { MemoryStore } from '../../common/stores/memory.store';
import { nowIso, simpleId } from '../../common/utils';
import { ImageService } from '../image/image.service';
import { RegistryService } from '../registry/registry.service';
import { HubService } from '../hub/hub.service';

@Injectable()
export class BuildService {
  private store = new MemoryStore<BuildPlan>();

  constructor(
    private readonly images: ImageService,
    private readonly registry: RegistryService,
    private readonly hub: HubService,
  ) {}

  list() {
    return this.store.all();
  }

  plan(imageId: string, tag: string, actor = 'system') {
    this.images.get(imageId);
    const now = nowIso();
    const plan: BuildPlan = {
      id: simpleId('plan'),
      imageId,
      tag,
      status: 'planned',
      createdAt: now,
      updatedAt: now,
    };
    this.store.set(plan);
    this.hub.emit('build.planned', actor, { planId: plan.id });
    return plan;
  }

  async apply(id: string, actor = 'system') {
    const plan = this.store.get(id);
    if (!plan) throw new NotFoundException('Build plan not found');
    const image = this.images.get(plan.imageId);
    const tagExists = await this.registry.tagExists(image.repository, plan.tag);
    if (tagExists) {
      const updated = { ...plan, status: 'succeeded', updatedAt: nowIso() };
      this.store.set(updated);
      this.hub.emit('build.completed', actor, { planId: id, reused: true });
      return updated;
    }
    const updated = { ...plan, status: 'running', updatedAt: nowIso() };
    this.store.set(updated);
    this.hub.emit('build.started', actor, { planId: id });
    const done = { ...updated, status: 'succeeded', updatedAt: nowIso() };
    this.store.set(done);
    this.hub.emit('build.completed', actor, { planId: id, reused: false });
    return done;
  }
}
