import { Injectable, NotFoundException } from '@nestjs/common';
import { ImageEntity } from '../../common/entities/image';
import { MemoryStore } from '../../common/stores/memory.store';
import { nowIso, simpleId } from '../../common/utils';
import { RegistryService } from '../registry/registry.service';
import { HubService } from '../hub/hub.service';

@Injectable()
export class ImageService {
  private store = new MemoryStore<ImageEntity>();

  constructor(
    private readonly registry: RegistryService,
    private readonly hub: HubService,
  ) {}

  list() {
    return this.store.all();
  }

  get(id: string) {
    const image = this.store.get(id);
    if (!image) throw new NotFoundException('Image not found');
    return image;
  }

  async create(name: string, repository: string, actor = 'system') {
    const repoExists = await this.registry.repositoryExists(repository);
    if (!repoExists) {
      throw new NotFoundException('Repository not found');
    }
    const now = nowIso();
    const image: ImageEntity = {
      id: simpleId('img'),
      name,
      repository,
      status: 'ready',
      createdAt: now,
      updatedAt: now,
    };
    this.store.set(image);
    this.hub.emit('image.created', actor, { imageId: image.id });
    return image;
  }

  async patch(id: string, reason: string, actor = 'system') {
    const image = this.get(id);
    const updated: ImageEntity = {
      ...image,
      status: 'patched',
      updatedAt: nowIso(),
    };
    this.store.set(updated);
    this.hub.emit('image.patched', actor, { imageId: id, reason });
    return updated;
  }

  delete(id: string, actor = 'system') {
    this.get(id);
    this.store.delete(id);
    this.hub.emit('image.deleted', actor, { imageId: id });
    return { id };
  }
}
