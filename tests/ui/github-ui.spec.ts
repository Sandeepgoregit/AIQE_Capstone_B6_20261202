import { test, expect } from '../../src/fixtures/uiFixtures';
import { ScreenshotUtil } from '../../src/utils/ScreenshotUtil';
import githubData from '../../test-data/github.json';

// Run the repository UI checks for every configured public repository.
for (const repositoryData of githubData.repositories) {
  test(`opens ${repositoryData.fullName} and verifies its heading`, async ({ page, repositoryPage }, testInfo) => {
    await repositoryPage.open(repositoryData.owner, repositoryData.name);

    await expect(repositoryPage.repositoryIdentity(repositoryData.name)).toBeVisible();
    await expect(page).toHaveTitle(new RegExp(repositoryData.titlePattern));
    await ScreenshotUtil.capture(page, testInfo, repositoryData.screenshotName);
  });
}

// Run the profile UI checks for every configured public organization.
for (const profileData of githubData.profiles) {
  test(`opens the ${profileData.displayName} profile and verifies its display name`, async ({ page, userProfilePage }, testInfo) => {
    await userProfilePage.open(profileData.username);

    await expect(userProfilePage.profileHeading(profileData.displayName)).toBeVisible();
    await ScreenshotUtil.capture(page, testInfo, `user-profile-${profileData.username}`);
  });
}

// Run repository search checks for every configured query and expected result.
for (const searchData of githubData.searches) {
  test(`searches GitHub repositories and finds ${searchData.expectedRepository}`, async ({ page, repositorySearchPage }, testInfo) => {
    await repositorySearchPage.searchRepositories(searchData.query);

    const repositoryLink = repositorySearchPage.repositoryLink(searchData.expectedRepository);
    await expect(repositoryLink).toBeVisible();
    await ScreenshotUtil.capture(page, testInfo, `repository-search-${searchData.query}`);
  });
}
  // Run search for invalid repository and verify that no results are found.
 for (const searchData of githubData.invalidRepositories) {
  test(`searches GitHub repositories with invalid query ${searchData.owner } and finds no results`, async ({ page, repositorySearchPage }, testInfo) => {
    await repositorySearchPage.searchRepositories(searchData.name);
    const repositoryLink = repositorySearchPage.repositoryLink(searchData.name);
    await expect(repositoryLink).not.toBeVisible();
    await ScreenshotUtil.capture(page, testInfo, `repository-search-${searchData.name}`);

  });
 }
