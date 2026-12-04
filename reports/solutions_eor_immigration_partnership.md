# Schema view: https://www.jobbatical.com/solutions/eor-immigration-partnership

Page type: **Solution page** | Status: **FAIL** | 3 errors, 1 warnings | 2026-12-04T07:43:54.843Z

## Who sees what

| Reader | Reads | Sees |
|---|---|---|
| Bing, LLM crawlers (ChatGPT, Perplexity, Claude) | raw HTML, no JavaScript | FAQPage, Organization, Person, WebSite |
| Google | rendered DOM after JavaScript | FAQPage, Organization, Person, WebSite |
| Rich Results Test | rendered DOM, reports Google rich result features only | FAQ (1), Organization (1) |
| validator.schema.org | every item and type, no rich result rules | 4 items |

Not shown by Rich Results Test (valid schema, no Google feature): Person, WebSite

- FAQ: Validated, but Google shows FAQ results only for well-known government and health sites

## Expected nodes

| Type | @id | Must be in | Raw HTML | After JS | Status |
|---|---|---|---|---|---|
| Organization | https://www.jobbatical.com/#organization | raw HTML | yes | yes | ok |
| WebSite | https://www.jobbatical.com/#website | raw HTML | yes | yes | ok |
| WebPage | https://www.jobbatical.com/solutions/eor-immigration-partnership#webpage | raw HTML | **no** | **no** | missing |
| Service | https://www.jobbatical.com/solutions/eor-immigration-partnership#service | raw HTML | **no** | **no** | missing |
| BreadcrumbList | https://www.jobbatical.com/solutions/eor-immigration-partnership#breadcrumb | raw HTML | **no** | **no** | missing |
| FAQPage (optional) | https://www.jobbatical.com/solutions/eor-immigration-partnership#faq | raw HTML | yes | yes | ok |

## Issues

- **error** `expected-missing` WebPage /solutions/eor-immigration-partnership#webpage is missing
- **error** `expected-missing` Service /solutions/eor-immigration-partnership#service is missing
- **error** `expected-missing` BreadcrumbList /solutions/eor-immigration-partnership#breadcrumb is missing
- **warn** `unresolved-ref` https://www.jobbatical.com/solutions/eor-immigration-partnership#webpage is referenced (isPartOf) but not defined on this page

## Nodes (merged by @id)

| Type | @id | Added by | Blocks | Key values |
|---|---|---|---|---|
| Organization | https://www.jobbatical.com/#organization | server | 0:head | name: Jobbatical; url: https://www.jobbatical.com/; areaServed: ["Australia","Austria","Belgium","Brazil","Bulgaria","Canada","Croatia","Czech Republic... |
| Person | https://www.jobbatical.com/authors/karoli-hindriks#main-author | server | 0:head (nested) | name: Karoli Hindriks; url: https://www.jobbatical.com/authors/karoli-hindriks |
| WebSite | https://www.jobbatical.com/#website | server | 0:head | name: Jobbatical; url: https://www.jobbatical.com/; publisher: https://www.jobbatical.com/#organization |
| FAQPage | https://www.jobbatical.com/solutions/eor-immigration-partnership#faq | server | 1:body | url: https://www.jobbatical.com/solutions/eor-immigration-partnership; isPartOf: https://www.jobbatical.com/solutions/eor-immigration-partnership#webpage; mainEntity: ["How quickly can we integrate Jobbatical's immigration services with our EOR platform?...; questions: 8 |

## JSON-LD blocks

| View | # | Location | Added by | Types | Parse |
|---|---|---|---|---|---|
| raw HTML | 0 | head | server | Organization, WebSite | ok |
| raw HTML | 1 | body | server | FAQPage | ok |
| after JS | 0 | head | server | Organization, WebSite | ok |
| after JS | 1 | body | server | FAQPage | ok |
