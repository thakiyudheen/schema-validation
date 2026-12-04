#!/usr/bin/env node
// Schema view: what each crawler / validator sees of a page's JSON-LD, checked against the expected schema.
// Usage: see README.md

import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { extractFromHtml, extractRendered, fetchHtml, canonicalFromHtml } from './lib/extract.js';
import { parseBlocks, buildView, summarize, typesOf } from './lib/graph.js';
import { runChecks, matchPageType, richResults, notShownByRrt, NOT_IN_RRT_NOTE } from './lib/checks.js';
import { toMarkdown, summaryMarkdown } from './lib/report.js';
import { loadDotEnv } from './lib/config.js';
import { createLogger } from './lib/logger.js';

const here = path.dirname(fileURLToPath(import.meta.url));

function parseArgs(argv) {
  const o = { inputs: [], render: true, format: 'json', failOn: 'error', concurrency: 3, expect: path.join(here, 'expectations.json') };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const next = () => argv[++i];
    if (a === '--source-only' || a === '--no-render') o.render = false;
    else if (a === '--urls') o.urlsFile = next();
    else if (a === '--page-url') o.pageUrl = next();
    else if (a === '--format') o.format = next();
    else if (a === '--out') o.out = next();
    else if (a === '--expect') o.expect = next();
    else if (a === '--fail-on') o.failOn = next();
    else if (a === '--concurrency') o.concurrency = Number(next());
    else if (a === '--no-graph') o.noGraph = true;
    else if (a === '-h' || a === '--help') o.help = true;
    else o.inputs.push(a);
  }
  return o;
}

const HELP = `schema-view <url|file.html ...> [options]
  --urls <file>         one URL per line
  --source-only         raw HTML only (no Playwright)
  --page-url <url>      page URL for a local .html file
  --format json|md|both output format (default json)
  --out <dir>           write one file per page + summary.json/summary.md
  --expect <file>       expectations file (default ./expectations.json)
  --fail-on error|warn|never   exit code 1 when issues at this level exist (default error)
  --no-graph            leave the merged node properties out of the JSON
  npm start             start the API server; POST /run to trigger a check
`;

const normPageUrl = (u) => {
  const x = new URL(u);
  x.hash = '';
  x.search = '';
  return x.toString().replace(/\/$/, '');
};

const normJson = (text) => {
  try {
    return JSON.stringify(JSON.parse(text.trim()));
  } catch {
    return text.trim();
  }
};

function viewSummary(view, origin) {
  // Main types: top-level items and nodes with an @id. allTypes: every @type, nested ones included.
  const main = new Set([...view.nodes.flatMap((n) => n.types), ...view.allTyped.filter((t) => t.top).flatMap((t) => typesOf(t.node))]);
  const all = new Set(view.allTyped.flatMap((t) => typesOf(t.node)));
  return { types: [...main].sort(), allTypes: [...all].sort(), nodes: view.nodes.map((n) => `${n.types.join('/')} ${n.id.replace(origin, '')}`) };
}

export async function inspect(input, opts, expectations) {
  const origin = expectations.origin;
  const isFile = !/^https?:\/\//i.test(input);
  let html, status = null, finalUrl = input;
  if (isFile) {
    html = await readFile(input, 'utf8');
  } else {
    ({ html, status, finalUrl } = await fetchHtml(input));
  }
  const canonical = canonicalFromHtml(html);
  const pageUrl = normPageUrl(opts.pageUrl || (isFile ? canonical || origin + '/' : finalUrl));
  const pagePath = new URL(pageUrl).pathname.replace(/\/$/, '');
  const pageType = matchPageType(expectations, pagePath);

  const srcBlocks = parseBlocks(extractFromHtml(html).map((b) => ({ ...b, origin: 'server' })));
  const source = { blocks: srcBlocks, view: buildView(srcBlocks) };

  let rendered = null;
  let renderError = null;
  if (opts.render) {
    try {
      const raw = await extractRendered(isFile ? pageUrl : input, { html: isFile ? html : null });
      const srcSet = new Set(srcBlocks.map((b) => normJson(b.text)));
      const rBlocks = parseBlocks(raw.map((b) => ({ ...b, origin: srcSet.has(normJson(b.text)) ? 'server' : 'js' })));
      rendered = { blocks: rBlocks, view: buildView(rBlocks) };
    } catch (e) {
      renderError = e.message.split('\n')[0];
    }
  }

  const checks = runChecks({ source, rendered, pageUrl, origin, expectations, pageType });
  if (renderError) checks.issues.push({ level: 'warn', code: 'render-failed', message: `Rendered view skipped: ${renderError}` }), checks.counts.warn++;
  if (!pageType) checks.issues.push({ level: 'info', code: 'no-page-type', message: `No page type in expectations matches ${pagePath || '/'}: only sitewide nodes and property rules were checked` }), checks.counts.info++;

  const main = rendered || source;
  const srcIds = new Set(source.view.nodes.map((n) => n.id));
  const rIds = rendered ? new Set(rendered.view.nodes.map((n) => n.id)) : null;
  const nodes = main.view.nodes.map((n) => ({
    id: n.id,
    types: n.types,
    inSource: srcIds.has(n.id),
    inRendered: rIds ? rIds.has(n.id) : null,
    addedBy: !srcIds.has(n.id) ? 'javascript' : n.definedIn.some((d) => d.origin === 'js') ? 'server + javascript' : 'server',
    blocks: [...new Set(n.definedIn.map((d) => `${d.block}:${d.location}${d.nested ? ' (nested)' : ''}`))],
    summary: summarize(n.props),
    ...(opts.noGraph ? {} : { props: n.props })
  }));

  const status_ = checks.counts.error ? 'fail' : checks.counts.warn ? 'warn' : 'pass';
  const rrtNotes = notShownByRrt(main.view).filter((t) => NOT_IN_RRT_NOTE[t]).map((t) => NOT_IN_RRT_NOTE[t]);

  return {
    input,
    pageUrl,
    pageType: pageType?.name || null,
    checkedAt: new Date().toISOString(),
    httpStatus: status,
    status: status_,
    counts: checks.counts,
    whoSeesWhat: {
      bingAndLlmCrawlers: { reads: 'raw HTML, no JavaScript', ...viewSummary(source.view, origin) },
      google: rendered ? { reads: 'rendered DOM after JavaScript', ...viewSummary(rendered.view, origin) } : { reads: 'not checked (--source-only or render failed)' },
      richResultsTest: {
        reads: rendered ? 'rendered DOM, reports Google rich result features only' : 'raw HTML only (render skipped), Google rich result features only',
        features: richResults(main.view),
        notShown: notShownByRrt(main.view),
        notes: rrtNotes
      },
      schemaOrgValidator: { reads: 'every item and type, no rich result rules', items: main.view.nodes.length + main.view.anonymous.length }
    },
    expected: checks.expected,
    issues: checks.issues,
    nodes,
    anonymousNodes: main.view.anonymous.map((a) => ({ types: a.types, block: a.definedIn[0].block, summary: summarize(a.props) })),
    blocks: {
      source: source.blocks.map((b) => ({ index: b.index, location: b.location, parseError: b.parseError, types: b.data ? topTypes(b.data) : [] })),
      rendered: rendered ? rendered.blocks.map((b) => ({ index: b.index, location: b.location, addedBy: b.origin === 'js' ? 'javascript' : 'server', parseError: b.parseError, types: b.data ? topTypes(b.data) : [] })) : null
    }
  };
}

