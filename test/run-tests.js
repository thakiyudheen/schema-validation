// Fixture tests: node test/run-tests.js  (add --source-only to skip Playwright)
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { inspect } from '../schema-view.js';

const render = !process.argv.includes('--source-only');
const exp = JSON.parse(await readFile(new URL('../expectations.json', import.meta.url), 'utf8'));
const f = (n) => new URL(`./fixtures/${n}`, import.meta.url).pathname;
const codes = (r) => r.issues.map((i) => i.code);
let n = 0;
const t = async (name, fn) => { await fn(); n++; console.log('ok', name); };

await t('homepage passes', async () => {
  const r = await inspect(f('home.html'), { render }, exp);
  assert.equal(r.pageType, 'Homepage');
  assert.equal(r.status, 'pass');
  assert.ok(r.expected.every((e) => e.status === 'ok'));
});

await t('country page: component nodes found inside shadow template', async () => {
  const r = await inspect(f('country.html'), { render, pageUrl: 'https://www.jobbatical.com/countries-we-relocate-to/germany' }, exp);
  assert.equal(r.pageType, 'Country page');
  assert.equal(r.counts.error, 0);
  assert.ok(r.blocks.source.some((b) => b.location === 'shadow-template'));
  assert.ok(codes(r).includes('shadow-template'));
});

await t('blog page: errors detected', async () => {
  const r = await inspect(f('blog.html'), { render }, exp);
  assert.equal(r.pageType, 'Blog post');
  assert.equal(r.status, 'fail');
  for (const c of ['json-parse', 'faq-answer']) assert.ok(codes(r).includes(c), c);
  if (render) {
    for (const c of ['duplicate-faq', 'typed-external-ref', 'haspart-itemlist', 'js-only-nodes']) assert.ok(codes(r).includes(c), c);
    assert.equal(r.nodes.find((x) => x.id.endsWith('#product')).addedBy, 'javascript');
    assert.equal(r.nodes.find((x) => x.id.endsWith('#webpage')).addedBy, 'server + javascript');
    assert.equal(r.issues.filter((i) => i.code === 'json-parse').length, 1);
  }
});

await t('JS-only node that must be in raw HTML is an error', async () => {
  const html = `<html><head><link rel="canonical" href="https://www.jobbatical.com/services/x"></head><body><script>
    var s=document.createElement('script');s.type='application/ld+json';
    s.textContent=JSON.stringify({"@graph":[{"@type":"Service","@id":"https://www.jobbatical.com/services/x#service","name":"X"}]});document.head.appendChild(s);</script></body></html>`;
  const { writeFile } = await import('node:fs/promises');
  const p = '/tmp/schema-view-js-only.html';
  await writeFile(p, html);
  const r = await inspect(p, { render }, exp);
  assert.ok(codes(r).includes('no-jsonld'));
  if (render) assert.equal(r.expected.find((e) => e.type === 'Service').status, 'js-only');
});

// Sheet rows and processing
const { normalizeRows, processJobs, SheetError, readInputRows, writeResultRows } = await import('../lib/sheet.js');
const { silentLogger } = await import('../lib/logger.js');

await t('rows: flat {url,row,page}', async () => {
  const j = normalizeRows([{ page: 'Blog', row: 2, url: 'https://www.jobbatical.com/blog/a' }]);
  assert.deepEqual(j, [{ page: 'Blog', row: 2, url: 'https://www.jobbatical.com/blog/a' }]);
});

await t('rows: grouped sheet format {name, urls:[{row,url}]}', async () => {
  const j = normalizeRows([{ name: 'Blog', urls: [{ row: 3, url: 'https://www.jobbatical.com/a' }, { row: 5, url: 'https://www.jobbatical.com/b' }] }, { name: 'City', urls: [{ row: 7, url: 'https://www.jobbatical.com/c' }] }]);
  assert.deepEqual(j.map((x) => [x.page, x.row]), [['Blog', 3], ['Blog', 5], ['City', 7]]);
});

await t('rows: reject non-http URLs and empty tabs', async () => {
  assert.throws(() => normalizeRows([{ page: 'x', url: '/etc/passwd' }]), SheetError);
  assert.throws(() => normalizeRows([{ page: 'x', url: 'file:///etc/hosts' }]), SheetError);
  assert.throws(() => normalizeRows([]), SheetError);
});

await t('read: Apps Script error answers become SheetError', async () => {
  const fake = async () => new Response(JSON.stringify({ status: 'error', message: 'no such tab' }), { status: 200 });
  await assert.rejects(() => readInputRows({ url: 'https://sheet.test/exec', fetchImpl: fake }), (e) => e instanceof SheetError && /no such tab/.test(e.message));
});

await t('read: non-JSON answer says what to check', async () => {
  const fake = async () => new Response('<html>login</html>', { status: 200 });
  await assert.rejects(() => readInputRows({ url: 'https://sheet.test/exec', fetchImpl: fake }), (e) => e instanceof SheetError && /not return JSON/.test(e.message));
});

await t('read: dummy URL fails before any request', async () => {
  await assert.rejects(() => readInputRows({ url: 'https://script.google.com/macros/s/DUMMY_DEPLOYMENT_ID/exec', fetchImpl: () => assert.fail('no fetch') }), SheetError);
});

await t('write: POSTs {type, data} as text/plain and checks the answer', async () => {
  let sent;
  const fake = async (u, o) => { sent = { u, o, body: JSON.parse(o.body) }; return new Response(JSON.stringify({ status: 'ok' }), { status: 200 }); };
  const r = await writeResultRows([{ url: 'https://a.test/x', status: 'pass' }], { url: 'https://sheet.test/exec', tab: 'Schema', fetchImpl: fake });
  assert.equal(sent.o.method, 'POST');
  assert.equal(sent.o.headers['Content-Type'], 'text/plain;charset=utf-8');
  assert.deepEqual(sent.body, { type: 'Schema', data: [{ url: 'https://a.test/x', status: 'pass' }] });
  assert.equal(r.written, 1);
});

await t('processJobs: every job checked, errors do not stop the batch, no sheet writes', async () => {
  const inspectFake = async (url) => {
    if (url.includes('bad')) throw new Error('boom');
    return { pageUrl: url, pageType: null, status: 'pass', checkedAt: 'now', counts: { error: 0, warn: 0, info: 0 }, whoSeesWhat: {} };
  };
  const jobs = normalizeRows([{ page: 'T', row: 1, url: 'https://a.test/ok' }, { page: 'T', row: 2, url: 'https://a.test/bad' }, { page: 'T', row: 3, url: 'https://a.test/ok2' }]);
  const s = await processJobs(jobs, { inspect: inspectFake, opts: { concurrency: 2 }, expectations: {}, logger: silentLogger });
  assert.equal(s.done, 3);
  assert.equal(s.pass, 2);
  assert.equal(s.error, 1);
  assert.ok(s.results.some((r) => r.row === 2 && r.sheetRow.status === 'error'));
});

console.log(`\n${n} tests passed${render ? '' : ' (source only)'}`);
