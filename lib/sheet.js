// Google Apps Script bridge. Same protocol the quora crawler uses:
//   GET  <SHEET_WEBHOOK_URL>?type=<tab>   -> JSON rows of that tab
//   POST <SHEET_WEBHOOK_URL>  {type, data} -> writes rows to that tab
// A response with {error} or {status:'error'} is a failure.
//
// Input rows (any of these):
//   { row|rowNumber, page|name, url }
//   { page|name, urls: [{ row, url }] }          (grouped)
// Settings (.env): SHEET_WEBHOOK_URL, SHEET_INPUT_TAB (default Input), SHEET_RESULT_TAB (default Schema).

import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { toMarkdown } from './report.js';
import { createLogger } from './logger.js';

const DUMMY_URL = 'https://script.google.com/macros/s/DUMMY_DEPLOYMENT_ID/exec';
export const sheetUrl = () => process.env.SHEET_WEBHOOK_URL || DUMMY_URL;
export const inputTab = () => process.env.SHEET_INPUT_TAB || 'Input';
export const resultTab = () => process.env.SHEET_RESULT_TAB || 'Schema';
export const isDummy = (url) => !url || /DUMMY/i.test(url);

export class SheetError extends Error {}

const isHttpUrl = (s) => {
  try {
    const u = new URL(s);
    return u.protocol === 'http:' || u.protocol === 'https:';
  } catch {
    return false;
  }
};

const slugFor = (url) => (new URL(url).pathname.replace(/^\/|\/$/g, '').replace(/[^a-z0-9]+/gi, '_') || 'home');

// Rows from the sheet -> jobs { page, row, url }. Throws SheetError with a reason.
export function normalizeRows(rows) {
  const jobs = rows.flatMap((item) => {
    if (Array.isArray(item?.urls)) {
      return item.urls.map((u) => ({ page: item.page ?? item.name ?? null, row: u?.row ?? u?.rowNumber ?? null, url: u?.url }));
    }
    return [{ page: item?.page ?? item?.name ?? null, row: item?.row ?? item?.rowNumber ?? null, url: item?.url }];
  });
  if (!jobs.length) throw new SheetError('the tab has no rows');
  jobs.forEach((j, i) => {
    if (typeof j.url !== 'string' || !isHttpUrl(j.url)) throw new SheetError(`row ${i + 1}: url must be http(s), got ${JSON.stringify(j.url)}`);
  });
  return jobs;
}

// Reads the JSON body; {error} / {status:'error'} from Apps Script becomes a SheetError.
async function parseResponse(response, label) {
  const text = await response.text();
  let result;
  try {
    result = JSON.parse(text);
  } catch {
    throw new SheetError(`${label} did not return JSON (HTTP ${response.status}): ${text.slice(0, 250)}`);
  }
  if (result?.error) throw new SheetError(`${label}: ${result.error}`);
  if (result?.status === 'error') throw new SheetError(`${label}: ${result.message}`);
  return result;
}

// Reads one tab (default SHEET_INPUT_TAB) and returns jobs.
export async function readInputRows({ url = sheetUrl(), tab = inputTab(), fetchImpl = fetch } = {}) {
  if (isDummy(url)) throw new SheetError('SHEET_WEBHOOK_URL is still the dummy: set it in .env');
  let response;
  try {
    response = await fetchImpl(`${url}?type=${encodeURIComponent(tab)}`, { redirect: 'follow', signal: AbortSignal.timeout(30000) });
  } catch (e) {
    throw new SheetError(`could not reach the sheet: ${e.message}`);
  }
  if (!response.ok) throw new SheetError(`sheet tab "${tab}" answered HTTP ${response.status}`);
  const result = await parseResponse(response, `sheet tab "${tab}"`);
  const rows = Array.isArray(result) ? result : Array.isArray(result?.data) ? result.data : null;
  if (!rows) throw new SheetError(`sheet tab "${tab}" returned no row list`);
  try {
    return normalizeRows(rows);
  } catch (e) {
    throw new SheetError(`sheet tab "${tab}": ${e.message}`);
  }
}

// Writes result rows to one tab in a single POST.
export async function writeResultRows(rows, { url = sheetUrl(), tab = resultTab(), fetchImpl = fetch } = {}) {
  if (isDummy(url)) throw new SheetError('SHEET_WEBHOOK_URL is still the dummy: set it in .env');
  let response;
  try {
    response = await fetchImpl(url, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ type: tab, data: rows }),
      signal: AbortSignal.timeout(60000)
    });
  } catch (e) {
    throw new SheetError(`could not write to the sheet: ${e.message}`);
  }
  if (!response.ok) throw new SheetError(`writing to tab "${tab}" failed: HTTP ${response.status}`);
  await parseResponse(response, `writing to tab "${tab}"`);
  return { written: rows.length, tab };
}

