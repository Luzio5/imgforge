import { Module } from '@nestjs/common';
import { BuildService } from './build.service';
import { BuildController } from './build.controller';
import { ImageModule } from '../image/image.module';
import { RegistryModule } from '../registry/registry.module';
import { HubModule } from '../hub/hub.module';

@Module({
  imports: [ImageModule, RegistryModule, HubModule],
  providers: [BuildService],
  controllers: [BuildController],
})
export class BuildModule {}
