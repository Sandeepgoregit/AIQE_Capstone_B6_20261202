import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class UserProfilePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  async open(username: string): Promise<void> {
    await this.navigateTo(`/${encodeURIComponent(username)}`);
  }

  profileHeading(displayName: string): Locator {
    return this.page.getByRole('heading', { name: displayName, exact: true });
  }
}
