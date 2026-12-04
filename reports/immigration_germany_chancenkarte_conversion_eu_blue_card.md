# Schema view: https://www.jobbatical.com/immigration/germany-chancenkarte-conversion-eu-blue-card

Page type: **Immigration use case** | Status: **PASS** | 0 errors, 0 warnings | 2026-12-04T07:43:29.884Z

## Who sees what

| Reader | Reads | Sees |
|---|---|---|
| Bing, LLM crawlers (ChatGPT, Perplexity, Claude) | raw HTML, no JavaScript | Article, BreadcrumbList, FAQPage, Organization, Person, WebPage, WebSite |
| Google | rendered DOM after JavaScript | Article, BreadcrumbList, FAQPage, Organization, Person, WebPage, WebSite |
| Rich Results Test | rendered DOM, reports Google rich result features only | Article (1), Breadcrumbs (1), FAQ (1), Organization (1) |
| validator.schema.org | every item and type, no rich result rules | 9 items |

Not shown by Rich Results Test (valid schema, no Google feature): Person, WebPage, WebSite

- FAQ: Validated, but Google shows FAQ results only for well-known government and health sites

## Expected nodes

| Type | @id | Must be in | Raw HTML | After JS | Status |
|---|---|---|---|---|---|
| Organization | https://www.jobbatical.com/#organization | raw HTML | yes | yes | ok |
| WebSite | https://www.jobbatical.com/#website | raw HTML | yes | yes | ok |
| WebPage | https://www.jobbatical.com/immigration/germany-chancenkarte-conversion-eu-blue-card#webpage | raw HTML | yes | yes | ok |
| Article | https://www.jobbatical.com/immigration/germany-chancenkarte-conversion-eu-blue-card#article | raw HTML | yes | yes | ok |
| BreadcrumbList | https://www.jobbatical.com/immigration/germany-chancenkarte-conversion-eu-blue-card#breadcrumb | raw HTML | yes | yes | ok |
| FAQPage (optional) | https://www.jobbatical.com/immigration/germany-chancenkarte-conversion-eu-blue-card#faq | raw HTML | yes | yes | ok |

## Issues

- **info** `shadow-template` 1 block(s) sit inside <template shadowrootmode> (code component output). Google and validator.schema.org read them; confirm Bing in Webmaster Tools URL Inspection

## Nodes (merged by @id)

| Type | @id | Added by | Blocks | Key values |
|---|---|---|---|---|
| Organization | https://www.jobbatical.com/#organization | server | 0:head | name: Jobbatical; url: https://www.jobbatical.com/; areaServed: ["Australia","Austria","Belgium","Brazil","Bulgaria","Canada","Croatia","Czech Republic... |
| Person | https://www.jobbatical.com/authors/karoli-hindriks#main-author | server | 0:head (nested) | name: Karoli Hindriks; url: https://www.jobbatical.com/authors/karoli-hindriks |
| WebSite | https://www.jobbatical.com/#website | server | 0:head, 2:shadow-root (nested) | name: Jobbatical; url: https://www.jobbatical.com/; publisher: https://www.jobbatical.com/#organization |
| FAQPage | https://www.jobbatical.com/immigration/germany-chancenkarte-conversion-eu-blue-card#faq | server | 1:body | url: https://www.jobbatical.com/immigration/germany-chancenkarte-conversion-eu-blue-card; isPartOf: https://www.jobbatical.com/immigration/germany-chancenkarte-conversion-eu-blue-card#web...; mainEntity: ["Can an employee holding a Chancenkarte apply for an EU Blue Card while still abroad?"...; questions: 7 |
| WebPage | https://www.jobbatical.com/immigration/germany-chancenkarte-conversion-eu-blue-card#webpage | server | 2:shadow-root | name: Switching from Chancenkarte to EU Blue Card in Germany; url: https://www.jobbatical.com/immigration/germany-chancenkarte-conversion-eu-blue-card; datePublished: 2025-10-17T00:00:00Z; dateModified: 2026-11-17T00:00:00Z; reviewedBy: https://www.jobbatical.com/authors/margalida#main-author; publisher: https://www.jobbatical.com/#organization; isPartOf: https://www.jobbatical.com/#website; mainEntity: https://www.jobbatical.com/immigration/germany-chancenkarte-conversion-eu-blue-card#art...; breadcrumb: https://www.jobbatical.com/immigration/germany-chancenkarte-conversion-eu-blue-card#bre... |
| Person | https://www.jobbatical.com/authors/margalida#main-author | server | 2:shadow-root (nested) | name: Margalida; url: https://www.jobbatical.com/authors/margalida |
| Article | https://www.jobbatical.com/immigration/germany-chancenkarte-conversion-eu-blue-card#article | server | 2:shadow-root | headline: Switching from Chancenkarte to EU Blue Card in Hamburg; url: https://www.jobbatical.com/immigration/germany-chancenkarte-conversion-eu-blue-card; datePublished: 2025-10-17T00:00:00Z; dateModified: 2026-11-17T00:00:00Z; author: https://www.jobbatical.com/authors/carolin-urich#main-author; publisher: https://www.jobbatical.com/#organization; isPartOf: https://www.jobbatical.com/immigration/germany-chancenkarte-conversion-eu-blue-card#web...; about: Germany |
| Person | https://www.jobbatical.com/authors/carolin-urich#main-author | server | 2:shadow-root (nested) | name: Carolin Urich; url: https://www.jobbatical.com/authors/carolin-urich |
| BreadcrumbList | https://www.jobbatical.com/immigration/germany-chancenkarte-conversion-eu-blue-card#breadcrumb | server | 2:shadow-root | items: 4 |

## JSON-LD blocks

| View | # | Location | Added by | Types | Parse |
|---|---|---|---|---|---|
| raw HTML | 0 | head | server | Organization, WebSite | ok |
| raw HTML | 1 | shadow-template | server | WebPage, Article, BreadcrumbList | ok |
| raw HTML | 2 | body | server | FAQPage | ok |
| after JS | 0 | head | server | Organization, WebSite | ok |
| after JS | 1 | body | server | FAQPage | ok |
| after JS | 2 | shadow-root | server | WebPage, Article, BreadcrumbList | ok |
