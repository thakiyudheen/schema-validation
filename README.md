# Jobbatical Schema View

One check that shows what each reader sees of a page's JSON-LD and compares it with the schema the page should have.

## Why the three tools disagree

| Reader | What it reads | What it reports |
|---|---|---|
| Bing, LLM crawlers (ChatGPT, Perplexity, Claude) | Raw HTML only. No JavaScript | Everything in the HTML source |
| Google Search | Rendered page, after JavaScript | Everything, but rich results only for supported types |
| Rich Results Test | Rendered page | **Only Google rich result features** (Article, Breadcrumbs, FAQ, Videos, Product/Review, Software App, Organization...). WebPage, WebSite, Service, Country, City, Person, ItemList and HowTo are valid but never listed |
| validator.schema.org | The page as fetched | Every item and type, no Google rules. Shows each JSON-LD block as a separate item, so nodes split across blocks (same `@id`) appear twice |
| Bing Webmaster Tools (URL Inspection) | Raw HTML | Bing's own view |

None of them alone answers "is the expected schema on this page, and who sees it". This tool reads the page twice (raw HTML and rendered), merges the nodes by `@id`, and reports per reader.

## Install (once)

Node.js 20+.

```
npm install
npx playwright install chromium
```

Without Playwright the tool still works with `--source-only` (raw HTML view only).

## Run

```
node schema-view.js https://www.jobbatical.com/blog/<slug>                      # JSON to stdout
node schema-view.js https://www.jobbatical.com/blog/<slug> --format md          # readable report
node schema-view.js --urls urls.txt --format both --out reports                 # batch: one .json + .md per page, summary.json, summary.md
node schema-view.js page.html --page-url https://www.jobbatical.com/services/x  # saved HTML (e.g. staging export)
```

Options: `--source-only`, `--expect <file>`, `--fail-on error|warn|never` (default `error`), `--concurrency <n>` (default 3), `--no-graph` (leave full node properties out).

Staging: pass the `*.webflow.io` URL and `--page-url` with the live URL, so the expected `@id`s (always `https://www.jobbatical.com/...`) match.

## Exit codes (for automation)

| Code | Meaning |
|---|---|
| 0 | No issues at the `--fail-on` level |
| 1 | At least one page has issues at the `--fail-on` level |
| 2 | Bad arguments or crash |

## Output contract (JSON, one object per page)

```jsonc
{
  "input": "https://www.jobbatical.com/blog/x",
  "pageUrl": "https://www.jobbatical.com/blog/x",      // canonical, no trailing slash
  "pageType": "Blog post",                              // from expectations.json, null if no match
  "checkedAt": "2026-11-26T10:00:00.000Z",
  "httpStatus": 200,
  "status": "pass | warn | fail | error",
  "counts": { "error": 0, "warn": 1, "info": 2 },

  "whoSeesWhat": {
    "bingAndLlmCrawlers": { "reads": "...", "types": [...], "allTypes": [...], "nodes": ["BlogPosting /blog/x#article", ...] },
    "google":             { "reads": "...", "types": [...], "allTypes": [...], "nodes": [...] },
    "richResultsTest":    { "features": [{ "feature": "Article", "count": 1, "ids": [...], "note"?: "..." }], "notShown": ["WebPage", ...], "notes": [...] },
    "schemaOrgValidator": { "items": 9 }
  },

  "expected": [                                          // one row per expected node
    { "type": "BlogPosting", "id": "https://www.jobbatical.com/blog/x#article", "need": "source | rendered",
      "optional": false, "inSource": true, "inRendered": true,
      "status": "ok | missing | js-only | wrong-type | absent-optional | not-checked" }
  ],

  "issues": [ { "level": "error | warn | info", "code": "faq-answer", "message": "...", "node": "<@id or path>" } ],

  "nodes": [                                             // merged by @id, nested nodes with @id included
    { "id": "...#article", "types": ["BlogPosting"], "inSource": true, "inRendered": true,
      "addedBy": "server | javascript | server + javascript",
      "blocks": ["1:shadow-template"], "summary": { "headline": "...", "author": "...#main-author" },
      "props": { ... full merged properties ... } }
  ],
  "anonymousNodes": [ { "types": [...], "block": 2, "summary": {...} } ],
  "blocks": {
    "source":   [ { "index": 0, "location": "head | body | shadow-template", "parseError": null, "types": [...] } ],
    "rendered": [ { "index": 0, "location": "head | body | shadow-root", "addedBy": "server | javascript", "parseError": null, "types": [...] } ]
  }
}
```

Batch runs print an array (or write files with `--out`).

## Issue codes

| Code | Level | Meaning |
|---|---|---|
| `no-jsonld` | error | No JSON-LD in the raw HTML |
| `json-parse` | error | A block is not valid JSON |
| `expected-missing` | error | Expected node not found (optional nodes raise no issue) |
| `expected-js-only` | error (warn if optional) | Must be in raw HTML but only appears after JavaScript: Bing/LLMs miss it |
| `expected-wrong-type` | error | `@id` found with another `@type` |
| `missing-required` / `missing-recommended` | error / warn | Google required / recommended property absent (Article, VideoObject, Product, AggregateRating, Review, Organization) |
| `breadcrumb-short` / `breadcrumb-item` / `breadcrumb-position` | error | BreadcrumbList structure |
| `faq-empty` / `faq-question` / `faq-answer` | error | FAQPage structure |
| `duplicate-faq` | error | More than one FAQPage on the page |
| `duplicate-breadcrumb` | warn | More than one BreadcrumbList |
| `date-format` | error | Date not ISO 8601 |
| `howto-tool` | error | `HowTo.tool` not HowToTool |
| `haspart-itemlist` | warn | `hasPart` points to an ItemList |
| `typed-external-ref` | warn | Reference to another page's node carries `@type` (use bare `{"@id"}`) |
| `unresolved-ref` | warn | Same-page `@id` referenced but never defined |
| `id-conflict` | warn | Same `@id` defined twice with different values |
| `id-format` | warn | `@id` uses http or a trailing slash before `#` |
| `empty-value` | warn | Empty string, array or object |
| `software-app` | warn | SoftwareApplication without rating or price |
| `render-failed` | warn | Rendered view skipped |
| `js-only-nodes` | info | Nodes added by JavaScript (Google only) |
| `shadow-template` | info | Blocks inside `<template shadowrootmode>` (code components) |
| `external-refs` | info | References to nodes on other pages |
| `no-page-type` | info | URL matches no page type |

