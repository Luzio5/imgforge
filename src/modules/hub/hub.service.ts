import { Injectable } from '@nestjs/common';
import { AuditService } from '../audit/audit.service';

@Injectable()
export class HubService {
  constructor(private readonly audit: AuditService) {}

  emit(type: string, actor: string, payload: Record<string, unknown>) {
    return this.audit.record(type, actor, payload);
  }
}
