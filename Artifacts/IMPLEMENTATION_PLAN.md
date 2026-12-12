# GitHub UI and API Automation Capstone — Implementation Plan

## Quick execution checklist

Follow these steps in order and tick items only when the evidence exists. Detailed scope and exit criteria are in the phases below.

### Current progress

- [x] Playwright + TypeScript framework, page objects, API service, fixtures, and test data are in the repository.
- [x] Three UI tests and three public API tests are implemented.
- [x] Latest local check: `npm run typecheck` passed; `npm test` passed 6 tests and skipped the gated lifecycle test.
- [x] Phase 1 requirement review and traceability matrix completed in `Artifacts/REQUIREMENTS_TRACEABILITY.md`.
- [x] Phase 2 clean-install verification completed: `npm ci`, Chromium availability, typecheck, and public test suite verified; `.env` is ignored and not tracked.
- [x] Responsible-AI and presentation/submission materials for Phase 7 are complete; the remaining final acceptance step is in Step 8.

### Step 1 — Review requirements and make a traceability matrix

- [x] Read the supplied capstone problem statement and list every mandatory and optional requirement.
- [x] For each requirement, write a testable expected result and classify it as UI, API, combined, framework, CI, safety, or documentation.
- [x] Create `Artifacts/REQUIREMENTS_TRACEABILITY.md` with columns for requirement, test/scenario ID, implementation path, expected result, latest result, and evidence link/path.
- [x] Link every mandatory requirement to an implementation and evidence item; note any gap rather than assuming it is covered.

**Complete when:** every mandatory problem-statement item is mapped, and every remaining gap has a clear action.

### Step 2 — Verify setup and framework

- [x] Confirm `.env.example` contains public URLs and blank/false optional values only.
- [x] From the project root, run `npm ci`; install Chromium with `npx playwright install chromium` if it is not already available. (`npm ci` passed; Chromium is installed.)
- [x] Run `npm run typecheck` and resolve any project-related errors. (Passed after the clean install.)
- [x] Confirm `.env` is ignored by Git and never put a real token in source, screenshots, logs, or submitted reports. (`.env` is ignored and untracked; no GitHub-token-shaped strings were found in scanned source, documentation, or reports.)

**Complete when:** setup works from a clean dependency install and no secrets are tracked. **Phase 2 completed 2026-12-07:** `npm ci` installed 8 packages and reported 0 vulnerabilities; `npm run typecheck` passed; `npm test` passed 6 tests and skipped the opt-in lifecycle test. Chromium is available. The test run explicitly forced `RUN_DESTRUCTIVE_TESTS=false`.

### Step 3 — Validate UI coverage and evidence

- [x] Keep the three baseline scenarios: repository search, public profile, and public repository details.
- [x] Use the traceability matrix to confirm each required UI behavior is covered; add only missing required scenarios.
- [x] Check that locators and assertions validate visible, user-relevant outcomes and are not unnecessarily layout-dependent.
- [x] Run `npm run test:ui`; review the HTML report and screenshots, and record the result in the matrix.

**Complete when:** required UI cases pass and their report/screenshots are retained as evidence.
**Phase 3 completed 2026-12-08:** `npm run test:ui` passed all 3 Chromium UI scenarios. The report and screenshots are retained under `playwright-report/` and `test-results/`.

### Step 4 — Validate API coverage and evidence

- [x] Keep the three baseline scenarios: public repository details, public profile, and unknown-repository not-found response.
- [x] Use the traceability matrix to confirm each required API behavior is covered; add only missing required scenarios.
- [x] Check that tests assert status, meaningful response fields, and error content where applicable.
- [x] Run `npm run test:api`; review the report and record results in the matrix.

**Complete when:** required API cases pass, including a meaningful error case, and results are recorded.
**Phase 4 completed 2026-12-08:** `npm run test:api` passed all 3 Chromium API scenarios, including repository fields, profile fields, and the 404 `Not Found` response.

### Step 5 — Validate the combined API + UI lifecycle safely

- [x] Keep the repository create/verify/delete test skipped unless both opt-in settings are enabled.
- [x] Document the dedicated test account and least-privilege token requirement for the ignored local `.env`.
- [x] Retain the authorized run as an explicitly documented environment-dependent follow-up; no `.env` or mutation authorization is present.
- [x] Confirm cleanup is attempted after UI verification failure and verify deletion with a follow-up 404 check.
- [x] Restore `RUN_DESTRUCTIVE_TESTS=false` after any run. Repository mutation remains disabled in CI by default.

**Complete when:** either an authorized run has verified creation and cleanup, or the test remains safely skipped and that limitation is documented.
**Phase 5 completed 2026-12-08:** implementation and safety gates are complete. No `.env` or destructive-test authorization is configured, so the lifecycle run correctly remains skipped as the supported safe-skip exit path. The unexecuted authorized mutation run is documented as an environment-dependent limitation, not as evidence of successful repository mutation.