// One result row for the sheet: expected nodes, missing nodes, node types, errors and warnings with details.
// Info items are left out on purpose. The full detail stays in the saved .json report.
const CELL_LIMIT = 45000; // Google Sheets allows 50,000 characters per cell
const clip = (text) => (text.length > CELL_LIMIT ? text.slice(0, CELL_LIMIT - 20) + '\n...[cut, see report]' : text);

export function toSheetRow(job, report, reportFile = null) {
  const base = { page: job.page, row: job.row, url: job.url, reportFile };
  if (!report.whoSeesWhat) {
    const msg = report.issues?.[0]?.message ?? 'check failed';
    return { ...base, pageUrl: null, pageType: null, status: report.status, checkedAt: new Date().toISOString(),
      expectedFound: '0/0', missingNodes: '', nodeTypes: '', errors: report.counts?.error ?? 1, errorNodes: '', errorDetails: msg,
      warnings: 0, warningNodes: '', warningDetails: '', error: msg };
  }

  const required = (report.expected || []).filter((e) => !e.optional);
  const found = required.filter((e) => e.status === 'ok');
  const missing = required.filter((e) => e.status !== 'ok').map((e) => `${e.type} (${e.id || '-'}): ${e.status === 'js-only' ? 'only after JavaScript' : e.status === 'wrong-type' ? 'wrong @type' : 'missing'}`);
  const nodeTypes = [...new Set((report.nodes || []).flatMap((n) => n.types))].sort();
  const issues = (level) => (report.issues || []).filter((i) => i.level === level);
  const detail = (i) => `${i.code}${i.node ? ` @ ${i.node}` : ''}: ${i.message}`;
  const errs = issues('error');
  const warns = issues('warn');
  const nodesOf = (list) => [...new Set(list.map((i) => i.node).filter(Boolean))].join(', ');

  return { ...base, pageUrl: report.pageUrl, pageType: report.pageType, status: report.status, checkedAt: report.checkedAt,
    expectedFound: `${found.length}/${required.length}`, missingNodes: clip(missing.join('\n')), nodeTypes: nodeTypes.join(', '),
    errors: errs.length, errorNodes: nodesOf(errs), errorDetails: clip(errs.map(detail).join('\n')),
    warnings: warns.length, warningNodes: nodesOf(warns), warningDetails: clip(warns.map(detail).join('\n')) };
}

// Checks every job with at most `concurrency` in flight. Logs each result and saves reports when opts.out is set.
// Does not write to the sheet; the caller does that once with writeResultRows.
export async function processJobs(jobs, { inspect, opts, expectations, logger = createLogger('check') }) {
  let next = 0;
  const results = new Array(jobs.length);
  const summary = { total: jobs.length, done: 0, pass: 0, warn: 0, fail: 0, error: 0, results };

  const worker = async () => {
    while (next < jobs.length) {
      const i = next++;
      const job = jobs[i];
      const started = Date.now();
      let report;
      try {
        report = await inspect(job.url, opts, expectations);
      } catch (e) {
        logger.error(`check crashed for ${job.url}`, e);
        report = { input: job.url, status: 'error', counts: { error: 1, warn: 0, info: 0 }, issues: [{ level: 'error', code: 'fetch-failed', message: e.message }] };
      }
      const ms = Date.now() - started;

      let reportFile = null;
      if (opts.out && report.whoSeesWhat) {
        try {
          await mkdir(opts.out, { recursive: true });
          const base = path.join(opts.out, slugFor(report.pageUrl));
          await writeFile(base + '.json', JSON.stringify(report, null, 2));
          await writeFile(base + '.md', toMarkdown(report));
          reportFile = base + '.md';
        } catch (e) {
          logger.error(`could not save report for ${job.url}`, e);
        }
      }

      const status = report.status;
      summary.done++;
      summary[status] = (summary[status] || 0) + 1;
      const line = `${String(summary.done).padStart(String(jobs.length).length)}/${jobs.length} ${status.toUpperCase().padEnd(5)} ${job.page ?? '-'} row ${job.row ?? '-'} (${ms} ms) ${job.url}`;
      if (status === 'pass') logger.info(line);
      else if (status === 'warn') logger.warn(line);
      else logger.error(line);

      results[i] = {
        page: job.page, row: job.row, url: job.url, status, errors: report.counts?.error ?? 0, warnings: report.counts?.warn ?? 0,
        pageType: report.pageType ?? null, durationMs: ms, reportFile, report, sheetRow: toSheetRow(job, report, reportFile)
      };
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, Math.min(opts.concurrency || 3, jobs.length)) }, worker));
  return summary;
}
