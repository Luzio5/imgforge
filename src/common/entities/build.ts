export type BuildStatus = 'planned' | 'running' | 'succeeded' | 'failed';

export interface BuildPlan {
  id: string;
  imageId: string;
  tag: string;
  status: BuildStatus;
  createdAt: string;
  updatedAt: string;
}
