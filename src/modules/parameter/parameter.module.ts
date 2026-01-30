import { Module } from '@nestjs/common';
import { ParameterService } from './parameter.service';
import { ParameterController } from './parameter.controller';
import { ImageModule } from '../image/image.module';
import { HubModule } from '../hub/hub.module';

@Module({
  imports: [ImageModule, HubModule],
  providers: [ParameterService],
  controllers: [ParameterController],
  exports: [ParameterService],
})
export class ParameterModule {}
