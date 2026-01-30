import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { OKTA_CLIENT } from './auth.tokens';
import { OktaAuthClient } from '../../integrations/okta/okta.client';

@Injectable()
export class AuthService {
  constructor(
    @Inject(OKTA_CLIENT) private readonly okta: OktaAuthClient,
    private readonly config: ConfigService,
  ) {}

  isLocalBypassEnabled() {
    return this.config.get<string>('NODE_ENV') === 'local';
  }

  async validate(token: string) {
    return this.okta.validateToken(token);
  }
}
