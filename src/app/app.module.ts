import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AuthModule } from '../modules/auth/auth.module';
import { ImageModule } from '../modules/image/image.module';
import { ParameterModule } from '../modules/parameter/parameter.module';
import { BuildModule } from '../modules/build/build.module';
import { RegistryModule } from '../modules/registry/registry.module';
import { AuditModule } from '../modules/audit/audit.module';
import { HubModule } from '../modules/hub/hub.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    AuthModule,
    ImageModule,
    ParameterModule,
    BuildModule,
    RegistryModule,
    AuditModule,
    HubModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
