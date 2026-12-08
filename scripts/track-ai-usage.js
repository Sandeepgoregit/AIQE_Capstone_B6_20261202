const fs = require('node:fs');
const path = require('node:path');
const { randomUUID } = require('node:crypto');

const ledgerPath = path.join(process.cwd(), 'data', 'ai-usage.jsonl');
const reportPath = path.join(process.cwd(), 'Artifacts', 'ai-usage-report.md');

function parseArgs(argv) {
  const result = {};

  for (let index = 0; index < argv.length; index += 1) {
    const argument = argv[index];
    if (!argument.startsWith('--')) {
      continue;
    }

    const name = argument.slice(2);
    const value = argv[index + 1];
    if (value === undefined || value.startsWith('--')) {
      result[name] = true;
    } else {
      result[name] = value;
      index += 1;
    }
  }

  return result;
}

function numberOption(options, name) {
  if (options[name] === undefined) {
    return null;
  }

  if (typeof options[name] !== 'string') {
    throw new Error(`--${name} requires a non-negative number`);
  }

  const value = Number(options[name]);
  if (!Number.isFinite(value) || value < 0) {
    throw new Error(`--${name} must be a non-negative number`);
  }

  return value;
}

function textOption(options, name, fallback = null) {
  const value = options[name];
  return typeof value === 'string' && value.trim() ? value.trim() : fallback;
}

function addEntry(options) {
  if (typeof options.task !== 'string' || !options.task.trim()) {
    throw new Error('Usage entries require --task');
  }

  const entry = {
    schemaVersion: 1,
    id: randomUUID(),
    timestamp: new Date().toISOString(),
    assistant: textOption(options, 'assistant', 'Not recorded'),
    model: textOption(options, 'model', 'Not recorded'),
    source: textOption(options, 'source', 'Manual entry'),
    task: options.task.trim(),
    promptSummary: textOption(options, 'prompt-summary', textOption(options, 'prompt')),
    outputSummary: textOption(options, 'output-summary', textOption(options, 'response')),
    tools: typeof options.tools === 'string'
      ? options.tools.split(',').map((tool) => tool.trim()).filter(Boolean)
      : [],
    inputTokens: numberOption(options, 'input-tokens'),
    outputTokens: numberOption(options, 'output-tokens'),
    cost: numberOption(options, 'cost'),
    costCurrency: 'USD',
    durationMinutes: numberOption(options, 'minutes'),
    humanValidation: textOption(options, 'validation', 'Not recorded'),
    evidenceRefs: options.references
      ? options.references.split(',').map((reference) => reference.trim()).filter(Boolean)
      : [],
  };

  fs.mkdirSync(path.dirname(ledgerPath), { recursive: true });
  fs.appendFileSync(ledgerPath, `${JSON.stringify(entry)}\n`, { encoding: 'utf8', flag: 'a' });
  console.log(`Recorded AI usage entry in ${path.relative(process.cwd(), ledgerPath)}`);
}

function readEntries() {
  if (!fs.existsSync(ledgerPath)) {
    return [];
  }

  return fs.readFileSync(ledgerPath, 'utf8')
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line, index) => {
      try {
        return JSON.parse(line);
      } catch {
        throw new Error(`Invalid JSONL entry at line ${index + 1}`);
      }
    });
}

function sum(entries, field) {
  return entries.reduce((total, entry) => (
    Number.isFinite(entry[field]) ? total + entry[field] : total
  ), 0);
}

