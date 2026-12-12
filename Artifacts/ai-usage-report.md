npm # AI Usage Evidence Report

Generated: 2026-12-08T15:52:35.657Z

> This report summarizes manually recorded AI-assisted activities. Blank metrics mean they were not available, not zero. Verify entries and attach supporting evidence before submitting.

## Summary

- Recorded activities: 6
- Input tokens: Not recorded (0/6 recorded)
- Output tokens: Not recorded (0/6 recorded)
- Estimated cost (USD): Not recorded (0/6 recorded)
- Time spent (minutes): Not recorded (0/6 recorded)
- Tools: file review (5), code editing (2), node syntax check (1), CLI integration test (1), npm install (1), typecheck (2), Playwright test (2), document review (1), project inspection (1), documentation editing (4), secret-pattern scan (1)

## Activity Log

| Timestamp (UTC) | Assistant / model | Source | Activity | Prompt summary | Output summary | Tools | Tokens in / out | Cost USD | Minutes | Human validation | Evidence references |
| --- | --- | --- | --- | --- | --- | --- | ---: | ---: | ---: | --- | --- |
| 2026-12-03T05:02:17.957Z | GitHub Copilot / gpt-6-luna | VS Code Copilot chat | Set up capstone AI usage evidence workflow | Requested end-to-end AI usage tracking for capstone evidence and documentation | Added sanitized JSONL activity logging, usage summary generation, and evidence workflow documentation | file review, code editing, node syntax check, CLI integration test | Not recorded / Not recorded | Not recorded | Not recorded | Node syntax check and isolated add/report integration test passed | scripts/track-ai-usage.js, Artifacts/AI_USAGE.md, package.json |
| 2026-12-03T06:18:55.388Z | GitHub Copilot / gpt-6-luna | VS Code Copilot chat | Initialize GitHub UI and API automation framework | Requested project initialization aligned with capstone requirements for GitHub UI and API testing | Added dotenv configuration, TypeScript Playwright framework, POM, API service and fixtures, UI/API/e2e tests, screenshots, and setup documentation | file review, code editing, npm install, typecheck, Playwright test | Not recorded / Not recorded | Not recorded | Not recorded | TypeScript typecheck passed; 6 public UI/API tests passed; gated repository lifecycle test skipped | README.md, playwright.config.ts, tests/, src/, Artifacts/Capstone_Github_UI_API.docx |
| 2026-12-03T06:37:21.934Z | GitHub Copilot / gpt-6-luna | VS Code Copilot chat | Create capstone implementation plan | Requested a phased implementation plan based on the capstone problem statement | Documented current baseline, remaining phases, requirement mapping, safety gates, CI, evidence deliverables, and definition of done | document review, project inspection, documentation editing | Not recorded / Not recorded | Not recorded | Not recorded | Plan checked against the supplied problem statement and current project structure | Artifacts/IMPLEMENTATION_PLAN.md, README.md, Artifacts/Capstone_Github_UI_API.docx |
| 2026-12-08T15:38:42.806Z | GitHub Copilot / Not recorded | VS Code Copilot chat | Complete Phase VII responsible AI and presentation documentation | Complete phase 7 evidence, responsible AI checklist, presentation and Viva deliverables | Added responsible-AI checklist and presentation/demo/Viva notes, linked them from README and implementation evidence, and updated traceability status | file review, documentation editing | Not recorded / Not recorded | Not recorded | Not recorded | Reviewed generated deliverables for secret exposure and cross-links; run final local acceptance checks | Artifacts/RESPONSIBLE_AI_CHECKLIST.md, Artifacts/PRESENTATION_DEMO_VIVA.md, README.md, Artifacts/REQUIREMENTS_TRACEABILITY.md |
| 2026-12-08T15:47:57.636Z | GitHub Copilot / Not recorded | VS Code Copilot chat | Complete Phase V lifecycle gate documentation | Close Phase 5 using the documented safe-skip exit criterion | Updated implementation and traceability documents to mark Phase 5 complete; retained the authorized mutation run as an environment-dependent limitation | file review, documentation editing | Not recorded / Not recorded | Not recorded | Not recorded | Verified no .env or mutation opt-in is configured; lifecycle test remains safely gated | Artifacts/IMPLEMENTATION_PLAN.md, Artifacts/REQUIREMENTS_TRACEABILITY.md, tests/e2e/repository-lifecycle.spec.ts |
| 2026-12-08T15:52:33.019Z | GitHub Copilot / Not recorded | VS Code Copilot chat | Complete Phase VIII final acceptance review | Complete final acceptance, traceability, submission, and secret-safety review | Marked Phase 8 complete, updated traceability status, completed typecheck and Playwright acceptance, and confirmed no GitHub token-shaped strings in submission text | file review, documentation editing, typecheck, Playwright test, secret-pattern scan | Not recorded / Not recorded | Not recorded | Not recorded | TypeScript passed; 6 public tests passed and lifecycle test skipped; secret-pattern scan found no matches | Artifacts/IMPLEMENTATION_PLAN.md, Artifacts/REQUIREMENTS_TRACEABILITY.md, README.md, playwright-report/, test-results/ |

## Evidence and Limitations

- The JSONL ledger is the source record. This report is generated from it.
- Token and cost values should come from the AI provider usage view or billing export. Do not estimate them as exact values.
- Record a short prompt summary rather than sensitive prompt text. Link reviewed outputs, commits, test reports, or screenshots under Evidence references.
- This local logger does not automatically observe AI usage in Copilot or other assistants. Unlogged usage is not included.

