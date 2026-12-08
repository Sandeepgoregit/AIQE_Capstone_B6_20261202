import type { Page, TestInfo } from '@playwright/test';

export class ScreenshotUtil {
  static async capture(page: Page, testInfo: TestInfo, name: string): Promise<void> {
    const path = testInfo.outputPath(`${name}.png`);
    await page.screenshot({ path, fullPage: true });
    await testInfo.attach(name, { path, contentType: 'image/png' });
  }
}
