import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { MockOktaClient } from '../../integrations/okta/okta.client';
import { OKTA_CLIENT } from './auth.tokens';

@Module({
  providers: [
    AuthService,
    {
      provide: OKTA_CLIENT,
      useClass: MockOktaClient,
    },
  ],
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule {}
