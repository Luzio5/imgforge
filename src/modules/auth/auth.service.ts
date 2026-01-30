import { Inject, Injectable } from '@nestjs/common';
import { OKTA_CLIENT } from './auth.tokens';
import { OktaAuthClient } from '../../integrations/okta/okta.client';

@Injectable()
export class AuthService {
  constructor(@Inject(OKTA_CLIENT) private readonly okta: OktaAuthClient) {}

  async validate(token: string) {
    return this.okta.validateToken(token);
  }
}
