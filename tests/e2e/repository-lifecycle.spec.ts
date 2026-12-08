import { mergeTests } from '@playwright/test';
import { test as apiTest, expect } from '../../src/fixtures/apiFixtures';
import { test as uiTest } from '../../src/fixtures/uiFixtures';
import { env } from '../../src/config/env';

const test = mergeTests(apiTest, uiTest);

interface AuthenticatedUserResponse {
  login: string;
}

test.skip(
  !env.githubToken || !env.runDestructiveTests,
  'Requires GITHUB_TOKEN and RUN_DESTRUCTIVE_TESTS=true; creates and deletes a private repository.',
);

test('creates a repository through the API, verifies it in UI, then deletes it', async ({
  githubApi,
  repositoryPage,
}) => {
  const userResponse = await githubApi.getAuthenticatedUser();
  expect(userResponse.status()).toBe(200);
  const user = await userResponse.json() as AuthenticatedUserResponse;
  const repositoryName = `playwright-capstone-${Date.now()}`;
  let created = false;

  try {
    const createResponse = await githubApi.createRepository({
      name: repositoryName,
      private: true,
      auto_init: true,
    });
    expect(createResponse.status()).toBe(201);
    created = true;

    await repositoryPage.open(user.login, repositoryName);
    await expect(repositoryPage.repositoryHeading(repositoryName)).toBeVisible();
  } finally {
    if (created) {
      const deleteResponse = await githubApi.deleteRepository(user.login, repositoryName);
      expect(deleteResponse.status()).toBe(204);

      const verifyDeletedResponse = await githubApi.getRepository(user.login, repositoryName);
      expect(verifyDeletedResponse.status()).toBe(404);
    }
  }
});
