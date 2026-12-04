# Schema view: https://www.jobbatical.com/services/estonia-digital-nomad-visa

Page type: **Service page** | Status: **PASS** | 0 errors, 0 warnings | 2026-12-04T07:43:41.081Z

## Who sees what

| Reader | Reads | Sees |
|---|---|---|
| Bing, LLM crawlers (ChatGPT, Perplexity, Claude) | raw HTML, no JavaScript | BreadcrumbList, Organization, Person, Service, WebPage, WebSite |
| Google | rendered DOM after JavaScript | BreadcrumbList, FAQPage, ItemList, Organization, Person, Service, WebPage, WebSite |
| Rich Results Test | rendered DOM, reports Google rich result features only | Breadcrumbs (1), FAQ (1), Organization (1) |
| validator.schema.org | every item and type, no rich result rules | 11 items |

Not shown by Rich Results Test (valid schema, no Google feature): ItemList, Person, Service, WebPage, WebSite

- FAQ: Validated, but Google shows FAQ results only for well-known government and health sites

## Expected nodes

| Type | @id | Must be in | Raw HTML | After JS | Status |
|---|---|---|---|---|---|
| Organization | https://www.jobbatical.com/#organization | raw HTML | yes | yes | ok |
| WebSite | https://www.jobbatical.com/#website | raw HTML | yes | yes | ok |
| WebPage | https://www.jobbatical.com/services/estonia-digital-nomad-visa#webpage | raw HTML | yes | yes | ok |
| Service | https://www.jobbatical.com/services/estonia-digital-nomad-visa#service | raw HTML | yes | yes | ok |
| BreadcrumbList | https://www.jobbatical.com/services/estonia-digital-nomad-visa#breadcrumb | raw HTML | yes | yes | ok |
| FAQPage (optional) | https://www.jobbatical.com/services/estonia-digital-nomad-visa#faq | after JS ok | **no** | yes | ok |
| Product (optional) | https://www.jobbatical.com/services/estonia-digital-nomad-visa#product | after JS ok | **no** | **no** | absent-optional |
| ItemList (optional) | https://www.jobbatical.com/services/estonia-digital-nomad-visa#experts | after JS ok | **no** | yes | ok |

## Issues

- **info** `js-only-nodes` Added by JavaScript (Google only, not Bing/LLMs): FAQPage /services/estonia-digital-nomad-visa#faq; ItemList /services/estonia-digital-nomad-visa#experts; Person /authors/lisette-kampus#main-author; Person /authors/kristin-reichardt#main-author
- **info** `shadow-template` 1 block(s) sit inside <template shadowrootmode> (code component output). Google and validator.schema.org read them; confirm Bing in Webmaster Tools URL Inspection

## Nodes (merged by @id)

| Type | @id | Added by | Blocks | Key values |
|---|---|---|---|---|
| Organization | https://www.jobbatical.com/#organization | server | 0:head | name: Jobbatical; url: https://www.jobbatical.com/; areaServed: ["Australia","Austria","Belgium","Brazil","Bulgaria","Canada","Croatia","Czech Republic... |
| Person | https://www.jobbatical.com/authors/karoli-hindriks#main-author | server | 0:head (nested) | name: Karoli Hindriks; url: https://www.jobbatical.com/authors/karoli-hindriks |
| WebSite | https://www.jobbatical.com/#website | server | 0:head, 3:shadow-root (nested) | name: Jobbatical; url: https://www.jobbatical.com/; publisher: https://www.jobbatical.com/#organization |
| FAQPage | https://www.jobbatical.com/services/estonia-digital-nomad-visa#faq | javascript | 1:head | name: FAQ for Estonia Digital Nomad Visa: HR Guide; url: https://www.jobbatical.com/services/estonia-digital-nomad-visa; isPartOf: https://www.jobbatical.com/services/estonia-digital-nomad-visa#webpage; mainEntity: ["What is the Estonia Digital Nomad Visa and who can apply?","How long does Estonia Dig...; questions: 22 |
| ItemList | https://www.jobbatical.com/services/estonia-digital-nomad-visa#experts | javascript | 2:head | name: Top Experts; items: 2 |
| Person | https://www.jobbatical.com/authors/lisette-kampus#main-author | javascript | 2:head (nested) | name: Lisette Kampus; url: https://www.jobbatical.com/authors/lisette-kampus |
| Person | https://www.jobbatical.com/authors/kristin-reichardt#main-author | javascript | 2:head (nested) | name: Kristin Reichardt; url: https://www.jobbatical.com/authors/kristin-reichardt |
| WebPage | https://www.jobbatical.com/services/estonia-digital-nomad-visa#webpage | server | 3:shadow-root | name: Estonia Digital Nomad Visa Services 2026: For Businesses; headline: Estonia Digital Nomad Visa: HR Guide; url: https://www.jobbatical.com/services/estonia-digital-nomad-visa; datePublished: 2025-08-25T00:00:00Z; dateModified: 2026-10-29T00:00:00Z; reviewedBy: https://www.jobbatical.com/authors/mari-liis-schimanski#main-author; publisher: https://www.jobbatical.com/#organization; isPartOf: https://www.jobbatical.com/#website; mainEntity: https://www.jobbatical.com/services/estonia-digital-nomad-visa#service; about: https://www.jobbatical.com/services/estonia-digital-nomad-visa#service; breadcrumb: https://www.jobbatical.com/services/estonia-digital-nomad-visa#breadcrumb |
| Person | https://www.jobbatical.com/authors/mari-liis-schimanski#main-author | server | 3:shadow-root (nested) | name: Mari-Liis Schimanski; url: https://www.jobbatical.com/authors/mari-liis-schimanski |
| Service | https://www.jobbatical.com/services/estonia-digital-nomad-visa#service | server | 3:shadow-root | name: Estonia Digital Nomad Visa: HR Guide; url: https://www.jobbatical.com/services/estonia-digital-nomad-visa; provider: https://www.jobbatical.com/#organization; areaServed: Estonia; isRelatedTo: ["Estonia D-Visa (Long Stay)","Estonia Business Visa","Estonia Temporary Residence Perm... |
| BreadcrumbList | https://www.jobbatical.com/services/estonia-digital-nomad-visa#breadcrumb | server | 3:shadow-root | name: Site breadcrumbs; items: 4 |

## JSON-LD blocks

| View | # | Location | Added by | Types | Parse |
|---|---|---|---|---|---|
| raw HTML | 0 | head | server | Organization, WebSite | ok |
| raw HTML | 1 | shadow-template | server | WebPage, Service, BreadcrumbList | ok |
| after JS | 0 | head | server | Organization, WebSite | ok |
| after JS | 1 | head | javascript | FAQPage | ok |
| after JS | 2 | head | javascript | ItemList | ok |
| after JS | 3 | shadow-root | server | WebPage, Service, BreadcrumbList | ok |
