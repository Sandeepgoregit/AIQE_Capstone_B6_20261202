import { test, expect } from '../../src/fixtures/uiFixtures';
import { ScreenshotUtil } from '../../src/utils/ScreenshotUtil';
import githubData from '../../test-data/github.json';

test('opens a public repository and verifies its heading', async ({ page, repositoryPage }, testInfo) => {
  await repositoryPage.open(githubData.repository.owner, githubData.repository.name);

  await expect(repositoryPage.repositoryHeading(githubData.repository.name)).toBeVisible();
  await expect(page).toHaveTitle(/TypeScript/);
  await ScreenshotUtil.capture(page, testInfo, 'repository-details');
});

test('opens the Microsoft profile and verifies its display name', async ({ page, userProfilePage }, testInfo) => {
  await userProfilePage.open(githubData.profile.username);

  await expect(userProfilePage.profileHeading(githubData.profile.displayName)).toBeVisible();
  await ScreenshotUtil.capture(page, testInfo, 'user-profile');
});

test('searches GitHub repositories and finds microsoft/TypeScript', async ({ page, repositorySearchPage }, testInfo) => {
  await repositorySearchPage.searchRepositories(githubData.search.query);

  const repositoryLink = repositorySearchPage.repositoryLink(githubData.search.expectedRepository);
  await expect(repositoryLink).toBeVisible();
  await ScreenshotUtil.capture(page, testInfo, 'repository-search');
});
