import { test as base, expect } from '@playwright/test';
import { GitHubApiService } from '../api/GitHubApiService';
import { env } from '../config/env';

interface ApiFixtures {
  githubApi: GitHubApiService;
}

export const test = base.extend<ApiFixtures>({
  githubApi: async ({ playwright }, use) => {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
    };

    if (env.githubToken) {
      headers.Authorization = `Bearer ${env.githubToken}`;
    }

    const request = await playwright.request.newContext({
      baseURL: env.githubApiUrl,
      extraHTTPHeaders: headers,
      timeout: 30_000,
    });

    try {
      await use(new GitHubApiService(request));
    } finally {
      await request.dispose();
    }
  },
});

export { expect };
