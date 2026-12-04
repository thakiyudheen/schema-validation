#!/usr/bin/env node
// Jobbatical schema checker.
//
// `node index.js` runs one check directly (no server).
//
// One run reads every row of the sheet Input tab, checks all URLs and writes
// the result rows to the result tab.
//
//   DRY_RUN=true   check everything, keep reports in ./reports, write nothing to the sheet
//   DRY_RUN=false  write only to the sheet, store nothing locally
//
// The Express API in server.js imports run() from this file.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { loadDotEnv, ROOT } from './lib/config.js';
import { createLogger } from './lib/logger.js';
import { processJobs, readInputRows, writeResultRows, sheetUrl, inputTab, resultTab, isDummy, SheetError } from './lib/sheet.js';
import { summaryMarkdown } from './lib/report.js';
import { inspect } from './schema-view.js';

const log = createLogger('check');
const envBool = (name, fallback) =>
  process.env[name] === undefined || process.env[name] === '' ? fallback : /^(1|true|yes|on)$/i.test(process.env[name]);

const pad = (s, n) => String(s ?? '').slice(0, n).padEnd(n);

function printTable(results) {
  const head = `${pad('#', 5)}${pad('STATUS', 8)}${pad('PAGE', 14)}${pad('ROW', 6)}${pad('ERR', 5)}${pad('WARN', 6)}${pad('MS', 8)}URL`;
  console.log(`\n${head}\n${'-'.repeat(head.length + 30)}`);
  results.forEach((r, i) => {
    console.log(
      `${pad(i + 1, 5)}${pad(r.status.toUpperCase(), 8)}${pad(r.page ?? '-', 14)}${pad(r.row ?? '-', 6)}${pad(r.errors, 5)}${pad(r.warnings, 6)}${pad(r.durationMs, 8)}${r.url}`
    );
  });
}

async function loadJobs() {
  log.info(`reading all rows of tab "${inputTab()}" from the sheet`);
  const jobs = await readInputRows();
  log.info(`sheet gave ${jobs.length} URL(s)`);
  return jobs;
}

/**
 * Runs one full check. Used by `node index.js` and by the Express API.
 * Returns a summary; throws only for setup failures (bad sheet URL, unreachable sheet, ...).
 */
export async function run() {
  await loadDotEnv();
  const dryRun = envBool('DRY_RUN', true);
  const render = envBool('RENDER', true);
  const concurrency = Number(process.env.CONCURRENCY) || 3;

  // DRY_RUN=true keeps reports locally for review. A live run writes only to the sheet.
  const outDir = dryRun ? path.join(ROOT, 'reports') : null;
  log.info(`run: dryRun=${dryRun} render=${render} concurrency=${concurrency}`);
  log.info(outDir ? `reports: ${outDir}` : 'reports: off (DRY_RUN=false, sheet only)');

  if (isDummy(sheetUrl())) throw new SheetError('SHEET_WEBHOOK_URL is still the dummy: set it in .env');

  const jobs = await loadJobs();
  if (!jobs.length) {
    log.warn('no URLs to check');
    return { ok: true, dryRun, checked: 0, pass: 0, warn: 0, fail: 0, wroteToSheet: false };
  }

  const expectations = JSON.parse(await readFile(path.join(ROOT, 'expectations.json'), 'utf8'));
  const started = Date.now();
  const s = await processJobs(jobs, {
    inspect,
    opts: { render, concurrency, out: outDir || undefined, format: 'json' },
    expectations,
    logger: log
  });

  printTable(s.results);
  console.log(`\nChecked ${s.done}: ${s.pass} pass, ${s.warn} warn, ${s.fail + s.error} fail in ${((Date.now() - started) / 1000).toFixed(1)}s`);

  const sheetRows = s.results.map((r) => r.sheetRow);
  let writeError = null;

  if (dryRun) {
    await mkdir(outDir, { recursive: true });
    // Exact body that would go to the sheet, saved in every dry run so it can be checked first.
    await writeFile(path.join(outDir, 'sheet-post-report.json'), JSON.stringify({ type: resultTab(), data: sheetRows }, null, 2));
    const summaryRows = s.results.map((r) => ({
      input: r.url,
      pageUrl: r.report.pageUrl ?? null,
      pageType: r.report.pageType ?? null,
      status: r.status,
      counts: r.report.counts ?? { error: 1, warn: 0, info: 0 }
    }));
    await writeFile(path.join(outDir, 'summary.json'), JSON.stringify(summaryRows, null, 2));
    await writeFile(path.join(outDir, 'summary.md'), summaryMarkdown(s.results.map((r) => r.report)));
    log.info('DRY_RUN=true: nothing written to the sheet');
    console.log(`Reports saved in ${outDir}`);
  } else {
    try {
      const w = await writeResultRows(sheetRows);
      log.info(`wrote ${w.written} row(s) to tab "${resultTab()}"`);
      log.info('DRY_RUN=false: nothing stored locally');
    } catch (e) {
      writeError = e.message;
      log.error(`rows NOT written to the sheet: ${e.message}`);
    }
  }

  return {
    ok: writeError === null,
    dryRun,
    checked: s.done,
    pass: s.pass,
    warn: s.warn,
    fail: s.fail + s.error,
    wroteToSheet: !dryRun && writeError === null,
    ...(writeError ? { writeError } : {})
  };
}

/** CLI entry: run once and set the exit code. */
async function cli() {
  try {
    const result = await run();
    process.exitCode = !result.ok || result.fail > 0 ? 1 : 0;
  } catch (e) {
    if (e instanceof SheetError) log.error(e.message);
    else log.error('run failed', e);
    process.exitCode = 2;
  }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) await cli();
