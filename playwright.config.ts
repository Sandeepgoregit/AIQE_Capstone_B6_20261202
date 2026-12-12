import { defineConfig, devices } from '@playwright/test';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { env } from './src/config/env';

const authStatePath = path.resolve(__dirname, 'playwright/.auth/github-user.json');
const runAuthenticatedTests = process.env.RUN_GITHUB_AUTH_TESTS === 'true';

if (runAuthenticatedTests && !existsSync(authStatePath)) {
  throw new Error(
    'GitHub authenticated tests require playwright/.auth/github-user.json. Run "npm run auth:setup" and sign in manually first.',
  );
}

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['allure-playwright', { resultsDir: 'allure-results' }],
  ],
  use: {
    baseURL: env.githubUiUrl,
    actionTimeout: 10_000,
    navigationTimeout: 30_000,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      testIgnore: '**/*.authenticated.spec.ts',
      use: { ...devices['Desktop Chrome'] },
    },
    ...(runAuthenticatedTests
      ? [
          {
            name: 'github-authenticated',
            testMatch: '**/*.authenticated.spec.ts',
            use: {
              ...devices['Desktop Chrome'],
              storageState: authStatePath,
            },
          },
        ]
      : []),
  ],
});
