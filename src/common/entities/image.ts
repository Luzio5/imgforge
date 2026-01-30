export type ImageStatus = 'draft' | 'ready' | 'patched' | 'deleted';

export interface ImageEntity {
  id: string;
  name: string;
  repository: string;
  status: ImageStatus;
  createdAt: string;
  updatedAt: string;
}
