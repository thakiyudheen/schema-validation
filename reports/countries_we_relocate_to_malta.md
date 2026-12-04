# Schema view: https://www.jobbatical.com/countries-we-relocate-to/malta

Page type: **Country page** | Status: **PASS** | 0 errors, 0 warnings | 2026-12-04T07:43:35.577Z

## Who sees what

| Reader | Reads | Sees |
|---|---|---|
| Bing, LLM crawlers (ChatGPT, Perplexity, Claude) | raw HTML, no JavaScript | BreadcrumbList, Country, FAQPage, Organization, Person, Service, WebPage, WebSite |
| Google | rendered DOM after JavaScript | BreadcrumbList, Country, FAQPage, Organization, Person, Service, WebPage, WebSite |
| Rich Results Test | rendered DOM, reports Google rich result features only | Breadcrumbs (1), FAQ (1), Organization (1) |
| validator.schema.org | every item and type, no rich result rules | 9 items |

Not shown by Rich Results Test (valid schema, no Google feature): Country, Person, Service, WebPage, WebSite

- FAQ: Validated, but Google shows FAQ results only for well-known government and health sites

## Expected nodes

| Type | @id | Must be in | Raw HTML | After JS | Status |
|---|---|---|---|---|---|
| Organization | https://www.jobbatical.com/#organization | raw HTML | yes | yes | ok |
| WebSite | https://www.jobbatical.com/#website | raw HTML | yes | yes | ok |
| WebPage | https://www.jobbatical.com/countries-we-relocate-to/malta#webpage | raw HTML | yes | yes | ok |
| Country | https://www.jobbatical.com/countries-we-relocate-to/malta#country | raw HTML | yes | yes | ok |
| Service | https://www.jobbatical.com/countries-we-relocate-to/malta#service | raw HTML | yes | yes | ok |
| BreadcrumbList | https://www.jobbatical.com/countries-we-relocate-to/malta#breadcrumb | raw HTML | yes | yes | ok |
| FAQPage (optional) | https://www.jobbatical.com/countries-we-relocate-to/malta#faq | after JS ok | yes | yes | ok |
| Product (optional) | https://www.jobbatical.com/countries-we-relocate-to/malta#product | after JS ok | **no** | **no** | absent-optional |
| ItemList (optional) | https://www.jobbatical.com/countries-we-relocate-to/malta#experts | after JS ok | **no** | **no** | absent-optional |

## Issues

- **info** `shadow-template` 1 block(s) sit inside <template shadowrootmode> (code component output). Google and validator.schema.org read them; confirm Bing in Webmaster Tools URL Inspection

## Nodes (merged by @id)

| Type | @id | Added by | Blocks | Key values |
|---|---|---|---|---|
| Organization | https://www.jobbatical.com/#organization | server | 0:head | name: Jobbatical; url: https://www.jobbatical.com/; areaServed: ["Australia","Austria","Belgium","Brazil","Bulgaria","Canada","Croatia","Czech Republic... |
| Person | https://www.jobbatical.com/authors/karoli-hindriks#main-author | server | 0:head (nested) | name: Karoli Hindriks; url: https://www.jobbatical.com/authors/karoli-hindriks |
| WebSite | https://www.jobbatical.com/#website | server | 0:head, 3:shadow-root (nested) | name: Jobbatical; url: https://www.jobbatical.com/; publisher: https://www.jobbatical.com/#organization |
| Person | https://www.jobbatical.com/authors/elouise#main-author | server + javascript | 1:head, 3:shadow-root (nested) | name: Elouise; url: https://www.jobbatical.com/authors/elouise |
| FAQPage | https://www.jobbatical.com/countries-we-relocate-to/malta#faq | server | 2:body | url: https://www.jobbatical.com/countries-we-relocate-to/malta; isPartOf: https://www.jobbatical.com/countries-we-relocate-to/malta#webpage; mainEntity: ["What is Malta's Key Employee Initiative?","Can an employee in Malta start working bef...; questions: 3 |
| WebPage | https://www.jobbatical.com/countries-we-relocate-to/malta#webpage | server | 3:shadow-root | name: Immigration to Malta \| Business Immigration & Visa Services; url: https://www.jobbatical.com/countries-we-relocate-to/malta; datePublished: 2025-04-14T00:00:00Z; dateModified: 2026-11-20T00:00:00Z; reviewedBy: https://www.jobbatical.com/authors/elouise#main-author; publisher: https://www.jobbatical.com/#organization; isPartOf: https://www.jobbatical.com/#website; mainEntity: https://www.jobbatical.com/countries-we-relocate-to/malta#service; about: https://www.jobbatical.com/countries-we-relocate-to/malta#country; breadcrumb: https://www.jobbatical.com/countries-we-relocate-to/malta#breadcrumb |
| Country | https://www.jobbatical.com/countries-we-relocate-to/malta#country | server | 3:shadow-root | name: Malta |
| Service | https://www.jobbatical.com/countries-we-relocate-to/malta#service | server | 3:shadow-root | name: Malta work visas and business immigration services; url: https://www.jobbatical.com/countries-we-relocate-to/malta; provider: https://www.jobbatical.com/#organization; areaServed: https://www.jobbatical.com/countries-we-relocate-to/malta#country |
| BreadcrumbList | https://www.jobbatical.com/countries-we-relocate-to/malta#breadcrumb | server | 3:shadow-root | items: 3 |

## JSON-LD blocks

| View | # | Location | Added by | Types | Parse |
|---|---|---|---|---|---|
| raw HTML | 0 | head | server | Organization, WebSite | ok |
| raw HTML | 1 | shadow-template | server | WebPage, Country, Service, BreadcrumbList | ok |
| raw HTML | 2 | body | server | FAQPage | ok |
| after JS | 0 | head | server | Organization, WebSite | ok |
| after JS | 1 | head | javascript | Person | ok |
| after JS | 2 | body | server | FAQPage | ok |
| after JS | 3 | shadow-root | server | WebPage, Country, Service, BreadcrumbList | ok |
