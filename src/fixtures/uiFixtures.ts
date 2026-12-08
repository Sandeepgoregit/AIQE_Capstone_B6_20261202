import { test as base, expect } from '@playwright/test';
import { RepositoryPage } from '../pages/RepositoryPage';
import { RepositorySearchPage } from '../pages/RepositorySearchPage';
import { UserProfilePage } from '../pages/UserProfilePage';

interface UiFixtures {
  repositoryPage: RepositoryPage;
  repositorySearchPage: RepositorySearchPage;
  userProfilePage: UserProfilePage;
}

export const test = base.extend<UiFixtures>({
  repositoryPage: async ({ page }, use) => {
    await use(new RepositoryPage(page));
  },
  repositorySearchPage: async ({ page }, use) => {
    await use(new RepositorySearchPage(page));
  },
  userProfilePage: async ({ page }, use) => {
    await use(new UserProfilePage(page));
  },
});

export { expect };
