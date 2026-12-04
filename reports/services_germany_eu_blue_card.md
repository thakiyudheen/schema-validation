# Schema view: https://www.jobbatical.com/services/germany-eu-blue-card

Page type: **Service page** | Status: **WARN** | 0 errors, 2 warnings | 2026-12-04T07:43:40.749Z

## Who sees what

| Reader | Reads | Sees |
|---|---|---|
| Bing, LLM crawlers (ChatGPT, Perplexity, Claude) | raw HTML, no JavaScript | BreadcrumbList, FAQPage, Organization, Person, Service, WebPage, WebSite |
| Google | rendered DOM after JavaScript | BreadcrumbList, FAQPage, ItemList, Organization, Person, Product, Review, Service, WebPage, WebSite |
| Rich Results Test | rendered DOM, reports Google rich result features only | Breadcrumbs (1), FAQ (2), Product snippets / Review snippets (1), Organization (1) |
| validator.schema.org | every item and type, no rich result rules | 20 items |

Not shown by Rich Results Test (valid schema, no Google feature): ItemList, Person, Review, Service, WebPage, WebSite

- FAQ: Validated, but Google shows FAQ results only for well-known government and health sites

## Expected nodes

| Type | @id | Must be in | Raw HTML | After JS | Status |
|---|---|---|---|---|---|
| Organization | https://www.jobbatical.com/#organization | raw HTML | yes | yes | ok |
| WebSite | https://www.jobbatical.com/#website | raw HTML | yes | yes | ok |
| WebPage | https://www.jobbatical.com/services/germany-eu-blue-card#webpage | raw HTML | yes | yes | ok |
| Service | https://www.jobbatical.com/services/germany-eu-blue-card#service | raw HTML | yes | yes | ok |
| BreadcrumbList | https://www.jobbatical.com/services/germany-eu-blue-card#breadcrumb | raw HTML | yes | yes | ok |
| FAQPage (optional) | https://www.jobbatical.com/services/germany-eu-blue-card#faq | after JS ok | yes | yes | ok |
| Product (optional) | https://www.jobbatical.com/services/germany-eu-blue-card#product | after JS ok | **no** | yes | ok |
| ItemList (optional) | https://www.jobbatical.com/services/germany-eu-blue-card#experts | after JS ok | **no** | yes | ok |

## Issues

- **warn** `id-conflict` https://www.jobbatical.com/services/germany-eu-blue-card#faq is defined more than once with different values for: mainEntity
- **warn** `id-conflict` https://www.jobbatical.com/authors/carolin-urich#main-author is defined more than once with different values for: worksFor
- **info** `js-only-nodes` Added by JavaScript (Google only, not Bing/LLMs): ItemList /services/germany-eu-blue-card#experts; Person /authors/georgiy-serdiukov#main-author; Person /authors/margalida#main-author; Person /authors/kritika-mirchandani#main-author; Person /authors/vrinda-sachdev#main-author; Product /services/germany-eu-blue-card#product; Review /reviews#review-anas-zeyad; Review /reviews#review-oleksiy-h; Review /reviews#review-mahsan-ghasemi; Review /reviews#review-imported-item-175; Review /reviews#review-imported-item-141; Review /reviews#review-imported-item-126
- **info** `shadow-template` 1 block(s) sit inside <template shadowrootmode> (code component output). Google and validator.schema.org read them; confirm Bing in Webmaster Tools URL Inspection

## Nodes (merged by @id)

