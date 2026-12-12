import { mergeTests } from '@playwright/test';
import { test as apiTest, expect } from '../../src/fixtures/apiFixtures';
import { test as uiTest } from '../../src/fixtures/uiFixtures';
import { env } from '../../src/config/env';

const test = mergeTests(apiTest, uiTest);

interface AuthenticatedUserResponse {
  login: string;
}

// This destructive test runs only when credentials and explicit opt-in are configured.
test.skip(
  !env.githubToken || !env.runDestructiveTests,
  'Requires GITHUB_TOKEN and RUN_DESTRUCTIVE_TESTS=true; creates and deletes a private repository.',
);

// Verify the full repository lifecycle: create through the API, confirm in the UI, and clean up.
test('creates a repository through the API, verifies it in UI, then deletes it', async ({
  githubApi,
  repositoryPage,
}) => {
  // Resolve the authenticated account so the repository is created under the correct owner.
  const userResponse = await githubApi.getAuthenticatedUser();
  expect(userResponse.status()).toBe(200);
  const user = await userResponse.json() as AuthenticatedUserResponse;
  const repositoryName = `playwright-capstone-${Date.now()}`;
  let created = false;

  try {
    // Create a private repository with an initialized README.
    const createResponse = await githubApi.createRepository({
      name: repositoryName,
      private: true,
      auto_init: true,
    });
    expect(createResponse.status()).toBe(201);
    created = true;

    // Confirm that the newly created repository is visible in the GitHub UI.
    await repositoryPage.open(user.login, repositoryName);
    await expect(repositoryPage.repositoryIdentity(repositoryName)).toBeVisible();
  } finally {
    // Always remove the test repository and verify that it no longer exists.
    if (created) {
      const deleteResponse = await githubApi.deleteRepository(user.login, repositoryName);
      expect(deleteResponse.status()).toBe(204);

      const verifyDeletedResponse = await githubApi.getRepository(user.login, repositoryName);
      expect(verifyDeletedResponse.status()).toBe(404);
    }
  }
});
