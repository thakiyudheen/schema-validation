import { typesOf, isReference, walk } from './graph.js';

const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
const has = (o, k) => {
  const v = o?.[k];
  if (v === undefined || v === null || v === '') return false;
  if (Array.isArray(v)) return v.length > 0;
  return true;
};
const ISO_DATE = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?)?$/;

// What each tool shows. Rich Results Test only reports Google rich result features;
// validator.schema.org shows every item; Bing and LLM crawlers read only the raw HTML.
export const RICH_FEATURES = [
  { feature: 'Article', types: ['Article', 'BlogPosting', 'NewsArticle'] },
  { feature: 'Breadcrumbs', types: ['BreadcrumbList'] },
  { feature: 'FAQ', types: ['FAQPage'], note: 'Validated, but Google shows FAQ results only for well-known government and health sites' },
  { feature: 'Videos', types: ['VideoObject'] },
  { feature: 'Product snippets / Review snippets', types: ['Product'] },
  { feature: 'Software App', types: ['SoftwareApplication', 'WebApplication', 'MobileApplication'] },
  { feature: 'Organization', types: ['Organization', 'Corporation'], onlyTop: true },
  { feature: 'Event', types: ['Event'] },
  { feature: 'Job posting', types: ['JobPosting'] },
  { feature: 'Local business', types: ['LocalBusiness'] },
  { feature: 'Q&A', types: ['QAPage'] },
  { feature: 'Dataset', types: ['Dataset'] },
  { feature: 'Course', types: ['Course'] }
];
const NOT_IN_RRT_NOTE = {
  HowTo: 'HowTo rich results were retired by Google in 2023: Rich Results Test ignores it, validator.schema.org still shows it'
};

export function richResults(view) {
  const found = [];
  for (const f of RICH_FEATURES) {
    const items = view.allTyped.filter((t) => typesOf(t.node).some((x) => f.types.includes(x)) && (!f.onlyTop || t.top));
    if (items.length) found.push({ feature: f.feature, count: items.length, ids: [...new Set(items.map((i) => i.node['@id']).filter(Boolean))], note: f.note });
  }
  return found;
}

export function notShownByRrt(view) {
  const rrtTypes = new Set(RICH_FEATURES.flatMap((f) => f.types));
  const types = new Set(view.nodes.flatMap((n) => n.types).concat(view.anonymous.flatMap((a) => a.types)));
  return [...types].filter((t) => !rrtTypes.has(t)).sort();
}

// ---------- property rules (Google required = error, recommended = warn) ----------

