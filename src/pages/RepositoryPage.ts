import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class RepositoryPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(owner: string, repository: string): Promise<void> {
    await this.navigateTo(`/${encodeURIComponent(owner)}/${encodeURIComponent(repository)}`);
  }

  repositoryHeading(repository: string): Locator {
    return this.page.getByRole('heading', { name: repository, exact: true });
  }
}