| Type | @id | Added by | Blocks | Key values |
|---|---|---|---|---|
| Organization | https://www.jobbatical.com/#organization | server | 0:head | name: Jobbatical; url: https://www.jobbatical.com/; areaServed: ["Australia","Austria","Belgium","Brazil","Bulgaria","Canada","Croatia","Czech Republic... |
| Person | https://www.jobbatical.com/authors/karoli-hindriks#main-author | server | 0:head (nested) | name: Karoli Hindriks; url: https://www.jobbatical.com/authors/karoli-hindriks |
| WebSite | https://www.jobbatical.com/#website | server | 0:head, 5:shadow-root (nested) | name: Jobbatical; url: https://www.jobbatical.com/; publisher: https://www.jobbatical.com/#organization |
| FAQPage | https://www.jobbatical.com/services/germany-eu-blue-card#faq | server + javascript | 1:head, 4:body | name: FAQ for Germany EU Blue Card: Hire Skilled Professionals; url: https://www.jobbatical.com/services/germany-eu-blue-card; isPartOf: https://www.jobbatical.com/services/germany-eu-blue-card#webpage; mainEntity: ["What is the minimum salary for the Germany EU Blue Card (Blaue Karte EU Mindestgehalt...; questions: 6 |
| ItemList | https://www.jobbatical.com/services/germany-eu-blue-card#experts | javascript | 2:head | name: Top Experts; items: 5 |
| Person | https://www.jobbatical.com/authors/georgiy-serdiukov#main-author | javascript | 2:head (nested) | name: Georgiy Serdiukov; url: https://www.jobbatical.com/authors/georgiy-serdiukov |
| Person | https://www.jobbatical.com/authors/margalida#main-author | javascript | 2:head (nested) | name: Margalida; url: https://www.jobbatical.com/authors/margalida |
| Person | https://www.jobbatical.com/authors/carolin-urich#main-author | server + javascript | 2:head (nested), 5:shadow-root (nested) | name: Carolin Urich; url: https://www.jobbatical.com/authors/carolin-urich |
| Person | https://www.jobbatical.com/authors/kritika-mirchandani#main-author | javascript | 2:head (nested) | name: Kritika Mirchandani; url: https://www.jobbatical.com/authors/kritika-mirchandani |
| Person | https://www.jobbatical.com/authors/vrinda-sachdev#main-author | javascript | 2:head (nested) | name: Vrinda Sachdev; url: https://www.jobbatical.com/authors/vrinda-sachdev |
| Product | https://www.jobbatical.com/services/germany-eu-blue-card#product | javascript | 3:head | name: Germany EU Blue Card: Hire Skilled Professionals; url: https://www.jobbatical.com/services/germany-eu-blue-card |
| Review | https://www.jobbatical.com/reviews#review-anas-zeyad | javascript | 3:head (nested) | datePublished: 2026-08-06; author: Anas Zeyad; publisher: Google |
| Review | https://www.jobbatical.com/reviews#review-oleksiy-h | javascript | 3:head (nested) | datePublished: 2026-05-19; author: Oleksiy H; publisher: Google |
| Review | https://www.jobbatical.com/reviews#review-mahsan-ghasemi | javascript | 3:head (nested) | datePublished: 2026-05-21; author: Mahsan Ghasemi; publisher: Google |
| Review | https://www.jobbatical.com/reviews#review-imported-item-175 | javascript | 3:head (nested) | datePublished: 2023-10-12; author: Case for South Africa national to Germany |
| Review | https://www.jobbatical.com/reviews#review-imported-item-141 | javascript | 3:head (nested) | datePublished: 2024-04-09; author: Case for Lebanon national to Germany |
| Review | https://www.jobbatical.com/reviews#review-imported-item-126 | javascript | 3:head (nested) | datePublished: 2024-05-13; author: Immigration case for Morocco national to Germany |
| WebPage | https://www.jobbatical.com/services/germany-eu-blue-card#webpage | server | 5:shadow-root | name: Apply for EU Blue Card Germany Services - Best Services; headline: Germany EU Blue Card: Hire Skilled Professionals; url: https://www.jobbatical.com/services/germany-eu-blue-card; datePublished: 2025-04-24T00:00:00Z; dateModified: 2026-12-01T00:00:00Z; reviewedBy: https://www.jobbatical.com/authors/carolin-urich#main-author; publisher: https://www.jobbatical.com/#organization; isPartOf: https://www.jobbatical.com/#website; mainEntity: https://www.jobbatical.com/services/germany-eu-blue-card#service; about: https://www.jobbatical.com/services/germany-eu-blue-card#service; breadcrumb: https://www.jobbatical.com/services/germany-eu-blue-card#breadcrumb |
| Service | https://www.jobbatical.com/services/germany-eu-blue-card#service | server | 5:shadow-root | name: Germany EU Blue Card: Hire Skilled Professionals; url: https://www.jobbatical.com/services/germany-eu-blue-card; provider: https://www.jobbatical.com/#organization; areaServed: Germany; isRelatedTo: ["Germany Work Visas","Germany Family Reunification Visa","Germany Residence Permit Ren... |
| BreadcrumbList | https://www.jobbatical.com/services/germany-eu-blue-card#breadcrumb | server | 5:shadow-root | name: Site breadcrumbs; items: 4 |

## JSON-LD blocks

| View | # | Location | Added by | Types | Parse |
|---|---|---|---|---|---|
| raw HTML | 0 | head | server | Organization, WebSite | ok |
| raw HTML | 1 | shadow-template | server | WebPage, Service, BreadcrumbList | ok |
| raw HTML | 2 | body | server | FAQPage | ok |
| after JS | 0 | head | server | Organization, WebSite | ok |
| after JS | 1 | head | javascript | FAQPage | ok |
| after JS | 2 | head | javascript | ItemList | ok |
| after JS | 3 | head | javascript | Product | ok |
| after JS | 4 | body | server | FAQPage | ok |
| after JS | 5 | shadow-root | server | WebPage, Service, BreadcrumbList | ok |