function formatNumber(value, digits = 0) {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

function markdownCell(value) {
  return String(value ?? 'Not recorded').replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
}

function metricSummary(entries, field, digits = 0) {
  const recorded = entries.filter((entry) => Number.isFinite(entry[field])).length;
  const total = recorded === 0 ? 'Not recorded' : formatNumber(sum(entries, field), digits);
  return `${total} (${recorded}/${entries.length} recorded)`;
}

function reportMarkdown(entries) {
  const totalTools = new Map();

  for (const entry of entries) {
    for (const tool of entry.tools || []) {
      totalTools.set(tool, (totalTools.get(tool) || 0) + 1);
    }
  }

  const lines = [
    '# AI Usage Evidence Report',
    '',
    `Generated: ${new Date().toISOString()}`,
    '',
    '> This report summarizes manually recorded AI-assisted activities. Blank metrics mean they were not available, not zero. Verify entries and attach supporting evidence before submitting.',
    '',
    '## Summary',
    '',
    `- Recorded activities: ${entries.length}`,
    `- Input tokens: ${metricSummary(entries, 'inputTokens')}`,
    `- Output tokens: ${metricSummary(entries, 'outputTokens')}`,
    `- Estimated cost (USD): ${metricSummary(entries, 'cost', 4)}`,
    `- Time spent (minutes): ${metricSummary(entries, 'durationMinutes', 1)}`,
    `- Tools: ${[...totalTools.entries()].map(([tool, count]) => `${tool} (${count})`).join(', ') || 'Not recorded'}`,
    '',
    '## Activity Log',
    '',
    '| Timestamp (UTC) | Assistant / model | Source | Activity | Prompt summary | Output summary | Tools | Tokens in / out | Cost USD | Minutes | Human validation | Evidence references |',
    '| --- | --- | --- | --- | --- | --- | --- | ---: | ---: | ---: | --- | --- |',
  ];

  for (const entry of entries) {
    const tokens = `${entry.inputTokens ?? 'Not recorded'} / ${entry.outputTokens ?? 'Not recorded'}`;
    lines.push([
      markdownCell(entry.timestamp),
      markdownCell(`${entry.assistant} / ${entry.model}`),
      markdownCell(entry.source),
      markdownCell(entry.task),
      markdownCell(entry.promptSummary),
      markdownCell(entry.outputSummary),
      markdownCell((entry.tools || []).join(', ') || null),
      markdownCell(tokens),
      markdownCell(entry.cost ?? null),
      markdownCell(entry.durationMinutes ?? null),
      markdownCell(entry.humanValidation),
      markdownCell((entry.evidenceRefs || []).join(', ') || null),
    ].join(' | ').replace(/^/, '| ').concat(' |'));
  }

  lines.push('', '## Evidence and Limitations', '');
  lines.push('- The JSONL ledger is the source record. This report is generated from it.');
  lines.push('- Token and cost values should come from the AI provider usage view or billing export. Do not estimate them as exact values.');
  lines.push('- Record a short prompt summary rather than sensitive prompt text. Link reviewed outputs, commits, test reports, or screenshots under Evidence references.');
  lines.push('- This local logger does not automatically observe AI usage in Copilot or other assistants. Unlogged usage is not included.');
  lines.push('');
  return `${lines.join('\n')}\n`;
}

function report() {
  const entries = readEntries();
  if (entries.length === 0) {
    console.log('No AI usage entries recorded.');
    console.log('Start recording with: npm run ai:add -- --task "Describe the activity"');
    return;
  }

  const markdown = reportMarkdown(entries);
  fs.mkdirSync(path.dirname(reportPath), { recursive: true });
  fs.writeFileSync(reportPath, markdown, 'utf8');
  console.log(`Generated ${path.relative(process.cwd(), reportPath)} from ${entries.length} entries.`);
  console.log(`Input tokens: ${metricSummary(entries, 'inputTokens')}`);
  console.log(`Output tokens: ${metricSummary(entries, 'outputTokens')}`);
  console.log(`Estimated cost (USD): ${metricSummary(entries, 'cost', 4)}`);
  console.log(`Time spent (minutes): ${metricSummary(entries, 'durationMinutes', 1)}`);
}

try {
  const [command, ...argv] = process.argv.slice(2);
  const options = parseArgs(argv);

  if (command === 'add') {
    addEntry(options);
  } else if (command === 'report') {
    report();
  } else {
    console.error('Usage:');
    console.error('  npm run ai:add -- --task "..." [--prompt-summary "..."] [--output-summary "..."]');
    console.error('  [--assistant "..."] [--model "..."] [--source "..."] [--tools "edit,test"]');
    console.error('  [--input-tokens 100] [--output-tokens 50] [--cost 0.01] [--minutes 5]');
    console.error('  [--validation "..."] [--references "commit-or-report"]');
    console.error('  npm run ai:report (writes Artifacts/ai-usage-report.md)');
    process.exitCode = 1;
  }
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exitCode = 1;
}
