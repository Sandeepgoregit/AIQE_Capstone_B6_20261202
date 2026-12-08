# AI Usage Evidence and Documentation

This project uses a local JSON Lines ledger to document AI-assisted work. Each record describes one meaningful AI-assisted task or work session, including what was requested, what the assistant contributed, tools used, available usage metrics, and human validation.

## What is and is not automatic

The tracker records entries submitted through `npm run ai:add`; it does not automatically monitor Copilot, other assistants, or IDE activity. Record usage after each meaningful activity and consult the provider's usage page or export for token and cost figures. If a metric is unavailable, leave it out rather than entering zero or guessing.

## Record an activity

Use summaries rather than copying full prompts or responses. This reduces the chance of storing credentials, personal information, or proprietary context.

```powershell
npm run ai:add -- --task "Add checkout UI tests" --assistant "GitHub Copilot" --model "Model name if known" --source "VS Code chat" --prompt-summary "Asked for checkout edge-case tests" --output-summary "Added tests for missing address and declined payment" --tools "edit,test" --input-tokens 1200 --output-tokens 400 --cost 0.02 --minutes 15 --validation "Reviewed diff; Playwright tests passed" --references "commit:abc123,test-results/"
```

Required:

- `--task`: concise activity or objective

Recommended descriptive fields:

- `--assistant`, `--model`, `--source`: assistant identity, model, and where it was used
- `--prompt-summary`, `--output-summary`: brief, sanitized summaries
- `--tools`: comma-separated actions/tools used
- `--validation`: what a human reviewed or tested
- `--references`: comma-separated commit, test report, issue, or other evidence references

Optional metrics (enter only when available):

- `--input-tokens`, `--output-tokens`: provider-reported token counts
- `--cost`: estimated or reported cost in USD
- `--minutes`: time spent on the AI-assisted activity

Use one entry per distinct task or session. For long work, record separate entries for distinct deliverables. The tracker adds a timestamp and unique ID. The source ledger is `data/ai-usage.jsonl`, which is intentionally Git-ignored because entries may contain project-sensitive summaries.

## Generate the evidence report

```powershell
npm run ai:report
```

This creates `Artifacts/ai-usage-report.md`, a summary of the ledger with metric coverage, activities, validation notes, and evidence references. Review it for accuracy and remove sensitive details before sharing or submitting it. Regenerate it after adding records. The report is suitable for version control only after that review; the raw ledger remains local unless the project owner approves sharing it.

## Suggested project workflow

1. At the end of each AI-assisted task, add a sanitized record.
2. Verify AI-generated code, tests, and claims yourself; note the checks in `--validation`.
3. Keep supporting artifacts (such as reviewed commits and test results) and reference them in the record.
4. At each project milestone, run `npm run ai:report`, review the report, and retain the approved report with the capstone evidence.
5. Before submission, state that metrics are provider-reported where available; identify missing metrics and do not present incomplete records as exhaustive usage.
