import { Injectable, NotFoundException } from '@nestjs/common';
import { ParameterEntity } from '../../common/entities/parameter';
import { MemoryStore } from '../../common/stores/memory.store';
import { nowIso, simpleId } from '../../common/utils';
import { ImageService } from '../image/image.service';
import { HubService } from '../hub/hub.service';

@Injectable()
export class ParameterService {
  private store = new MemoryStore<ParameterEntity>();

  constructor(
    private readonly images: ImageService,
    private readonly hub: HubService,
  ) {}

  list() {
    return this.store.all();
  }

  create(imageId: string, key: string, value: string, actor = 'system') {
    this.images.get(imageId);
    const now = nowIso();
    const param: ParameterEntity = {
      id: simpleId('param'),
      imageId,
      key,
      value,
      createdAt: now,
      updatedAt: now,
    };
    this.store.set(param);
    this.hub.emit('parameter.created', actor, { parameterId: param.id });
    return param;
  }

  update(id: string, value: string, actor = 'system') {
    const param = this.store.get(id);
    if (!param) throw new NotFoundException('Parameter not found');
    const updated = { ...param, value, updatedAt: nowIso() };
    this.store.set(updated);
    this.hub.emit('parameter.updated', actor, { parameterId: id });
    return updated;
  }

  delete(id: string, actor = 'system') {
    const param = this.store.get(id);
    if (!param) throw new NotFoundException('Parameter not found');
    this.store.delete(id);
    this.hub.emit('parameter.deleted', actor, { parameterId: id });
    return { id };
  }
}
