const fs = require('node:fs/promises');
const path = require('node:path');
const readline = require('node:readline');
const { chromium } = require('@playwright/test');

const statePath = path.resolve(__dirname, '../playwright/.auth/github-user.json');

async function saveGitHubAuthState() {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();
  const terminal = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  try {
    await page.goto('https://github.com/login');
    console.log('Sign in to GitHub in the browser and complete any MFA. Do not enter credentials in this terminal.');
    await new Promise((resolve) => terminal.question('When signed in, press Enter to continue: ', resolve));

    await page.goto('https://github.com/settings/profile');
    if (new URL(page.url()).pathname.startsWith('/login')) {
      throw new Error('GitHub still shows the login page. Sign in in the browser, then run npm run auth:setup again.');
    }

    await fs.mkdir(path.dirname(statePath), { recursive: true });
    await context.storageState({ path: statePath });
    console.log('GitHub browser state saved locally. The state file contents were not displayed.');
  } finally {
    terminal.close();
    await browser.close();
  }
}

saveGitHubAuthState().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
