// Markdown views of the JSON result (for people; automation reads the JSON)

const esc = (s) => String(s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ');
const yn = (v) => (v === null ? 'n/a' : v ? 'yes' : '**no**');
const short = (v) => {
  const s = typeof v === 'string' ? v : JSON.stringify(v);
  return s.length > 90 ? s.slice(0, 87) + '...' : s;
};

export function toMarkdown(r) {
  const w = r.whoSeesWhat;
  const L = [];
  L.push(`# Schema view: ${r.pageUrl}`, '');
  L.push(`Page type: **${r.pageType || 'unknown'}** | Status: **${r.status.toUpperCase()}** | ${r.counts.error} errors, ${r.counts.warn} warnings | ${r.checkedAt}`, '');

  L.push('## Who sees what', '');
  L.push('| Reader | Reads | Sees |', '|---|---|---|');
  L.push(`| Bing, LLM crawlers (ChatGPT, Perplexity, Claude) | ${w.bingAndLlmCrawlers.reads} | ${esc(w.bingAndLlmCrawlers.types.join(', ') || 'nothing')} |`);
  L.push(`| Google | ${w.google.reads} | ${esc((w.google.types || []).join(', ') || '-')} |`);
  L.push(`| Rich Results Test | ${w.richResultsTest.reads} | ${esc(w.richResultsTest.features.map((f) => `${f.feature} (${f.count})`).join(', ') || 'no rich result items')} |`);
  L.push(`| validator.schema.org | ${w.schemaOrgValidator.reads} | ${w.schemaOrgValidator.items} items |`, '');
  if (w.richResultsTest.notShown.length) L.push(`Not shown by Rich Results Test (valid schema, no Google feature): ${w.richResultsTest.notShown.join(', ')}`, '');
  w.richResultsTest.features.filter((f) => f.note).forEach((f) => L.push(`- ${f.feature}: ${f.note}`));
  w.richResultsTest.notes.forEach((n) => L.push(`- ${n}`));
  L.push('');

  L.push('## Expected nodes', '');
  L.push('| Type | @id | Must be in | Raw HTML | After JS | Status |', '|---|---|---|---|---|---|');
  r.expected.forEach((e) => L.push(`| ${e.type}${e.optional ? ' (optional)' : ''} | ${esc(e.id || '-')} | ${e.need === 'source' ? 'raw HTML' : 'after JS ok'} | ${yn(e.inSource)} | ${yn(e.inRendered)} | ${e.status} |`));
  L.push('');

  L.push('## Issues', '');
  if (!r.issues.length) L.push('None.');
  for (const lvl of ['error', 'warn', 'info']) r.issues.filter((i) => i.level === lvl).forEach((i) => L.push(`- **${lvl}** \`${i.code}\` ${i.message}`));
  L.push('');

  L.push('## Nodes (merged by @id)', '');
  L.push('| Type | @id | Added by | Blocks | Key values |', '|---|---|---|---|---|');
  r.nodes.forEach((n) => L.push(`| ${esc(n.types.join('/'))} | ${esc(n.id)} | ${n.addedBy} | ${esc(n.blocks.join(', '))} | ${esc(Object.entries(n.summary).map(([k, v]) => `${k}: ${short(v)}`).join('; '))} |`));
  r.anonymousNodes.forEach((a) => L.push(`| ${esc(a.types.join('/'))} | (no @id) | | ${a.block} | ${esc(Object.entries(a.summary).map(([k, v]) => `${k}: ${short(v)}`).join('; '))} |`));
  L.push('');

  L.push('## JSON-LD blocks', '');
  L.push('| View | # | Location | Added by | Types | Parse |', '|---|---|---|---|---|---|');
  r.blocks.source.forEach((b) => L.push(`| raw HTML | ${b.index} | ${b.location} | server | ${esc(b.types.join(', '))} | ${b.parseError ? '**' + esc(b.parseError) + '**' : 'ok'} |`));
  (r.blocks.rendered || []).forEach((b) => L.push(`| after JS | ${b.index} | ${b.location} | ${b.addedBy} | ${esc(b.types.join(', '))} | ${b.parseError ? '**' + esc(b.parseError) + '**' : 'ok'} |`));
  L.push('');
  return L.join('\n');
}

export function summaryMarkdown(results) {
  const L = ['# Schema check summary', '', '| Page | Type | Status | Errors | Warnings |', '|---|---|---|---|---|'];
  results.forEach((r) => L.push(`| ${esc(r.pageUrl || r.input)} | ${esc(r.pageType || '-')} | ${r.status} | ${r.counts.error} | ${r.counts.warn} |`));
  return L.join('\n') + '\n';
}