function checkNode(node, path, push) {
  const types = typesOf(node);
  const id = node['@id'] || path;
  const req = (k, why) => !has(node, k) && push('error', 'missing-required', `${types.join('/')} is missing "${k}"${why ? ` (${why})` : ''}`, id);
  const rec = (k) => !has(node, k) && push('warn', 'missing-recommended', `${types.join('/')} has no "${k}"`, id);

  if (types.some((t) => ['Article', 'BlogPosting', 'NewsArticle'].includes(t))) {
    ['headline', 'image', 'datePublished', 'dateModified', 'author'].forEach(rec);
    if (typeof node.headline === 'string' && node.headline.length > 110) push('warn', 'headline-long', `headline is ${node.headline.length} characters (Google truncates over 110)`, id);
  }
  if (types.includes('BreadcrumbList')) {
    const items = Array.isArray(node.itemListElement) ? node.itemListElement : [];
    if (items.length < 2) push('error', 'breadcrumb-short', `BreadcrumbList has ${items.length} item(s); needs at least 2`, id);
    items.forEach((li, i) => {
      if (!has(li, 'name') && !has(li?.item, 'name')) push('error', 'breadcrumb-item', `crumb ${i + 1} has no name`, id);
      if (Number(li?.position) !== i + 1) push('error', 'breadcrumb-position', `crumb ${i + 1} has position ${li?.position}`, id);
      if (i < items.length - 1 && !has(li, 'item')) push('error', 'breadcrumb-item', `crumb ${i + 1} has no item URL`, id);
    });
  }
  if (types.includes('FAQPage')) {
    const qs = Array.isArray(node.mainEntity) ? node.mainEntity : node.mainEntity ? [node.mainEntity] : [];
    if (!qs.length) push('error', 'faq-empty', 'FAQPage has no questions', id);
    qs.forEach((q, i) => {
      if (!has(q, 'name')) push('error', 'faq-question', `question ${i + 1} has no name`, id);
      if (!has(q?.acceptedAnswer, 'text')) push('error', 'faq-answer', `question ${i + 1} has no acceptedAnswer.text`, id);
    });
  }
  if (types.includes('VideoObject')) {
    req('name'); req('thumbnailUrl'); req('uploadDate');
    rec('description');
    if (!has(node, 'contentUrl') && !has(node, 'embedUrl')) push('warn', 'missing-recommended', 'VideoObject has no contentUrl or embedUrl', id);
  }
  if (types.includes('Product')) {
    req('name');
    if (!has(node, 'review') && !has(node, 'aggregateRating') && !has(node, 'offers')) push('error', 'missing-required', 'Product needs review, aggregateRating or offers', id);
  }
  if (types.some((t) => ['SoftwareApplication', 'WebApplication', 'MobileApplication'].includes(t))) {
    req('name');
    if (!has(node, 'aggregateRating') && !has(node, 'review')) push('warn', 'software-app', 'SoftwareApplication has no aggregateRating or review: no Software App rich result', id);
    if (!has(node?.offers, 'price') && !(Array.isArray(node.offers) && node.offers.some((o) => has(o, 'price')))) push('warn', 'software-app', 'SoftwareApplication has no offers.price: no Software App rich result', id);
  }
  if (types.includes('AggregateRating')) {
    req('ratingValue');
    if (!has(node, 'ratingCount') && !has(node, 'reviewCount')) push('error', 'missing-required', 'AggregateRating needs ratingCount or reviewCount', id);
  }
  if (types.includes('Review')) {
    req('author');
    if (!has(node?.reviewRating, 'ratingValue')) push('error', 'missing-required', 'Review has no reviewRating.ratingValue', id);
  }
  if (types.includes('Organization') && node['@id']?.endsWith('#organization')) {
    ['name', 'url', 'logo'].forEach(rec);
  }
  if (types.includes('HowTo') && node.tool) {
    const tools = Array.isArray(node.tool) ? node.tool : [node.tool];
    if (tools.some((t) => !isObj(t) || !typesOf(t).includes('HowToTool'))) push('error', 'howto-tool', 'HowTo.tool must be HowToTool items', id);
  }
  if (node.hasPart) {
    const parts = Array.isArray(node.hasPart) ? node.hasPart : [node.hasPart];
    if (parts.some((p) => typesOf(p).includes('ItemList'))) push('warn', 'haspart-itemlist', 'hasPart points to an ItemList (not allowed by Google for CreativeWork parts)', id);
  }
  for (const k of ['datePublished', 'dateModified', 'uploadDate', 'dateCreated']) {
    if (typeof node[k] === 'string' && !ISO_DATE.test(node[k])) push('error', 'date-format', `${k} "${node[k]}" is not ISO 8601`, id);
  }
  for (const [k, v] of Object.entries(node)) {
    if (v === '' || (Array.isArray(v) && v.length === 0) || (isObj(v) && Object.keys(v).length === 0)) push('warn', 'empty-value', `${types.join('/') || 'item'} "${k}" is empty`, id);
  }
}

// ---------- expectations ----------

export function matchPageType(expectations, path) {
  return expectations.pageTypes.find((p) => new RegExp(p.match).test(path)) || null;
}

function resolveId(expId, pageUrl, origin) {
  if (!expId) return null;
  if (expId.startsWith('#')) return pageUrl + expId;
  if (expId.startsWith('/')) return origin + expId;
  return expId;
}

function findExpected(view, exp, pageUrl, origin) {
  if (!view) return null;
  const id = resolveId(exp.id, pageUrl, origin);
  const byId = id ? view.nodes.find((n) => n.id === id) : null;
  if (byId) return byId.types.includes(exp.type) ? byId : { ...byId, wrongType: true };
  if (!id) return view.allTyped.find((t) => typesOf(t.node).includes(exp.type)) || null;
  return null;
}

// ---------- main ----------

