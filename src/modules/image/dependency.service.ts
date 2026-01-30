import { Injectable, NotFoundException } from '@nestjs/common';
import { DependencyEntity } from '../../common/entities/dependency';
import { MemoryStore } from '../../common/stores/memory.store';
import { nowIso, simpleId } from '../../common/utils';
import { ImageService } from './image.service';
import { HubService } from '../hub/hub.service';

@Injectable()
export class DependencyService {
  private store = new MemoryStore<DependencyEntity>();

  constructor(
    private readonly images: ImageService,
    private readonly hub: HubService,
  ) {}

  list() {
    return this.store.all();
  }

  create(fromImageId: string, toImageId: string, tag: string, actor = 'system') {
    this.images.get(fromImageId);
    this.images.get(toImageId);
    const dep: DependencyEntity = {
      id: simpleId('dep'),
      fromImageId,
      toImageId,
      tag,
      createdAt: nowIso(),
    };
    this.store.set(dep);
    this.hub.emit('dependency.created', actor, { dependencyId: dep.id });
    return dep;
  }

  delete(id: string, actor = 'system') {
    const dep = this.store.get(id);
    if (!dep) throw new NotFoundException('Dependency not found');
    this.store.delete(id);
    this.hub.emit('dependency.deleted', actor, { dependencyId: id });
    return { id };
  }
}
