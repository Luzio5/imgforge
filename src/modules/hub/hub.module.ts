import { Module } from '@nestjs/common';
import { HubService } from './hub.service';
import { AuditModule } from '../audit/audit.module';

@Module({
  imports: [AuditModule],
  providers: [HubService],
  exports: [HubService],
})
export class HubModule {}
