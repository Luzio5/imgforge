import { Inject, Injectable } from '@nestjs/common';
import { ECR_CLIENT } from './registry.tokens';
import { EcrRegistryClient } from '../../integrations/ecr/ecr.client';

@Injectable()
export class RegistryService {
  constructor(@Inject(ECR_CLIENT) private readonly ecr: EcrRegistryClient) {}

  async repositoryExists(repo: string) {
    return this.ecr.repositoryExists(repo);
  }

  async tagExists(repo: string, tag: string) {
    return this.ecr.tagExists(repo, tag);
  }
}
