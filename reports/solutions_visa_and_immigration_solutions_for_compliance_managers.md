# Schema view: https://www.jobbatical.com/solutions/visa-and-immigration-solutions-for-compliance-managers

Page type: **Solution page** | Status: **FAIL** | 3 errors, 0 warnings | 2026-12-04T07:43:50.224Z

## Who sees what

| Reader | Reads | Sees |
|---|---|---|
| Bing, LLM crawlers (ChatGPT, Perplexity, Claude) | raw HTML, no JavaScript | Organization, Person, WebSite |
| Google | rendered DOM after JavaScript | Organization, Person, WebSite |
| Rich Results Test | rendered DOM, reports Google rich result features only | Organization (1) |
| validator.schema.org | every item and type, no rich result rules | 3 items |

Not shown by Rich Results Test (valid schema, no Google feature): Person, WebSite


## Expected nodes

| Type | @id | Must be in | Raw HTML | After JS | Status |
|---|---|---|---|---|---|
| Organization | https://www.jobbatical.com/#organization | raw HTML | yes | yes | ok |
| WebSite | https://www.jobbatical.com/#website | raw HTML | yes | yes | ok |
| WebPage | https://www.jobbatical.com/solutions/visa-and-immigration-solutions-for-compliance-managers#webpage | raw HTML | **no** | **no** | missing |
| Service | https://www.jobbatical.com/solutions/visa-and-immigration-solutions-for-compliance-managers#service | raw HTML | **no** | **no** | missing |
| BreadcrumbList | https://www.jobbatical.com/solutions/visa-and-immigration-solutions-for-compliance-managers#breadcrumb | raw HTML | **no** | **no** | missing |
| FAQPage (optional) | https://www.jobbatical.com/solutions/visa-and-immigration-solutions-for-compliance-managers#faq | raw HTML | **no** | **no** | absent-optional |

## Issues

- **error** `expected-missing` WebPage /solutions/visa-and-immigration-solutions-for-compliance-managers#webpage is missing
- **error** `expected-missing` Service /solutions/visa-and-immigration-solutions-for-compliance-managers#service is missing
- **error** `expected-missing` BreadcrumbList /solutions/visa-and-immigration-solutions-for-compliance-managers#breadcrumb is missing

## Nodes (merged by @id)

| Type | @id | Added by | Blocks | Key values |
|---|---|---|---|---|
| Organization | https://www.jobbatical.com/#organization | server | 0:head | name: Jobbatical; url: https://www.jobbatical.com/; areaServed: ["Australia","Austria","Belgium","Brazil","Bulgaria","Canada","Croatia","Czech Republic... |
| Person | https://www.jobbatical.com/authors/karoli-hindriks#main-author | server | 0:head (nested) | name: Karoli Hindriks; url: https://www.jobbatical.com/authors/karoli-hindriks |
| WebSite | https://www.jobbatical.com/#website | server | 0:head | name: Jobbatical; url: https://www.jobbatical.com/; publisher: https://www.jobbatical.com/#organization |

## JSON-LD blocks

| View | # | Location | Added by | Types | Parse |
|---|---|---|---|---|---|
| raw HTML | 0 | head | server | Organization, WebSite | ok |
| after JS | 0 | head | server | Organization, WebSite | ok |