## Expected schema per page type

`expectations.json` lists, per URL pattern, the nodes each page must have and where:
- `"in": "source"`: must be in the raw HTML (static head code, code components, FAQ embed).
- `"in": "rendered"`: may come from JavaScript (reviews, experts, collection FAQs, HowTo on city pages).
- `"optional": true`: reported, never an error when absent.
- `id`: `#x` = page URL + `#x`; `/#x` = `https://www.jobbatical.com/#x`.

Change this file when a template's schema changes (same moment as the schema documentation doc).

## Known limits

- Bing and code components: blocks inside `<template shadowrootmode>` are in the raw HTML, and Google and validator.schema.org read them. Bing's handling is not documented: confirm once in Bing Webmaster Tools > URL Inspection and keep the `shadow-template` info line as a reminder.
- Rich result rules cover the types used on jobbatical.com, not every Google feature. Rich Results Test remains the final word for eligibility.
- The tool does not check the visible page text against the schema (Google requires FAQ and review content to be visible).

## Tests

```
npm test                         # fixtures, with Playwright
node test/run-tests.js --source-only
```


## Runs

No prompts. Settings are in `.env` (copy `.env.example`).

```
node index.js            # run one check directly (no server)
npm start                # start the Express API (node server.js)
node server              # same as npm start
npm run check -- <url>   # one page or a batch (see Run above)
npm test                 # fixture tests, with the browser
npm run test:source      # fixture tests, raw HTML only
```

- `node index.js` reads the sheet, checks every URL and exits. It does not start a server.
- `npm start` / `node server.js` starts the API and waits for a call to `/review-urls`.

## API (trigger a check)

The server does the sheet run when the endpoint is called. Nothing runs on a timer. No token is needed.

| Method | Path | What it does |
|---|---|---|
| `POST` | `/review-urls` | Read the Input tab, check every URL, write results, then return the summary |
| `POST` | `/review-urls?async=1` | Start the run and return `202` immediately; poll `/status` for the result |
| `GET` | `/status` | `{ running, lastRun }` |
| `GET` | `/health` | `{ ok: true }` |
| `GET` | `/` | Service info and endpoint list |

```bash
curl -X POST http://localhost:3000/review-urls
curl -X POST "http://localhost:3000/review-urls?async=1"
curl http://localhost:3000/status
```

- Only one run happens at a time. A second call while a run is active gets `409`.
- `POST /review-urls` waits for the whole run, which can take a while with many URLs. Use `?async=1` if your proxy has a request timeout.

- `DRY_RUN=true` (default): all URLs are checked and reports are saved to `reports/`, nothing is written to the sheet.
- `DRY_RUN=false`: the result rows are written to the result tab and **nothing is stored locally** (no `reports/`).
- `RENDER=false` skips the browser (raw HTML only). `CONCURRENCY` sets how many URLs run at once (default 3).

Sheet protocol (same as the quora crawler):
- Read: `GET <SHEET_WEBHOOK_URL>?type=Input` returns the rows. Accepted: `{row|rowNumber, page|name, url}` or grouped `{name|page, urls: [{row, url}]}`.
- Write: `POST <SHEET_WEBHOOK_URL>` with `{type: "Schema", data: [...]}`, one request per run.

Output goes to `reports/`, in the same layout as before: one `.json` and `.md` per URL, plus `summary.json` and `summary.md`. Each run replaces the files of the URLs it checked. The terminal shows a table with status, errors, warnings and time.

Logs show time, level and source (`server`, `sheet`, `check`, `cli`). Errors include the reason: dummy or missing sheet URL, sheet unreachable, HTTP error, Apps Script error, non-JSON answer, rows in an unknown shape, non-http(s) URL, failed write, failed check. A failed check does not stop the run.

Checks per URL: JSON-LD in raw HTML and rendered view, expected nodes for the page type (`expectations.json`), Google rich result rules, dates, `@id`s, references, empty values. Status: `pass`, `warn`, `fail` (`error` when the check crashed).

## Deploy on Render (web service)

The app is an Express server, so deploy it as a **Web Service** (no cron). The included `Dockerfile` uses Playwright's image, so the rendered (browser) view works without extra setup.

1. Push this folder to a GitHub repository.
2. In Render: **New > Web Service**, select the repo, and choose **Docker** as the runtime (it finds the `Dockerfile`).
3. Add the environment variables (at minimum `SHEET_WEBHOOK_URL`).
4. Deploy, then trigger a run:

```bash
curl -X POST https://<your-service>.onrender.com/review-urls
curl https://<your-service>.onrender.com/status
```

Notes:
- `.env` is not read on Render. Set `DRY_RUN`, `RENDER`, `CONCURRENCY`, etc. in the dashboard.
- Production should use `DRY_RUN=false`: results go to the sheet and no files are stored on the instance.
- Render sets `PORT` automatically; `server.js` reads it.
- If rendering is not needed, set `RENDER=false` and a smaller Node image works too; the Dockerfile is still the simplest reliable path.