export function runChecks({ source, rendered, pageUrl, origin, expectations, pageType }) {
  const issues = [];
  const push = (level, code, message, node = null, extra = {}) => issues.push({ level, code, message, node, ...extra });

  // 1. Parse errors
  for (const [name, v] of [['source', source], ['rendered', rendered]]) {
    v?.blocks.filter((b) => b.parseError && (name === 'source' || b.origin === 'js')).forEach((b) => push('error', 'json-parse', `${name} block ${b.index} (${b.location}) is not valid JSON: ${b.parseError}`));
  }
  if (source && source.blocks.length === 0) push('error', 'no-jsonld', 'No JSON-LD in the raw HTML: Bing and LLM crawlers see no schema');

  // 2. Expected nodes
  const expected = [...(expectations.sitewide || []), ...(pageType?.nodes || [])];
  const expectedReport = expected.map((exp) => {
    const inSource = findExpected(source?.view, exp, pageUrl, origin);
    const inRendered = findExpected(rendered?.view, exp, pageUrl, origin);
    const id = resolveId(exp.id, pageUrl, origin);
    const label = `${exp.type}${id ? ` ${id.replace(origin, '')}` : ''}`;
    const need = exp.in || 'source';
    let status = 'ok';
    if (inSource?.wrongType || inRendered?.wrongType) {
      status = 'wrong-type';
      push('error', 'expected-wrong-type', `${label}: @id found but @type is ${(inSource || inRendered).types.join('/')}`, id);
    } else if (need === 'source' && !inSource) {
      if (inRendered) {
        status = 'js-only';
        push(exp.optional ? 'warn' : 'error', 'expected-js-only', `${label} exists only after JavaScript: Bing and LLM crawlers miss it`, id);
      } else if (rendered || !exp.optional) {
        status = 'missing';
        if (!exp.optional) push('error', 'expected-missing', `${label} is missing`, id);
      } else status = 'missing';
    } else if (need === 'rendered' && !inRendered && !inSource) {
      status = rendered ? 'missing' : 'not-checked';
      if (rendered && !exp.optional) push('error', 'expected-missing', `${label} is missing (also after JavaScript)`, id);
    }
    if (status === 'missing' && exp.optional) status = 'absent-optional';
    return { type: exp.type, id, need, optional: !!exp.optional, inSource: !!inSource && !inSource.wrongType, inRendered: rendered ? !!inRendered && !inRendered.wrongType : null, status };
  });

  // 3. Property rules on the fullest view
  const main = rendered?.view || source?.view;
  const seen = new Set();
  main?.allTyped.forEach((t) => {
    const key = t.node['@id'] ? `${t.node['@id']}|${typesOf(t.node).join()}|${JSON.stringify(t.node).length}` : t.path;
    if (seen.has(key)) return;
    seen.add(key);
    checkNode(t.node, t.path, push);
  });

  // 4. Graph-level checks
  if (main) {
    const faqs = main.allTyped.filter((t) => typesOf(t.node).includes('FAQPage'));
    const faqIds = new Set(faqs.map((f) => f.node['@id'] || f.path));
    if (faqIds.size > 1) push('error', 'duplicate-faq', `${faqIds.size} FAQPage items on the page (Google reports "Duplicate field FAQPage"): ${[...faqIds].join(', ')}`);
    const crumbs = new Set(main.allTyped.filter((t) => t.top && typesOf(t.node).includes('BreadcrumbList')).map((t) => t.node['@id'] || t.path));
    if (crumbs.size > 1) push('warn', 'duplicate-breadcrumb', `${crumbs.size} BreadcrumbList items on the page`);

    main.nodes.filter((n) => n.conflicts.length).forEach((n) => push('warn', 'id-conflict', `${n.id} is defined more than once with different values for: ${n.conflicts.join(', ')}`, n.id));
    main.nodes.forEach((n) => {
      if (n.id.startsWith('http://')) push('warn', 'id-format', `@id uses http: ${n.id}`, n.id);
      if (/\/#/.test(n.id) && !n.id.startsWith(origin + '/#')) push('warn', 'id-format', `@id has a trailing slash before #: ${n.id}`, n.id);
    });

    const defined = new Set(main.nodes.map((n) => n.id));
    // Same page = this page URL, or the origin (Organization/WebSite are defined on every page)
    const samePage = (id) => {
      const base = id.split('#')[0].replace(/\/$/, '');
      return id.includes('#') && (base === pageUrl || base === origin);
    };
    const unresolved = new Map();
    const external = new Set();
    main.references.forEach((r) => {
      if (defined.has(r.id)) return;
      if (samePage(r.id)) unresolved.set(r.id, r);
      else external.add(r.id);
      if (r.withType && !samePage(r.id)) push('warn', 'typed-external-ref', `Reference to ${r.id} carries @type: Google validates it as a full item on this page. Use a bare {"@id"}`, r.id);
    });
    unresolved.forEach((r, id) => push('warn', 'unresolved-ref', `${id} is referenced (${r.key}) but not defined on this page`, id));
    if (external.size) push('info', 'external-refs', `References to nodes defined on other pages: ${[...external].join(', ')}`);
  }

  // 5. View differences
  if (source && rendered) {
    const srcIds = new Set(source.view.nodes.map((n) => n.id));
    const jsOnly = rendered.view.nodes.filter((n) => !srcIds.has(n.id));
    if (jsOnly.length) push('info', 'js-only-nodes', `Added by JavaScript (Google only, not Bing/LLMs): ${jsOnly.map((n) => `${n.types.join('/')} ${n.id.replace(origin, '')}`).join('; ')}`);
  }
  const shadow = source?.blocks.filter((b) => b.location === 'shadow-template').length || 0;
  if (shadow) push('info', 'shadow-template', `${shadow} block(s) sit inside <template shadowrootmode> (code component output). Google and validator.schema.org read them; confirm Bing in Webmaster Tools URL Inspection`);

  const counts = { error: 0, warn: 0, info: 0 };
  issues.forEach((i) => counts[i.level]++);
  return { issues, expected: expectedReport, counts };
}

export { NOT_IN_RRT_NOTE };
