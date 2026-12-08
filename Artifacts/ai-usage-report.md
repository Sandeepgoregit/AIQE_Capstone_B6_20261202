# AI Usage Evidence Report

Generated: 2026-12-03T06:37:25.386Z

> This report summarizes manually recorded AI-assisted activities. Blank metrics mean they were not available, not zero. Verify entries and attach supporting evidence before submitting.

## Summary

- Recorded activities: 3
- Input tokens: Not recorded (0/3 recorded)
- Output tokens: Not recorded (0/3 recorded)
- Estimated cost (USD): Not recorded (0/3 recorded)
- Time spent (minutes): Not recorded (0/3 recorded)
- Tools: file review (2), code editing (2), node syntax check (1), CLI integration test (1), npm install (1), typecheck (1), Playwright test (1), document review (1), project inspection (1), documentation editing (1)

## Activity Log

| Timestamp (UTC) | Assistant / model | Source | Activity | Prompt summary | Output summary | Tools | Tokens in / out | Cost USD | Minutes | Human validation | Evidence references |
| --- | --- | --- | --- | --- | --- | --- | ---: | ---: | ---: | --- | --- |
| 2026-12-03T05:02:17.957Z | GitHub Copilot / gpt-6-luna | VS Code Copilot chat | Set up capstone AI usage evidence workflow | Requested end-to-end AI usage tracking for capstone evidence and documentation | Added sanitized JSONL activity logging, usage summary generation, and evidence workflow documentation | file review, code editing, node syntax check, CLI integration test | Not recorded / Not recorded | Not recorded | Not recorded | Node syntax check and isolated add/report integration test passed | scripts/track-ai-usage.js, Artifacts/AI_USAGE.md, package.json |
| 2026-12-03T06:18:55.388Z | GitHub Copilot / gpt-6-luna | VS Code Copilot chat | Initialize GitHub UI and API automation framework | Requested project initialization aligned with capstone requirements for GitHub UI and API testing | Added dotenv configuration, TypeScript Playwright framework, POM, API service and fixtures, UI/API/e2e tests, screenshots, and setup documentation | file review, code editing, npm install, typecheck, Playwright test | Not recorded / Not recorded | Not recorded | Not recorded | TypeScript typecheck passed; 6 public UI/API tests passed; gated repository lifecycle test skipped | README.md, playwright.config.ts, tests/, src/, Artifacts/Capstone_Github_UI_API.docx |
| 2026-12-03T06:37:21.934Z | GitHub Copilot / gpt-6-luna | VS Code Copilot chat | Create capstone implementation plan | Requested a phased implementation plan based on the capstone problem statement | Documented current baseline, remaining phases, requirement mapping, safety gates, CI, evidence deliverables, and definition of done | document review, project inspection, documentation editing | Not recorded / Not recorded | Not recorded | Not recorded | Plan checked against the supplied problem statement and current project structure | Artifacts/IMPLEMENTATION_PLAN.md, README.md, Artifacts/Capstone_Github_UI_API.docx |

## Evidence and Limitations

- The JSONL ledger is the source record. This report is generated from it.
- Token and cost values should come from the AI provider usage view or billing export. Do not estimate them as exact values.
- Record a short prompt summary rather than sensitive prompt text. Link reviewed outputs, commits, test reports, or screenshots under Evidence references.
- This local logger does not automatically observe AI usage in Copilot or other assistants. Unlogged usage is not included.

