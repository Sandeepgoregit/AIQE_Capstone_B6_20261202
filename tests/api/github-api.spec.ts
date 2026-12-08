import { test, expect } from '../../src/fixtures/apiFixtures';
import githubData from '../../test-data/github.json';

interface RepositoryResponse {
  name: string;
  full_name: string;
  private: boolean;
  default_branch: string;
}

interface UserResponse {
  login: string;
  type: string;
  public_repos: number;
}

interface ErrorResponse {
  message: string;
}

test('gets public repository details', async ({ githubApi }) => {
  const response = await githubApi.getRepository(
    githubData.repository.owner,
    githubData.repository.name,
  );
  expect(response.status()).toBe(200);

  const repository = await response.json() as RepositoryResponse;
  expect(repository.full_name).toBe(githubData.repository.fullName);
  expect(repository.name).toBe(githubData.repository.name);
  expect(repository.private).toBe(false);
  expect(repository.default_branch).toBeTruthy();
});

test('gets a public user profile', async ({ githubApi }) => {
  const response = await githubApi.getUser(githubData.profile.username);
  expect(response.status()).toBe(200);

  const user = await response.json() as UserResponse;
  expect(user.login.toLowerCase()).toBe(githubData.profile.username);
  expect(user.type).toBe('Organization');
  expect(user.public_repos).toBeGreaterThan(0);
});

test('returns a clear not-found error for an unknown repository', async ({ githubApi }) => {
  const response = await githubApi.getRepository(
    githubData.invalidRepository.owner,
    githubData.invalidRepository.name,
  );
  expect(response.status()).toBe(404);

  const error = await response.json() as ErrorResponse;
  expect(error.message).toBe('Not Found');
});
