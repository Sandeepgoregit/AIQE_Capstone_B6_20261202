# Responsible AI and Submission Checklist

Review date: 2026-12-08

## 1. Token privacy and secret handling

- [x] `.env` and `.env.*` files are ignored by Git except for `.env.example`.
- [x] `.env.example` contains no real credentials.
- [x] The repository lifecycle test requires `GITHUB_TOKEN` and `RUN_DESTRUCTIVE_TESTS=true`.
- [x] README instructions require a dedicated account and least-privilege token.
- [ ] Before sharing a report or screenshot, verify it contains no token, cookie, personal email, or account-specific repository name.
- [ ] If an authorized lifecycle run is performed, confirm its cleanup and sanitize the evidence before submission.

## 2. Human review and validation

- [x] AI-generated code and documentation are reviewed before use.
- [x] Requirements are mapped to implementation and evidence in `REQUIREMENTS_TRACEABILITY.md`.
- [x] Public UI/API behavior is validated with Playwright assertions.
- [x] Screenshots and HTML reports are retained as local evidence.
- [ ] The presenter reviews all claim dates and links immediately before the presentation.
- [ ] The presenter states that local results are not a substitute for hosted CI evidence.

## 3. Test safety and validation

- [x] Public UI/API tests are read-only.
- [x] Repository mutation remains skipped unless both opt-in settings are enabled.
- [x] Cleanup is in `finally` and deletion is verified with a follow-up 404 check.
- [x] CI forces `RUN_DESTRUCTIVE_TESTS=false`.
- [ ] Do not run the lifecycle test unless the account, token scope, and repository ownership are confirmed.

## 4. Provenance

- [x] Framework and test implementation paths are documented.
- [x] CI workflow, run, and artifact references are recorded in the traceability matrix.
- [x] AI-assisted activities are summarized in a local JSON Lines ledger.
- [x] `npm run ai:report` generates a shareable evidence summary from the ledger.
- [ ] Review provider usage information when available; do not infer or publish missing token/cost metrics.
- [ ] Remove or redact any prompt summary that contains confidential project or personal information.

## 5. Accuracy and limitations

- [x] The repository lifecycle run is clearly marked as unverified unless explicitly authorized and run.
- [x] Live GitHub UI/API behavior can change, so selectors and test data require periodic review.
- [x] Public test success depends on network availability and GitHub service conditions.
- [x] The Playwright report is a supporting artifact, not proof of human authorization for mutation.
- [ ] State that only public tests are demonstrated unless an authorized lifecycle run has been performed.

## 6. Final review

Before submission:

1. Run `npm run typecheck` and `npm test`.
2. Inspect `playwright-report/index.html` and the attached screenshots.
3. Confirm six public tests pass and the lifecycle test is skipped.
4. Confirm no secret-shaped values, `.env`, or private ledger data are staged.
5. Review `README.md`, the traceability matrix, this checklist, and the AI report.
6. Use the CI run and artifact links only after verifying they match the submitted branch or commit.