function topTypes(data) {
  const arr = Array.isArray(data) ? data : data['@graph'] || [data];
  return arr.flatMap((n) => typesOf(n));
}

const slugFor = (url) => (new URL(url).pathname.replace(/^\/|\/$/g, '').replace(/[^a-z0-9]+/gi, '_') || 'home');

async function main() {
  await loadDotEnv();
  const log = createLogger('cli');
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) return console.log(HELP);
  const expectations = JSON.parse(await readFile(opts.expect, 'utf8'));

  let inputs = [...opts.inputs];
  if (opts.urlsFile) inputs.push(...(await readFile(opts.urlsFile, 'utf8')).split(/\r?\n/).map((s) => s.trim()).filter((s) => s && !s.startsWith('#')));
  if (!inputs.length) {
    console.error(HELP);
    process.exit(2);
  }

  const results = new Array(inputs.length);
  let next = 0;
  const worker = async () => {
    while (next < inputs.length) {
      const i = next++;
      try {
        results[i] = await inspect(inputs[i], opts, expectations);
      } catch (e) {
        results[i] = { input: inputs[i], status: 'error', counts: { error: 1, warn: 0, info: 0 }, issues: [{ level: 'error', code: 'fetch-failed', message: e.message }] };
      }
      if (inputs.length > 1) log.info(`[${i + 1}/${inputs.length}] ${results[i].status.padEnd(5)} ${inputs[i]}`);
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, Math.min(opts.concurrency, inputs.length)) }, worker));

  if (opts.out) {
    await mkdir(opts.out, { recursive: true });
    for (const r of results) {
      const base = path.join(opts.out, r.pageUrl ? slugFor(r.pageUrl) : `input_${results.indexOf(r)}`);
      if (opts.format !== 'md') await writeFile(base + '.json', JSON.stringify(r, null, 2));
      if (opts.format !== 'json' && r.whoSeesWhat) await writeFile(base + '.md', toMarkdown(r));
    }
    await writeFile(path.join(opts.out, 'summary.json'), JSON.stringify(results.map(({ input, pageUrl, pageType, status, counts }) => ({ input, pageUrl, pageType, status, counts })), null, 2));
    await writeFile(path.join(opts.out, 'summary.md'), summaryMarkdown(results));
    log.info(`wrote ${results.length} report(s) to ${opts.out}`);
  } else if (opts.format === 'md') {
    console.log(results.map((r) => (r.whoSeesWhat ? toMarkdown(r) : `# ${r.input}\n\n${r.issues[0].message}\n`)).join('\n---\n\n'));
  } else {
    console.log(JSON.stringify(results.length === 1 ? results[0] : results, null, 2));
  }

  const fail = results.some((r) => (opts.failOn === 'warn' ? r.counts.error + r.counts.warn : opts.failOn === 'never' ? 0 : r.counts.error) > 0);
  process.exit(fail ? 1 : 0);
}

if (process.argv[1] && existsSync(process.argv[1]) && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  main().catch((e) => {
    createLogger('cli').error('run failed', e);
    process.exit(2);
  });
}
