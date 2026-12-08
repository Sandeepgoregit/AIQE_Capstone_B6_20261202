# Capstone Requirements Review and Traceability

Source: [Capstone_Github_UI_API.docx](./Capstone_Github_UI_API.docx)  
Review date: 2026-12-07

This review turns the capstone brief into verifiable criteria. “Pass (local)” means the project’s latest local Playwright run passed; it is not evidence of a hosted CI run. A gated or missing item is identified as a follow-up rather than treated as complete.

## Scope and test scenarios

The required baseline is three public UI scenarios, three meaningful API scenarios, and one combined API/UI repository lifecycle scenario. Public read-only UI/API checks are the default. The lifecycle scenario mutates GitHub and must remain opt-in, use an authorized dedicated account, and clean up its test repository.

| ID | Scenario | Category | Expected result | Implementation | Latest result / evidence |
| --- | --- | --- | --- | --- | --- |
| UI-01 | Search public repositories for TypeScript | UI | A visible result links to `microsoft/TypeScript`. | `tests/ui/github-ui.spec.ts`; `src/pages/RepositorySearchPage.ts`; `test-data/github.json` | Pass (local, 2026-12-08); Playwright report and `test-results/` screenshots |
| UI-02 | Open Microsoft’s public profile | UI | The profile heading shows the expected display name. | `tests/ui/github-ui.spec.ts`; `src/pages/UserProfilePage.ts`; `test-data/github.json` | Pass (local, 2026-12-08); Playwright report and `test-results/` screenshots |
| UI-03 | Open the public Microsoft TypeScript repository | UI | Repository heading is visible and the page title is verified. | `tests/ui/github-ui.spec.ts`; `src/pages/RepositoryPage.ts`; `test-data/github.json` | Pass (local, 2026-12-08); Playwright report and `test-results/` screenshots |
| API-01 | Retrieve public repository details | API | HTTP 200 and expected repository name, full name, visibility, and default branch. | `tests/api/github-api.spec.ts`; `src/api/GitHubApiService.ts` | Pass (local, 2026-12-08); Playwright report |
| API-02 | Retrieve a public user profile | API | HTTP 200 and expected login, organization type, and nonzero public repository count. | `tests/api/github-api.spec.ts`; `src/api/GitHubApiService.ts` | Pass (local, 2026-12-08); Playwright report |
| API-03 | Request an unknown repository | API | HTTP 404 and the expected `Not Found` error message. | `tests/api/github-api.spec.ts`; `src/api/GitHubApiService.ts` | Pass (local, 2026-12-08); Playwright report |
| E2E-01 | Create a private repository via API, verify it in the UI, then delete it via API | Combined | Only an explicitly opted-in run with a token can mutate a repository; verify it is visible, always attempt cleanup after creation, and confirm it returns 404. | `tests/e2e/repository-lifecycle.spec.ts`; `src/api/GitHubApiService.ts`; `src/config/env.ts` | Implemented and safely gated; skipped in the latest local run because no `.env` or authorized mutation opt-in is configured. Authorized create/verify/delete result remains unverified. |

## Requirement-to-evidence matrix

