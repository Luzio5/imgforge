export interface OktaAuthClient {
  validateToken(token: string): Promise<{ actor: string; scopes: string[] }>;
}

export class MockOktaClient implements OktaAuthClient {
  async validateToken(token: string): Promise<{ actor: string; scopes: string[] }> {
    if (!token || token.startsWith('invalid')) {
      throw new Error('Invalid token');
    }
    return { actor: 'demo-user', scopes: ['images:read', 'images:write'] };
  }
}
