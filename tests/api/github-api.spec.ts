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

// Run the same repository contract checks against every dataset entry.
for (const repositoryData of githubData.repositories) {
  test(`gets public repository details for ${repositoryData.fullName}`, async ({ githubApi }) => {
    const response = await githubApi.getRepository(repositoryData.owner, repositoryData.name);
    expect(response.status()).toBe(200);

    const repository = await response.json() as RepositoryResponse;
    expect(repository.full_name).toBe(repositoryData.fullName);
    expect(repository.name).toBe(repositoryData.name);
    expect(repository.private).toBe(false);
    expect(repository.default_branch).toBeTruthy();
  });
}

// Run the same organization profile checks against every dataset entry.
for (const profileData of githubData.profiles) {
  test(`gets public profile details for ${profileData.username}`, async ({ githubApi }) => {
    const response = await githubApi.getUser(profileData.username);
    expect(response.status()).toBe(200);

    const user = await response.json() as UserResponse;
    expect(user.login.toLowerCase()).toBe(profileData.username);
    expect(user.type).toBe('Organization');
    expect(user.public_repos).toBeGreaterThan(0);
  });
}

// Run the not-found contract against each deliberately invalid repository.
for (const invalidRepository of githubData.invalidRepositories) {
  test(`returns a clear not-found error for ${invalidRepository.owner}/${invalidRepository.name}`, async ({ githubApi }) => {
    const response = await githubApi.getRepository(
      invalidRepository.owner,
      invalidRepository.name,
    );
    expect(response.status()).toBe(404);

    const error = await response.json() as ErrorResponse;
    expect(error.message).toBe('Not Found');
  });
}
