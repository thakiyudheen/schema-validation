# Schema view: https://www.jobbatical.com/immigration/spain-student-permit-to-40-hours

Page type: **Immigration use case** | Status: **PASS** | 0 errors, 0 warnings | 2026-12-04T07:43:35.359Z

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
| WebPage | https://www.jobbatical.com/immigration/spain-student-permit-to-40-hours#webpage | raw HTML | yes | yes | ok |
| Article | https://www.jobbatical.com/immigration/spain-student-permit-to-40-hours#article | raw HTML | yes | yes | ok |
| BreadcrumbList | https://www.jobbatical.com/immigration/spain-student-permit-to-40-hours#breadcrumb | raw HTML | yes | yes | ok |
| FAQPage (optional) | https://www.jobbatical.com/immigration/spain-student-permit-to-40-hours#faq | raw HTML | yes | yes | ok |

## Issues

- **info** `shadow-template` 1 block(s) sit inside <template shadowrootmode> (code component output). Google and validator.schema.org read them; confirm Bing in Webmaster Tools URL Inspection

## Nodes (merged by @id)

| Type | @id | Added by | Blocks | Key values |
|---|---|---|---|---|
| Organization | https://www.jobbatical.com/#organization | server | 0:head | name: Jobbatical; url: https://www.jobbatical.com/; areaServed: ["Australia","Austria","Belgium","Brazil","Bulgaria","Canada","Croatia","Czech Republic... |
| Person | https://www.jobbatical.com/authors/karoli-hindriks#main-author | server | 0:head (nested) | name: Karoli Hindriks; url: https://www.jobbatical.com/authors/karoli-hindriks |
| WebSite | https://www.jobbatical.com/#website | server | 0:head, 2:shadow-root (nested) | name: Jobbatical; url: https://www.jobbatical.com/; publisher: https://www.jobbatical.com/#organization |
| FAQPage | https://www.jobbatical.com/immigration/spain-student-permit-to-40-hours#faq | server | 1:body | url: https://www.jobbatical.com/immigration/spain-student-permit-to-40-hours; isPartOf: https://www.jobbatical.com/immigration/spain-student-permit-to-40-hours#webpage; mainEntity: ["What proof does payroll need before switching the employee to 40 hours?","Does a Moro...; questions: 7 |
| WebPage | https://www.jobbatical.com/immigration/spain-student-permit-to-40-hours#webpage | server | 2:shadow-root | name: Spain: 30 to 40 Hours Full-Time Permit \| Jobbatical; url: https://www.jobbatical.com/immigration/spain-student-permit-to-40-hours; datePublished: 2026-09-01T00:00:00Z; dateModified: 2026-09-01T00:00:00Z; reviewedBy: https://www.jobbatical.com/authors/amaia-zamora#main-author; publisher: https://www.jobbatical.com/#organization; isPartOf: https://www.jobbatical.com/#website; mainEntity: https://www.jobbatical.com/immigration/spain-student-permit-to-40-hours#article; breadcrumb: https://www.jobbatical.com/immigration/spain-student-permit-to-40-hours#breadcrumb |
| Person | https://www.jobbatical.com/authors/amaia-zamora#main-author | server | 2:shadow-root (nested) | name: Amaia Zamora; url: https://www.jobbatical.com/authors/amaia-zamora |
| Article | https://www.jobbatical.com/immigration/spain-student-permit-to-40-hours#article | server | 2:shadow-root | headline: Moving a 30-Hour Employee in Spain to a Full-Time Work Permit; url: https://www.jobbatical.com/immigration/spain-student-permit-to-40-hours; datePublished: 2026-09-01T00:00:00Z; dateModified: 2026-09-01T00:00:00Z; author: https://www.jobbatical.com/authors/pili-rodriguez-ruiz#main-author; publisher: https://www.jobbatical.com/#organization; isPartOf: https://www.jobbatical.com/immigration/spain-student-permit-to-40-hours#webpage; about: Spain |
| Person | https://www.jobbatical.com/authors/pili-rodriguez-ruiz#main-author | server | 2:shadow-root (nested) | name: Pili Rodríguez Ruiz; url: https://www.jobbatical.com/authors/pili-rodriguez-ruiz |
| BreadcrumbList | https://www.jobbatical.com/immigration/spain-student-permit-to-40-hours#breadcrumb | server | 2:shadow-root | items: 4 |

## JSON-LD blocks

| View | # | Location | Added by | Types | Parse |
|---|---|---|---|---|---|
| raw HTML | 0 | head | server | Organization, WebSite | ok |
| raw HTML | 1 | shadow-template | server | WebPage, Article, BreadcrumbList | ok |
| raw HTML | 2 | body | server | FAQPage | ok |
| after JS | 0 | head | server | Organization, WebSite | ok |
| after JS | 1 | body | server | FAQPage | ok |
| after JS | 2 | shadow-root | server | WebPage, Article, BreadcrumbList | ok |
