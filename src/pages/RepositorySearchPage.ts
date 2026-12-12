import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class RepositorySearchPage extends BasePage {
  noResultsFound(): any {
    throw new Error('Method not implemented.');
  }
  constructor(page: Page) {
    super(page);
  }

  async searchRepositories(query: string): Promise<void> {
    const params = new URLSearchParams({ q: query, type: 'repositories' });
    await this.navigateTo(`/search?${params.toString()}`);
  }

  repositoryLink(fullName: string): Locator {
    return this.page.locator(`a[href="/${fullName}"]`).first();
  }
}
