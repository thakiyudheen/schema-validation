# Schema view: https://www.jobbatical.com/cities/madrid-spain

Page type: **City page** | Status: **PASS** | 0 errors, 0 warnings | 2026-12-04T07:43:29.826Z

## Who sees what

| Reader | Reads | Sees |
|---|---|---|
| Bing, LLM crawlers (ChatGPT, Perplexity, Claude) | raw HTML, no JavaScript | BreadcrumbList, City, FAQPage, Organization, Person, Service, WebPage, WebSite |
| Google | rendered DOM after JavaScript | BreadcrumbList, City, FAQPage, HowTo, Organization, Person, Service, WebPage, WebSite |
| Rich Results Test | rendered DOM, reports Google rich result features only | Breadcrumbs (1), FAQ (2), Organization (1) |
| validator.schema.org | every item and type, no rich result rules | 10 items |

Not shown by Rich Results Test (valid schema, no Google feature): City, HowTo, Person, Service, WebPage, WebSite

- FAQ: Validated, but Google shows FAQ results only for well-known government and health sites
- HowTo rich results were retired by Google in 2023: Rich Results Test ignores it, validator.schema.org still shows it

## Expected nodes

| Type | @id | Must be in | Raw HTML | After JS | Status |
|---|---|---|---|---|---|
| Organization | https://www.jobbatical.com/#organization | raw HTML | yes | yes | ok |
| WebSite | https://www.jobbatical.com/#website | raw HTML | yes | yes | ok |
| WebPage | https://www.jobbatical.com/cities/madrid-spain#webpage | raw HTML | yes | yes | ok |
| City | https://www.jobbatical.com/cities/madrid-spain#city | raw HTML | yes | yes | ok |
| Service | https://www.jobbatical.com/cities/madrid-spain#service | raw HTML | yes | yes | ok |
| BreadcrumbList | https://www.jobbatical.com/cities/madrid-spain#breadcrumb | raw HTML | yes | yes | ok |
| HowTo (optional) | https://www.jobbatical.com/cities/madrid-spain#howto | after JS ok | **no** | yes | ok |
| FAQPage (optional) | https://www.jobbatical.com/cities/madrid-spain#faq | raw HTML | yes | yes | ok |

## Issues

- **info** `external-refs` References to nodes defined on other pages: https://www.jobbatical.com/countries-we-relocate-to/spain#country, https://www.jobbatical.com/countries-we-relocate-to/spain#service
- **info** `js-only-nodes` Added by JavaScript (Google only, not Bing/LLMs): HowTo /cities/madrid-spain#howto
- **info** `shadow-template` 1 block(s) sit inside <template shadowrootmode> (code component output). Google and validator.schema.org read them; confirm Bing in Webmaster Tools URL Inspection

## Nodes (merged by @id)

| Type | @id | Added by | Blocks | Key values |
|---|---|---|---|---|
| Organization | https://www.jobbatical.com/#organization | server | 0:head | name: Jobbatical; url: https://www.jobbatical.com/; areaServed: ["Australia","Austria","Belgium","Brazil","Bulgaria","Canada","Croatia","Czech Republic... |
| Person | https://www.jobbatical.com/authors/karoli-hindriks#main-author | server | 0:head (nested) | name: Karoli Hindriks; url: https://www.jobbatical.com/authors/karoli-hindriks |
| WebSite | https://www.jobbatical.com/#website | server | 0:head | name: Jobbatical; url: https://www.jobbatical.com/; publisher: https://www.jobbatical.com/#organization |
| HowTo | https://www.jobbatical.com/cities/madrid-spain#howto | javascript | 1:head | name: How the Madrid immigration process works and where it slows down; isPartOf: https://www.jobbatical.com/cities/madrid-spain#webpage; about: https://www.jobbatical.com/cities/madrid-spain#city |
| FAQPage | https://www.jobbatical.com/cities/madrid-spain#faq | server + javascript | 1:head, 2:body | url: https://www.jobbatical.com/cities/madrid-spain; isPartOf: https://www.jobbatical.com/cities/madrid-spain#webpage; mainEntity: ["Do I need an immigration lawyer to relocate an employee to Madrid?","How long does it...; questions: 8 |
| WebPage | https://www.jobbatical.com/cities/madrid-spain#webpage | server + javascript | 1:head, 3:shadow-root | name: Corporate Immigration in Madrid: Work Visas & TIE \| Jobbatical; headline: Relocating employees to Madrid: local steps for HR teams; url: https://www.jobbatical.com/cities/madrid-spain; datePublished: 2026-09-28T00:00:00Z; dateModified: 2026-12-03T00:00:00Z; author: https://www.jobbatical.com/authors/pili-rodriguez-ruiz#main-author; reviewedBy: https://www.jobbatical.com/authors/pili-rodriguez-ruiz#main-author; publisher: https://www.jobbatical.com/#organization; isPartOf: https://www.jobbatical.com/#website; mainEntity: https://www.jobbatical.com/cities/madrid-spain#service; about: https://www.jobbatical.com/cities/madrid-spain#city; breadcrumb: https://www.jobbatical.com/cities/madrid-spain#breadcrumb |
| Person | https://www.jobbatical.com/authors/pili-rodriguez-ruiz#main-author | server | 3:shadow-root (nested) | name: Pili Rodríguez Ruiz; url: https://www.jobbatical.com/authors/pili-rodriguez-ruiz |
| City | https://www.jobbatical.com/cities/madrid-spain#city | server | 3:shadow-root | name: Madrid; containedInPlace: https://www.jobbatical.com/countries-we-relocate-to/spain#country |
| Service | https://www.jobbatical.com/cities/madrid-spain#service | server | 3:shadow-root | name: Employee relocation to Madrid; url: https://www.jobbatical.com/cities/madrid-spain; provider: https://www.jobbatical.com/#organization; areaServed: https://www.jobbatical.com/cities/madrid-spain#city; isRelatedTo: https://www.jobbatical.com/countries-we-relocate-to/spain#service |
| BreadcrumbList | https://www.jobbatical.com/cities/madrid-spain#breadcrumb | server | 3:shadow-root | items: 4 |

## JSON-LD blocks

| View | # | Location | Added by | Types | Parse |
|---|---|---|---|---|---|
| raw HTML | 0 | head | server | Organization, WebSite | ok |
| raw HTML | 1 | shadow-template | server | WebPage, City, Service, BreadcrumbList | ok |
| raw HTML | 2 | body | server | FAQPage | ok |
| after JS | 0 | head | server | Organization, WebSite | ok |
| after JS | 1 | head | javascript | HowTo, FAQPage, WebPage | ok |
| after JS | 2 | body | server | FAQPage | ok |
| after JS | 3 | shadow-root | server | WebPage, City, Service, BreadcrumbList | ok |
