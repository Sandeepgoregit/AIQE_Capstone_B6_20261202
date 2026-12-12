const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const statePath = path.resolve(__dirname, '../playwright/.auth/github-user.json');

if (!fs.existsSync(statePath)) {
  console.error('GitHub authenticated tests need playwright/.auth/github-user.json. Run "npm run auth:setup" and sign in manually first.');
  process.exit(1);
}

const result = spawnSync(
  process.execPath,
  [require.resolve('@playwright/test/cli'), 'test', '--project=github-authenticated'],
  {
    env: { ...process.env, RUN_GITHUB_AUTH_TESTS: 'true' },
    stdio: 'inherit',
  },
);

if (result.error) {
  console.error(`Could not start authenticated Playwright tests: ${result.error.message}`);
  process.exitCode = 1;
} else {
  process.exitCode = result.status === null ? 1 : result.status;
}
