import { Injectable } from '@nestjs/common';
import { AuditEvent } from '../../common/entities/audit';
import { MemoryStore } from '../../common/stores/memory.store';
import { nowIso, simpleId } from '../../common/utils';

@Injectable()
export class AuditService {
  private store = new MemoryStore<AuditEvent>();

  record(type: string, actor: string, payload: Record<string, unknown>) {
    const event: AuditEvent = {
      id: simpleId('audit'),
      type,
      actor,
      payload,
      createdAt: nowIso(),
    };
    this.store.set(event);
    return event;
  }

  list() {
    return this.store.all();
  }
}
