export interface EcrRegistryClient {
  repositoryExists(repo: string): Promise<boolean>;
  tagExists(repo: string, tag: string): Promise<boolean>;
}

export class MockEcrClient implements EcrRegistryClient {
  async repositoryExists(_repo: string): Promise<boolean> {
    return true;
  }

  async tagExists(_repo: string, _tag: string): Promise<boolean> {
    return true;
  }
}
