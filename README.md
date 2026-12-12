# GitHub UI and API Automation Capstone

Playwright + TypeScript framework for public GitHub UI/API checks, with an opt-in repository lifecycle scenario.

## Requirements

- Node.js LTS
- npm
- Playwright Chromium browser

## Setup

```powershell
npm ci
npx playwright install chromium
Copy-Item .env.example .env
```

Public tests use GitHub's public endpoints and require no token. The optional repository lifecycle test creates and deletes a **private** repository. It stays skipped unless both `GITHUB_TOKEN` and `RUN_DESTRUCTIVE_TESTS=true` are set in `.env`. Use a token scoped only as needed for creating and deleting repositories. The test attempts cleanup even if its UI assertion fails.

Never commit `.env` or paste tokens into source code, prompts, reports, or screenshots.

## Run

```powershell
npm run typecheck
npm run test:ui
npm run test:api
npm test
```

Playwright writes Allure result data to `allure-results/` during test runs. Generate and open the HTML report with:

```powershell
npm run allure:generate
npm run allure:open
```

The generated report is written to `allure-report/`. Both Allure output directories are ignored by Git. Allure report generation requires a Java runtime available on `PATH`. The existing Playwright HTML report remains available at `playwright-report/`.

The lifecycle test is intentionally skipped by default. To explicitly opt in, set the two environment variables in `.env`, then run:

```powershell
npm run test:e2e
```

### Optional authenticated UI tests

The regular UI/API tests do not require a GitHub login. To create or refresh local browser state for the optional authenticated settings-page test, run:

```powershell
npm run auth:setup
```

A headed Chromium window opens at GitHub's sign-in page. Sign in and complete MFA yourself, then return to the terminal and press Enter. The script checks access to GitHub account settings and saves the state to `playwright/.auth/github-user.json`. This file contains sensitive session data; it is ignored by Git and must not be shared. Run `npm run auth:setup` again to refresh it after it expires.

Run only the authenticated test with:

```powershell
npm run test:auth
```

This command fails with setup instructions if the state file is missing. The authenticated project is enabled only for this command; `npm test` and the existing public tests do not depend on a GitHub session. The setup flow does not capture login credentials or API tokens; the saved state contains session cookies and must be treated as sensitive.

Playwright HTML report: `playwright-report/`  
Allure results/report: `allure-results/`, `allure-report/`
Screenshots and test output: `test-results/`

## Framework layout

- `src/config/env.ts`: dotenv-backed, validated application URLs and opt-in flags
- `src/pages/`: BasePage and GitHub Page Objects
- `src/api/GitHubApiService.ts`: reusable GitHub REST API methods
- `src/fixtures/apiFixtures.ts`: API request context and `GitHubApiService` fixture
- `src/fixtures/uiFixtures.ts`: UI page object fixtures
- `src/utils/ScreenshotUtil.ts`: UI screenshot capture and report attachments
- `test-data/github.json`: reusable datasets for data-driven UI and API tests
- `tests/ui/`, `tests/api/`, `tests/e2e/`: UI, API, and combined scenarios
- `tests/authenticated/`: optional tests using the local Playwright storage state
- `scripts/save-github-auth-state.js`: manual headed-browser state capture
- `Artifacts/`: capstone problem statement and project evidence documents

Review AI-generated work and test results before relying on or presenting them. See [AI usage evidence guidance](Artifacts/AI_USAGE.md).
See the [capstone implementation plan](Artifacts/IMPLEMENTATION_PLAN.md) for phase gates, deliverables, and completion criteria.
Before submission, review the [requirements traceability matrix](Artifacts/REQUIREMENTS_TRACEABILITY.md), [responsible AI checklist](Artifacts/RESPONSIBLE_AI_CHECKLIST.md), and [presentation/demo/Viva notes](Artifacts/PRESENTATION_DEMO_VIVA.md).

## Adding data-driven cases

Add scenarios to the arrays in `test-data/github.json`, then run the relevant test command. The UI and API specs iterate over those arrays with `for...of`, so each entry becomes an independent Playwright test with a descriptive name. Keep each dataset entry self-contained and use stable public GitHub resources to avoid flaky results.
