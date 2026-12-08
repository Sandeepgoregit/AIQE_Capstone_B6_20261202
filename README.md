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

The lifecycle test is intentionally skipped by default. To explicitly opt in, set the two environment variables in `.env`, then run:

```powershell
npm run test:e2e
```

Playwright HTML report: `playwright-report/`  
Screenshots and test output: `test-results/`

## Framework layout

- `src/config/env.ts`: dotenv-backed, validated application URLs and opt-in flags
- `src/pages/`: BasePage and GitHub Page Objects
- `src/api/GitHubApiService.ts`: reusable GitHub REST API methods
- `src/fixtures/apiFixtures.ts`: API request context and `GitHubApiService` fixture
- `src/fixtures/uiFixtures.ts`: UI page object fixtures
- `src/utils/ScreenshotUtil.ts`: UI screenshot capture and report attachments
- `test-data/github.json`: reusable public test data
- `tests/ui/`, `tests/api/`, `tests/e2e/`: UI, API, and combined scenarios
- `Artifacts/`: capstone problem statement and project evidence documents

Review AI-generated work and test results before relying on or presenting them. See [AI usage evidence guidance](Artifacts/AI_USAGE.md).
See the [capstone implementation plan](Artifacts/IMPLEMENTATION_PLAN.md) for phase gates, deliverables, and completion criteria.