| Requirement | Category | Testable expected result | Implementation / evidence | Latest status |
| --- | --- | --- | --- | --- |
| GitHub UI and REST API are the applications under test | Scope | Tests target `https://github.com` and `https://api.github.com`, configurable by environment. | `src/config/env.ts`; `.env.example`; `playwright.config.ts` | Implemented; public tests passed locally |
| Framework foundation installs and type-checks cleanly | Framework | `npm ci` installs from the lockfile, Chromium is available, `npm run typecheck` passes, and the public suite runs. | `package.json`; `package-lock.json`; `playwright.config.ts`; latest local command results | Pass (2026-12-07): clean install, Chromium available, typecheck passed; 6 tests passed and gated lifecycle skipped |
| At least three meaningful UI scenarios | UI | UI-01 through UI-03 pass with user-visible assertions. | `tests/ui/github-ui.spec.ts`; `test-results/`; `playwright-report/` | Pass (local, 3/3) |
| UI uses POM, BasePage, assertions, and screenshots | Framework / UI | Page objects encapsulate UI navigation/locators; tests assert outcomes and attach screenshots. | `src/pages/`; `src/pages/BasePage.ts`; `src/utils/ScreenshotUtil.ts`; `tests/ui/github-ui.spec.ts` | Implemented and exercised locally |
| At least three meaningful API scenarios | API | API-01 through API-03 pass, including successful and error responses. | `tests/api/github-api.spec.ts` | Pass (local, 3/3) |
| API verifies status, response fields/business data, and error responses | API | Tests check HTTP statuses and meaningful response fields, including the 404 message. | `tests/api/github-api.spec.ts` | Pass (local) |
| API uses a service layer, environment variables, and reusable methods | Framework / API | Request operations are reusable; base URL and optional token are configured externally. | `src/api/GitHubApiService.ts`; `src/fixtures/apiFixtures.ts`; `src/config/env.ts`; `.env.example` | Implemented and exercised locally |
| At least one combined API + UI scenario | Combined | E2E-01 creates, verifies, and deletes its repository when explicitly enabled. | `tests/e2e/repository-lifecycle.spec.ts` | Implemented; real authorized lifecycle execution is a follow-up |
| Configuration uses `.env` and `env.ts` | Configuration | Public URL defaults work; optional token and destructive-test flag are read from environment. | `.env.example`; `src/config/env.ts`; `.gitignore` | Implemented; `.env` ignored and not tracked; example contains blank token and false mutation flag |
| Reusable JSON test data | Test data | Shared repository, user, search, and negative-case values are stored outside test logic. | `test-data/github.json`; UI/API tests | Implemented and used |
| Screenshot utility | Utilities | UI screenshots are attached to test evidence. | `src/utils/ScreenshotUtil.ts`; `test-results/`; `playwright-report/` | Implemented and exercised locally |
| `DataUtil` | Optional utility | Add only if data-generation needs arise. | Not required by current scenarios | Optional; not implemented |
| Maintainable, reusable framework | Framework | Shared page/API behavior is isolated into page objects, fixtures, service, config, and utility modules. | `src/`; `tests/`; `README.md` | Implemented; maintainability review remains ongoing |
| AI assists requirement review, test design, code generation/review, framework advice, and debugging | AI usage | AI work is recorded with summaries and human validation; generated code/tests are checked before use. | `Artifacts/AI_USAGE.md`; `Artifacts/ai-usage-report.md`; `data/ai-usage.jsonl` (local, ignored) | Evidence process exists; report review/sanitization is still a submission action |
| AI workflow: generate → review → validate → use | AI usage | Each AI-assisted change is reviewed and validated before adoption. | `Artifacts/AI_USAGE.md`; validation notes in `Artifacts/ai-usage-report.md` | Documented; retain human review for future work |
| Responsible AI: do not share tokens; keep secrets out of Git | Safety | No real token is committed; `.env` is ignored and example token is blank. | `.gitignore`; `.env.example`; `README.md`; source/docs/report token-pattern scan | `.env` is ignored and untracked; scan found no GitHub-token-shaped strings in source, documentation, or reports; full checklist deliverable remains |
| Responsible AI: review generated code, verify tests, apply human judgment | Safety | Review and validation are recorded; no AI output is accepted without checks. | `Artifacts/AI_USAGE.md`; `Artifacts/ai-usage-report.md` | Guidance/evidence exists; standalone checklist remains |
| GitHub Actions installs dependencies and Playwright browsers | CI | Workflow runs `npm ci` and installs Chromium with system dependencies. | `.github/workflows/playwright.yml` | Workflow verified; historical [run #1](https://github.com/Sandeepgoregit/AIQE_Capstone_B6_20261202/actions/runs/46829674775) used older commit `42c9bbcc53e59133af75140544b4d3595cc9a3a3`, not current workspace |
| GitHub Actions runs tests and publishes reports | CI | Workflow runs `npm test`, explicitly disables destructive tests, and uploads `playwright-report/` after failures unless cancelled. | `.github/workflows/playwright.yml` | Historical run #1 passed 6 tests and uploaded the [Playwright report artifact](https://github.com/Sandeepgoregit/AIQE_Capstone_B6_20261202/actions/runs/46829674775/artifacts/15579642909) (ID `15579642909`); current workspace requires a new hosted run |
| Requirement review and test scenarios/cases are deliverables | Documentation | This document maps requirements to test IDs, code paths, expected results, and evidence/gaps. | `Artifacts/REQUIREMENTS_TRACEABILITY.md`; `tests/` | Phase I complete; test-case matrix included |
| UI/API automation, POM, BasePage, service layer, config, JSON data, utilities | Deliverables | Required framework components exist and baseline tests exercise them. | `src/`; `tests/`; `test-data/` | Implemented; local baseline passed |
| Screenshots/reports and README | Deliverables | Local test artifacts and project setup/use documentation are available. | `test-results/`; `playwright-report/`; `README.md` | Present; local run passed |
| AI evidence and responsible-AI checklist | Deliverables | Reviewed AI report and completed checklist are ready to share. | `Artifacts/AI_USAGE.md`; `Artifacts/ai-usage-report.md` | AI evidence exists; report review and checklist remain |
| Presentation, demo, and Viva readiness | Deliverables | Materials explain architecture, tests/results, safety, limitations, and CI evidence. | No presentation, demo script, or Viva notes located | Outstanding; prepare in Phase VII |
| Reliable UI/API execution and meaningful assertions | Completion criterion | Public suite passes and checks user-visible/business outcomes rather than status alone. | UI/API tests; latest `npm test` output | Pass locally: 6 passed; lifecycle test skipped |
| CI execution and published report | Completion criterion | Hosted workflow succeeds and exposes its uploaded report artifact. | `.github/workflows/playwright.yml` | Not yet evidenced; hosted run required |
| Clear documentation and confident presentation | Completion criterion | Setup, safety, evidence, and presentation materials are reviewed and ready to submit. | `README.md`; `Artifacts/` | Partially complete; presentation materials and remaining evidence are follow-ups |

## Phase I outcome and remaining actions

Phase I is complete: the supplied brief has been reviewed; mandatory and optional requirements have been classified; each requirement is tied to a scenario or implementation path, an expected result, and the latest available evidence. Gaps are explicitly recorded rather than being represented as completed.

Remaining gaps for later phases:

1. Perform an authorized E2E lifecycle run and record successful cleanup, or retain the documented safe-skip limitation.
2. Verify a successful hosted GitHub Actions run and add its URL and report artifact reference.
3. Review and sanitize the AI usage report; complete a standalone responsible-AI checklist.
4. Prepare presentation, demo, and Viva materials.
5. Re-run final acceptance checks and update this matrix with the resulting evidence.
