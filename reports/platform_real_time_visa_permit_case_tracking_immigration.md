# Schema view: https://www.jobbatical.com/platform/real-time-visa-permit-case-tracking-immigration

Page type: **Platform module page** | Status: **WARN** | 0 errors, 1 warnings | 2026-12-04T07:43:42.629Z

## Who sees what

| Reader | Reads | Sees |
|---|---|---|
| Bing, LLM crawlers (ChatGPT, Perplexity, Claude) | raw HTML, no JavaScript | BreadcrumbList, Organization, Person, Service, WebPage, WebSite |
| Google | rendered DOM after JavaScript | BreadcrumbList, FAQPage, Organization, Person, Product, Review, Service, WebPage, WebSite |
| Rich Results Test | rendered DOM, reports Google rich result features only | Breadcrumbs (1), FAQ (1), Product snippets / Review snippets (1), Organization (1) |
| validator.schema.org | every item and type, no rich result rules | 10 items |

Not shown by Rich Results Test (valid schema, no Google feature): Person, Review, Service, WebPage, WebSite

- FAQ: Validated, but Google shows FAQ results only for well-known government and health sites

## Expected nodes

| Type | @id | Must be in | Raw HTML | After JS | Status |
|---|---|---|---|---|---|
| Organization | https://www.jobbatical.com/#organization | raw HTML | yes | yes | ok |
| WebSite | https://www.jobbatical.com/#website | raw HTML | yes | yes | ok |
| WebPage | https://www.jobbatical.com/platform/real-time-visa-permit-case-tracking-immigration#webpage | raw HTML | yes | yes | ok |
| Service | https://www.jobbatical.com/platform/real-time-visa-permit-case-tracking-immigration#service | raw HTML | yes | yes | ok |
| BreadcrumbList | https://www.jobbatical.com/platform/real-time-visa-permit-case-tracking-immigration#breadcrumb | raw HTML | yes | yes | ok |
| FAQPage (optional) | https://www.jobbatical.com/platform/real-time-visa-permit-case-tracking-immigration#faq | after JS ok | **no** | yes | ok |
| Product (optional) | https://www.jobbatical.com/platform/real-time-visa-permit-case-tracking-immigration#product | after JS ok | **no** | yes | ok |

## Issues

- **warn** `id-conflict` https://www.jobbatical.com/platform/real-time-visa-permit-case-tracking-immigration#webpage is defined more than once with different values for: relatedLink
- **info** `external-refs` References to nodes defined on other pages: https://www.jobbatical.com/platform#software
- **info** `js-only-nodes` Added by JavaScript (Google only, not Bing/LLMs): FAQPage /platform/real-time-visa-permit-case-tracking-immigration#faq; Product /platform/real-time-visa-permit-case-tracking-immigration#product; Review /reviews#review-maria-aboitiz-platform
- **info** `shadow-template` 1 block(s) sit inside <template shadowrootmode> (code component output). Google and validator.schema.org read them; confirm Bing in Webmaster Tools URL Inspection

## Nodes (merged by @id)

| Type | @id | Added by | Blocks | Key values |
|---|---|---|---|---|
| Organization | https://www.jobbatical.com/#organization | server | 0:head | name: Jobbatical; url: https://www.jobbatical.com/; areaServed: ["Australia","Austria","Belgium","Brazil","Bulgaria","Canada","Croatia","Czech Republic... |
| Person | https://www.jobbatical.com/authors/karoli-hindriks#main-author | server | 0:head (nested) | name: Karoli Hindriks; url: https://www.jobbatical.com/authors/karoli-hindriks |
| WebSite | https://www.jobbatical.com/#website | server | 0:head | name: Jobbatical; url: https://www.jobbatical.com/; publisher: https://www.jobbatical.com/#organization |
| Service | https://www.jobbatical.com/platform/real-time-visa-permit-case-tracking-immigration#service | server + javascript | 1:head, 2:shadow-root | name: Real-Time Visa & Permit Case Tracking; url: https://www.jobbatical.com/platform/real-time-visa-permit-case-tracking-immigration; provider: https://www.jobbatical.com/#organization; isRelatedTo: https://www.jobbatical.com/platform#software |
| WebPage | https://www.jobbatical.com/platform/real-time-visa-permit-case-tracking-immigration#webpage | server + javascript | 1:head, 2:shadow-root | name: Immigration Visa Case Tracking Software \| Jobbatical; headline: Real-Time Visa & Permit Case Tracking; url: https://www.jobbatical.com/platform/real-time-visa-permit-case-tracking-immigration; datePublished: 2026-02-03T00:00:00Z; dateModified: 2026-11-18T00:00:00Z; author: https://www.jobbatical.com/authors/aayush#main-author; reviewedBy: https://www.jobbatical.com/authors/aayush#main-author; publisher: https://www.jobbatical.com/#organization; isPartOf: https://www.jobbatical.com/#website; mainEntity: https://www.jobbatical.com/platform/real-time-visa-permit-case-tracking-immigration#ser...; about: https://www.jobbatical.com/platform#software; breadcrumb: https://www.jobbatical.com/platform/real-time-visa-permit-case-tracking-immigration#bre... |
| FAQPage | https://www.jobbatical.com/platform/real-time-visa-permit-case-tracking-immigration#faq | javascript | 1:head | name: FAQ for Real-Time Visa & Permit Case Tracking; url: https://www.jobbatical.com/platform/real-time-visa-permit-case-tracking-immigration; isPartOf: https://www.jobbatical.com/platform/real-time-visa-permit-case-tracking-immigration#web...; mainEntity: ["How does Jobbatical help HR teams track visa filings and appointments?","Why are real...; questions: 3 |
| Product | https://www.jobbatical.com/platform/real-time-visa-permit-case-tracking-immigration#product | javascript | 1:head | name: Real-Time Visa & Permit Case Tracking; url: https://www.jobbatical.com/platform/real-time-visa-permit-case-tracking-immigration |
| Review | https://www.jobbatical.com/reviews#review-maria-aboitiz-platform | javascript | 1:head (nested) | datePublished: 2026-05-01; author: Relocation case for Spain national to Spain |
| Person | https://www.jobbatical.com/authors/aayush#main-author | server | 2:shadow-root (nested) | name: Aayush Agarwal; url: https://www.jobbatical.com/authors/aayush |
| BreadcrumbList | https://www.jobbatical.com/platform/real-time-visa-permit-case-tracking-immigration#breadcrumb | server | 2:shadow-root | items: 3 |

## JSON-LD blocks

| View | # | Location | Added by | Types | Parse |
|---|---|---|---|---|---|
| raw HTML | 0 | head | server | Organization, WebSite | ok |
| raw HTML | 1 | shadow-template | server | WebPage, Service, BreadcrumbList | ok |
| after JS | 0 | head | server | Organization, WebSite | ok |
| after JS | 1 | head | javascript | Service, WebPage, FAQPage, Product | ok |
| after JS | 2 | shadow-root | server | WebPage, Service, BreadcrumbList | ok |
