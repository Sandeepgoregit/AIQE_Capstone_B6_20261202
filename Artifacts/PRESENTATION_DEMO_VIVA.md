# Presentation, Demo, and Viva Notes

## Suggested presentation length

8-10 minutes, followed by 5-10 minutes of questions.

## 1. Introduction

- Project: GitHub UI and REST API automation capstone
- Tools: Playwright, TypeScript, Node.js, GitHub Actions
- Goal: verify meaningful public UI/API behavior with reusable, maintainable automation

## 2. Framework structure

Explain each area:

- `tests/ui/`: repository search, public profile, and repository details
- `tests/api/`: repository details, public profile, and 404 error
- `tests/e2e/`: opt-in repository lifecycle
- `src/pages/`: POM and shared `BasePage`
- `src/api/GitHubApiService.ts`: reusable API operations
- `src/fixtures/`: Playwright fixtures
- `src/config/env.ts`: environment-backed URLs and safety flags
- `test-data/github.json`: shared stable test data
- `src/utils/ScreenshotUtil.ts`: screenshot evidence

## 3. Live demo flow

Run from the project root:

```powershell
npm run typecheck
npm run test:ui
npm run test:api
npm test
```

Demo order:

1. State that public tests require no GitHub credentials.
2. Show the UI test file and one POM assertion.
3. Run `npm run test:ui`.
4. Show the passed HTML report and a screenshot.
5. Run `npm run test:api`.
6. Explain the status, field, and error assertions.
7. Run `npm test` and point out that the lifecycle test is skipped.
8. Open the GitHub Actions workflow, successful run, and report artifact.

Do not show `.env`, tokens, cookies, personal repositories, or private account data.

## 4. Safety and combined scenario

- The lifecycle test creates a private uniquely named repository only after both opt-ins.
- It verifies the repository through UI automation.
- It deletes it in `finally` and verifies the deletion with a 404 response.
- CI explicitly sets the destructive flag to `false`.
- No authorized mutation run is claimed unless the user performs and records one.

## 5. Results to state

- Local public UI/API baseline: 6 tests passed.
- Gated lifecycle: skipped by default.
- CI: workflow run 48006736832 passed on commit `23afbc21133580fb820afceb7749295e7ef65ae1`.
- Report artifact: ID `16143708176`.
- Source: `Artifacts/REQUIREMENTS_TRACEABILITY.md`.

## 6. Viva questions and answers

**Why Playwright?**

It provides browser and API request support, TypeScript integration, fixtures, parallel execution, traces, screenshots, HTML reports, and GitHub Actions support.

**Why use Page Objects?**

POM centralizes navigation and locators, keeping test intent separate from implementation details and making UI changes easier to maintain.

**Why use an API service?**

It centralizes endpoint construction and HTTP operations, avoids duplicated request code, and keeps tests focused on assertions.

**How are credentials protected?**

Credentials come from `.env`, which is ignored. The example contains placeholders only. Destructive tests require two explicit opt-in settings.

**How is cleanup guaranteed?**

The lifecycle test tracks successful creation and performs deletion in `finally`, then verifies the repository returns 404.

**What is a known limitation?**

The live GitHub UI/API can change, public provider outages can affect tests, and the lifecycle scenario has not been authorized or executed in this environment.

**What evidence proves requirements are covered?**

`Artifacts/REQUIREMENTS_TRACEABILITY.md` maps each requirement to implementation, test case, status, and evidence.

**How is AI used responsibly?**

AI-assisted work is summarized in a local ledger, regenerated into a report, reviewed for sensitive details, and validated by humans before adoption.

**What would you improve next?**

Run the authorized lifecycle test in a dedicated account, add rate-limit handling/reporting, improve stable selectors if GitHub changes, and keep CI evidence updated for each submission commit.
