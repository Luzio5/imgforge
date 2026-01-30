import { Module } from '@nestjs/common';
import { ImageService } from './image.service';
import { ImageController } from './image.controller';
import { RegistryModule } from '../registry/registry.module';
import { HubModule } from '../hub/hub.module';
import { DependencyService } from './dependency.service';
import { DependencyController } from './dependency.controller';

@Module({
  imports: [RegistryModule, HubModule],
  providers: [ImageService, DependencyService],
  controllers: [ImageController, DependencyController],
  exports: [ImageService, DependencyService],
})
export class ImageModule {}
