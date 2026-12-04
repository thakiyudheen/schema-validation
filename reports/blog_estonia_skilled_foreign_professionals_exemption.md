# Schema view: https://www.jobbatical.com/blog/estonia-skilled-foreign-professionals-exemption

Page type: **Blog post** | Status: **PASS** | 0 errors, 0 warnings | 2026-12-04T07:43:30.077Z

## Who sees what

| Reader | Reads | Sees |
|---|---|---|
| Bing, LLM crawlers (ChatGPT, Perplexity, Claude) | raw HTML, no JavaScript | BlogPosting, BreadcrumbList, FAQPage, Organization, Person, VideoObject, WebPage, WebSite |
| Google | rendered DOM after JavaScript | BlogPosting, BreadcrumbList, FAQPage, Organization, Person, VideoObject, WebPage, WebSite |
| Rich Results Test | rendered DOM, reports Google rich result features only | Article (1), Breadcrumbs (1), FAQ (1), Videos (1), Organization (1) |
| validator.schema.org | every item and type, no rich result rules | 9 items |

Not shown by Rich Results Test (valid schema, no Google feature): Person, WebPage, WebSite

- FAQ: Validated, but Google shows FAQ results only for well-known government and health sites

## Expected nodes

| Type | @id | Must be in | Raw HTML | After JS | Status |
|---|---|---|---|---|---|
| Organization | https://www.jobbatical.com/#organization | raw HTML | yes | yes | ok |
| WebSite | https://www.jobbatical.com/#website | raw HTML | yes | yes | ok |
| WebPage | https://www.jobbatical.com/blog/estonia-skilled-foreign-professionals-exemption#webpage | raw HTML | yes | yes | ok |
| BlogPosting | https://www.jobbatical.com/blog/estonia-skilled-foreign-professionals-exemption#article | raw HTML | yes | yes | ok |
| BreadcrumbList | https://www.jobbatical.com/blog/estonia-skilled-foreign-professionals-exemption#breadcrumb | raw HTML | yes | yes | ok |
| VideoObject (optional) | https://www.jobbatical.com/blog/estonia-skilled-foreign-professionals-exemption#video | raw HTML | yes | yes | ok |
| FAQPage (optional) | https://www.jobbatical.com/blog/estonia-skilled-foreign-professionals-exemption#faq | raw HTML | yes | yes | ok |

## Issues

- **info** `shadow-template` 1 block(s) sit inside <template shadowrootmode> (code component output). Google and validator.schema.org read them; confirm Bing in Webmaster Tools URL Inspection

## Nodes (merged by @id)

| Type | @id | Added by | Blocks | Key values |
|---|---|---|---|---|
| Organization | https://www.jobbatical.com/#organization | server | 0:head | name: Jobbatical; url: https://www.jobbatical.com/; areaServed: ["Australia","Austria","Belgium","Brazil","Bulgaria","Canada","Croatia","Czech Republic... |
| Person | https://www.jobbatical.com/authors/karoli-hindriks#main-author | server | 0:head (nested) | name: Karoli Hindriks; url: https://www.jobbatical.com/authors/karoli-hindriks |
| WebSite | https://www.jobbatical.com/#website | server | 0:head, 2:shadow-root (nested) | name: Jobbatical; url: https://www.jobbatical.com/; publisher: https://www.jobbatical.com/#organization |
| FAQPage | https://www.jobbatical.com/blog/estonia-skilled-foreign-professionals-exemption#faq | server | 1:body | url: https://www.jobbatical.com/blog/estonia-skilled-foreign-professionals-exemption; isPartOf: https://www.jobbatical.com/blog/estonia-skilled-foreign-professionals-exemption#webpage; mainEntity: ["What does the skilled foreign professionals exemption allow?","Which sectors qualify?...; questions: 5 |
| WebPage | https://www.jobbatical.com/blog/estonia-skilled-foreign-professionals-exemption#webpage | server | 2:shadow-root | name: Estonia to Allow More Skilled Foreign Professionals in 2026; url: https://www.jobbatical.com/blog/estonia-skilled-foreign-professionals-exemption; datePublished: 2025-05-16T00:00:00Z; dateModified: 2026-01-14T00:00:00Z; publisher: https://www.jobbatical.com/#organization; isPartOf: https://www.jobbatical.com/#website; mainEntity: https://www.jobbatical.com/blog/estonia-skilled-foreign-professionals-exemption#article; breadcrumb: https://www.jobbatical.com/blog/estonia-skilled-foreign-professionals-exemption#breadcrumb |
| BlogPosting | https://www.jobbatical.com/blog/estonia-skilled-foreign-professionals-exemption#article | server | 2:shadow-root | headline: Estonia to allow more skilled foreign professionals in 2026; url: https://www.jobbatical.com/blog/estonia-skilled-foreign-professionals-exemption; datePublished: 2025-05-16T00:00:00Z; dateModified: 2026-01-14T00:00:00Z; author: https://www.jobbatical.com/authors/mari-liis-schimanski#main-author; publisher: https://www.jobbatical.com/#organization; isPartOf: https://www.jobbatical.com/blog/estonia-skilled-foreign-professionals-exemption#webpage; about: Estonia |
| Person | https://www.jobbatical.com/authors/mari-liis-schimanski#main-author | server | 2:shadow-root (nested) | name: Mari-Liis Schimanski; url: https://www.jobbatical.com/authors/mari-liis-schimanski |
| VideoObject | https://www.jobbatical.com/blog/estonia-skilled-foreign-professionals-exemption#video | server | 2:shadow-root (nested) | name: How Can Employers Hire Foreign Talent Outside Estonia's Immigration Quota?; url: https://www.youtube.com/watch?v=qRQbw41ljhg; uploadDate: 2025-05-16T00:00:00Z; publisher: https://www.jobbatical.com/#organization |
| BreadcrumbList | https://www.jobbatical.com/blog/estonia-skilled-foreign-professionals-exemption#breadcrumb | server | 2:shadow-root | items: 4 |

## JSON-LD blocks

| View | # | Location | Added by | Types | Parse |
|---|---|---|---|---|---|
| raw HTML | 0 | head | server | Organization, WebSite | ok |
| raw HTML | 1 | shadow-template | server | WebPage, BlogPosting, BreadcrumbList | ok |
| raw HTML | 2 | body | server | FAQPage | ok |
| after JS | 0 | head | server | Organization, WebSite | ok |
| after JS | 1 | body | server | FAQPage | ok |
| after JS | 2 | shadow-root | server | WebPage, BlogPosting, BreadcrumbList | ok |