### Step 6 — Verify CI

- [x] Push the current project branch and confirm the GitHub Actions workflow runs for the intended branch/PR.
- [x] Confirm CI installs dependencies and Chromium, runs the test suite, and uploads the Playwright report after failures unless cancelled.
- [x] Explicitly set `RUN_DESTRUCTIVE_TESTS=false` for the CI test step.
- [x] Confirm the lifecycle test is skipped by default and record the successful workflow run and report artifact.

**Complete when:** a successful CI run and its uploaded report are available as evidence.
**Phase 6 completed 2026-12-08:** workflow run [#2](https://github.com/Sandeepgoregit/AIQE_Capstone_B6_20261202/actions/runs/48006736832) passed on `main` at commit `23afbc21133580fb820afceb7749295e7ef65ae1`. CI installed dependencies and Chromium, ran all 7 tests (6 passed, lifecycle test skipped), and uploaded the [Playwright report artifact](https://github.com/Sandeepgoregit/AIQE_Capstone_B6_20261202/actions/runs/48006736832/artifacts/16143708176) (artifact ID `16143708176`).

### Step 7 — Finish responsible-AI and project documentation

- [x] Review the AI usage ledger/report for accuracy and sensitive information; regenerate with `npm run ai:report` if needed.
- [x] Complete a responsible-AI checklist covering privacy, human review, validation, provenance, and limitations.
- [x] Update the README if any setup, test, or safety instructions changed.
- [x] Prepare a short demo flow and presentation/Viva notes covering framework structure, UI/API coverage, results, safety, and limitations.

**Complete when:** documentation and presentation materials are accurate, reviewed, and safe to share.
**Phase 7 completed 2026-12-08:** AI usage evidence, Responsible AI checklist, README links, demo flow, presentation structure, and Viva notes are available under `Artifacts/`.

### Step 8 — Final acceptance check

- [x] Run `npm run typecheck` and `npm test`; record results and confirm the expected lifecycle skip.
- [x] Check the traceability matrix: every mandatory item has implementation plus evidence, or an explicitly documented limitation.
- [x] Review the final report, screenshots, CI link, and submission files; ensure no credentials or unreviewed content are included.

**Complete when:** the definition of done below is met and the evidence is ready to submit.
**Phase 8 completed 2026-12-08:** final acceptance passed for the available environment. `npm run typecheck` passed; `npm test` passed 6 public tests and skipped 1 lifecycle test. The traceability matrix has implementation and evidence or a documented limitation for every phase; no GitHub token-shaped credential pattern was found in submission text. The combined lifecycle run remains an authorized environment follow-up, not a failed requirement.

## 1. Goal and scope

Deliver the requirements in [Capstone_Github_UI_API.docx](./Capstone_Github_UI_API.docx) using Playwright and TypeScript against:

- GitHub UI: `https://github.com`
- GitHub REST API: `https://api.github.com`

The plan prioritizes meaningful assertions, repeatable tests, safe handling of credentials, clear evidence, and a working CI pipeline. Public, read-only tests are the default. Tests that create or delete a repository require explicit local opt-in.

## 2. Current baseline

The initial framework has been scaffolded:

- Playwright, TypeScript, dotenv, environment configuration, and `.env.example`
- BasePage, GitHub page objects, shared API fixture, and API service layer
- JSON test data and screenshot utility
- Three public UI tests and three public API tests
- An opt-in API-create → UI-verify → API-delete test
- Playwright HTML report configuration and a GitHub Actions workflow
- AI usage logging and report generation

Initial validation completed: `npm run typecheck` passed; `npm test` passed all six public tests and skipped the gated repository lifecycle test.

## 3. Phased implementation

### Phase 1 — Requirements review and traceability

**Work**

- Convert each capstone requirement into a testable acceptance criterion.
- Mark optional or side-effecting scenarios separately from the required read-only baseline.
- Maintain a test-case matrix with scenario ID, requirement, steps, expected result, implementation path, and execution status.

**Deliverable:** Requirement review and test scenario matrix in `Artifacts/`.

**Exit criteria:** Every required UI, API, framework, CI, security, and documentation requirement maps to an artifact or a documented follow-up.

### Phase 2 — Framework foundation

**Baseline exists; verify and refine as needed.**

- Keep application URLs and credentials in dotenv-backed configuration.
- Use JSON for stable, reusable test data.
- Keep shared browser behavior in page objects and API calls in the service layer.
- Capture and attach screenshots for UI evidence.
- Keep secrets out of Git and avoid logging them.

**Exit criteria:** `npm ci` and `npm run typecheck` succeed on a clean checkout; `.env.example` contains placeholders only.

### Phase 3 — UI automation

**Baseline scenarios exist:**

1. Search for a public repository and verify the expected result.
2. Open a public user profile and validate its display name.
3. Open a public repository and verify its title/details.

**Work**

- Confirm selectors and expected data against the live UI.
- Prefer accessible roles/names and stable links over layout-dependent selectors.
- Review screenshots and HTML report output.
- Add an unsuccessful search or authentication navigation case only if it can be kept stable and safe.

**Exit criteria:** At least three meaningful UI scenarios pass; failures include useful traces/screenshots and assertions describe user-visible behavior.

### Phase 4 — API automation

**Baseline scenarios exist:**

1. Retrieve public repository details.
2. Retrieve a public user profile.
3. Request an unknown repository and validate the 404 error body.

**Work**

- Assert status code, response fields, and business data—not status alone.
- Keep endpoint construction and reusable request methods in `GitHubApiService`.
- Add authenticated-user or repository-list coverage if needed to strengthen requirement traceability.
- Handle rate limits and provider outages as environment failures; do not make assertions that silently accept them.

**Exit criteria:** At least three meaningful API scenarios pass and include a validated error response.

### Phase 5 — Combined UI + API lifecycle

**Baseline scenario exists and is gated.**

1. Confirm the authenticated account through the API.
2. Create a uniquely named private repository through the API.
3. Open it in GitHub UI and verify its details.
4. Delete it through the API in cleanup.

**Safety**

- It must remain skipped unless both `GITHUB_TOKEN` and `RUN_DESTRUCTIVE_TESTS=true` are explicitly set.
- Use a dedicated test account/token with only the permissions required.
- Run manually against the intended account before considering any CI execution.
- Verify cleanup and document the result; never place the token in source control or AI prompts.

**Exit criteria:** An authorized opt-in run creates, verifies, and deletes only its uniquely named test repository, including cleanup after assertion failure.

### Phase 6 — CI and reporting

**Baseline workflow exists.**

- Ensure GitHub Actions runs on the intended branches and pull requests.
- Use `npm ci`, install Chromium and system dependencies, run `npm test`, and upload the HTML report even after failures.
- Keep repository mutation tests disabled in CI by default.
- Validate the workflow with a CI run and retain its artifact link as project evidence.

**Exit criteria:** A clean CI run installs dependencies, executes all public tests, reports the gated test as skipped, and publishes the Playwright report.

### Phase 7 — Responsible AI, documentation, and presentation

**Work**

- Complete a requirement review and test case matrix.
- Maintain AI usage evidence in the local ledger; generate and review the report before sharing.
- Create a Responsible AI checklist covering token privacy, human review, validation, and provenance.
- Keep the root README accurate and include setup, commands, framework structure, and test safety notes.
- Prepare a short demo flow, presentation, and viva notes explaining framework choices, test coverage, limitations, and CI evidence.

**Exit criteria:** Deliverables are reviewed, sanitized, reproducible, and ready for presentation without exposing secrets or unverified AI output.

## 4. Requirement-to-evidence map

| Requirement | Current evidence | Completion evidence |
| --- | --- | --- |
| Three UI scenarios, POM, BasePage, assertions, screenshots | `tests/ui/`, `src/pages/`, `src/utils/ScreenshotUtil.ts` | Passing report with screenshots attached |
| Three API scenarios, status/data/error checks, service layer | `tests/api/`, `src/api/GitHubApiService.ts` | Passing API report and traceability matrix |
| Combined API + UI scenario | `tests/e2e/repository-lifecycle.spec.ts` | Authorized opt-in run with cleanup verified |
| `.env`, `env.ts`, JSON test data | `.env.example`, `src/config/env.ts`, `test-data/github.json` | Clean-checkout setup verified; no real secret committed |
| CI and published reports | `.github/workflows/playwright.yml` | Successful Actions run and uploaded report |
| AI use and responsible AI | `Artifacts/AI_USAGE.md`, generated usage report | Reviewed report and completed checklist |
| Documentation and viva readiness | `README.md`, this plan | Requirement review, test matrix, demo, presentation, and viva notes |

## 5. Routine validation commands

```powershell
npm ci
npx playwright install chromium
npm run typecheck
npm run test:ui
npm run test:api
npm test
```

Only run the repository lifecycle test after explicitly configuring the authorized test account:

```powershell
npm run test:e2e
```

## 6. Definition of done

- Every mandatory capstone item is mapped to implementation and evidence.
- Type-checking and all public UI/API tests pass locally and in CI.
- The combined scenario is safely gated and cleanup is verified in an authorized run.
- CI publishes a Playwright report.
- Documentation, test cases, responsible-AI checklist, AI usage report, and presentation/demo materials are reviewed.
- No credentials, private prompts, or unreviewed AI-generated content are included in submitted artifacts.
