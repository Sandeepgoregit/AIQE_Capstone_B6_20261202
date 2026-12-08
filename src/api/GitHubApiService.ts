import type { APIRequestContext, APIResponse } from '@playwright/test';

export interface CreateRepositoryRequest {
  name: string;
  private: boolean;
  auto_init: boolean;
}

export class GitHubApiService {
  constructor(private readonly request: APIRequestContext) {}

  getRepository(owner: string, repository: string): Promise<APIResponse> {
    return this.request.get(`/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repository)}`);
  }

  getUser(username: string): Promise<APIResponse> {
    return this.request.get(`/users/${encodeURIComponent(username)}`);
  }

  getAuthenticatedUser(): Promise<APIResponse> {
    return this.request.get('/user');
  }

  createRepository(data: CreateRepositoryRequest): Promise<APIResponse> {
    return this.request.post('/user/repos', { data });
  }

  deleteRepository(owner: string, repository: string): Promise<APIResponse> {
    return this.request.delete(`/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repository)}`);
  }
}
