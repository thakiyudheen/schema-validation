import { createRequire } from 'node:module';

// Finds JSON-LD blocks in raw HTML (what Bing, LLM crawlers and "View Page Source" see)
// and in the rendered DOM (what Google sees after running JavaScript).

const SCRIPT_RE = /<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi;
const LDJSON_TYPE_RE = /\btype\s*=\s*(["']?)application\/ld\+json\1/i;
const TEMPLATE_RE = /<(\/?)template\b([^>]*)>/gi;

// Returns [{ index, location: 'head'|'body'|'shadow-template', text }]
export function extractFromHtml(html) {
  const headEnd = (() => {
    const m = /<\/head\s*>/i.exec(html);
    return m ? m.index : -1;
  })();

  // Template ranges: is a position inside <template shadowrootmode=...> (code component output)?
  const tplTokens = [];
  for (const m of html.matchAll(TEMPLATE_RE)) {
    tplTokens.push({ pos: m.index, close: m[1] === '/', shadow: /shadowrootmode/i.test(m[2] || '') });
  }
  const insideShadowTemplate = (pos) => {
    const stack = [];
    for (const t of tplTokens) {
      if (t.pos >= pos) break;
      if (t.close) stack.pop();
      else stack.push(t.shadow);
    }
    return stack.includes(true);
  };

  const blocks = [];
  for (const m of html.matchAll(SCRIPT_RE)) {
    if (!LDJSON_TYPE_RE.test(m[1])) continue;
    const pos = m.index;
    const location = insideShadowTemplate(pos)
      ? 'shadow-template'
      : headEnd !== -1 && pos < headEnd
        ? 'head'
        : 'body';
    blocks.push({ index: blocks.length, location, text: m[2] });
  }
  return blocks;
}

export function canonicalFromHtml(html) {
  const m =
    /<link\b[^>]*rel\s*=\s*["']?canonical["']?[^>]*href\s*=\s*["']([^"']+)["']/i.exec(html) ||
    /<link\b[^>]*href\s*=\s*["']([^"']+)["'][^>]*rel\s*=\s*["']?canonical/i.exec(html);
  return m ? m[1] : null;
}

const BROWSER_UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

export async function fetchHtml(url, ua = BROWSER_UA) {
  const res = await fetch(url, { headers: { 'user-agent': ua, accept: 'text/html' }, redirect: 'follow' });
  const html = await res.text();
  return { status: res.status, finalUrl: res.url, html };
}

// Rendered DOM via Playwright (optional dependency). Walks open shadow roots too.
export async function extractRendered(target, { isFile = false, html = null, timeoutMs = 30000, waitMs = 1500 } = {}) {
  let playwright;
  try {
    playwright = await import('playwright');
  } catch {
    try {
      playwright = createRequire(import.meta.url)('playwright'); // globally installed Playwright
    } catch {
      throw new Error('Rendered view needs Playwright: run "npm install" and "npx playwright install chromium"');
    }
  }
  const browser = await playwright.chromium.launch();
  try {
    const page = await browser.newPage({ userAgent: BROWSER_UA });
    if (html !== null) {
      // Local file: load its HTML with the page URL as base so relative logic in scripts still works
      await page.route('**/*', (route) => {
        if (route.request().isNavigationRequest()) {
          return route.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: html });
        }
        return route.abort();
      });
      await page.goto(target, { waitUntil: 'load', timeout: timeoutMs });
    } else {
      await page.goto(target, { waitUntil: 'load', timeout: timeoutMs });
      await page.waitForLoadState('networkidle', { timeout: timeoutMs }).catch(() => {});
    }
    await page.waitForTimeout(waitMs);
    return await page.evaluate(() => {
      const out = [];
      const walk = (root, inShadow) => {
        root.querySelectorAll('script').forEach((s) => {
          if ((s.getAttribute('type') || '').trim().toLowerCase() !== 'application/ld+json') return;
          const location = inShadow ? 'shadow-root' : s.closest('head') ? 'head' : 'body';
          out.push({ index: out.length, location, text: s.textContent || '' });
        });
        root.querySelectorAll('*').forEach((el) => {
          if (el.shadowRoot) walk(el.shadowRoot, true);
        });
      };
      walk(document, false);
      return out;
    });
  } finally {
    await browser.close();
  }
}
