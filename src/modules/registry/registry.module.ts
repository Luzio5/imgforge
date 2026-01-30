import { Module } from '@nestjs/common';
import { RegistryService } from './registry.service';
import { MockEcrClient } from '../../integrations/ecr/ecr.client';
import { ECR_CLIENT } from './registry.tokens';

@Module({
  providers: [
    RegistryService,
    {
      provide: ECR_CLIENT,
      useClass: MockEcrClient,
    },
  ],
  exports: [RegistryService],
})
export class RegistryModule {}
