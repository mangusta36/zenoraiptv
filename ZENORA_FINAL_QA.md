# Zenora Final QA

QA date: November 28, 2026

## Acceptance summary

- Final indexable route count: **44**
- Final article count: **21**
- New articles: **exactly 2**
- Intentionally noindex routes: **7**
- Production build: **PASS** (59 generated static pages)
- Rendered SEO/link audit: **PASS** (44 indexable, 7 noindex, 1,930 unique internal links)
- Article keyword/link verification: **PASS** (21/21 server HTML and browser DOM)
- Image alt audit: **PASS** (51 pages; 182 browser + 182 server image occurrences; 0 missing alts)
- Desktop E2E regression: **104 initially passed, 2 stale-count assertions corrected; rerun 5/5 PASS**
- Responsive sports-article test: **PASS** at 320, 390, 768, 1024, and 1440 px
- Accessibility: **36/36 PASS** across 320, 375, 390, 768, 1024, and 1440 px

## New article metrics

| Article | Data-level words | Rendered editorial words | Content H2 sections | FAQs | Images | Contextual article links | Official sources |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| NBA Christmas Day 2026 | 2,037 | 2,110 | 8 | 5 | 9 | 7 | 4 |
| NFL Christmas Day 2026 | 2,031 | 2,104 | 8 | 5 | 9 | 6 | 4 |

Both pages also render the schedule table, FAQ section, and sources section with logical H2 order; no H3 level is required by the present structure.

## Commands executed

| Command | Result |
| --- | --- |
| `npm run typecheck` | PASS |
| `npm run lint` | PASS |
| `npm run validate:guides` | PASS: 21 unique slugs/titles, valid WebP dimensions, sports pages within 2,000–2,500 data-level words |
| `npm run validate:links` against port 3012 | PASS |
| `npm run verify:image-alt` against port 3012 | PASS |
| `npm run test:static` | PASS: 44-route keyword map |
| `npm run verify:blog-keywords` against port 3012 | PASS: 21/21 |
| `npm run build` | PASS |
| `npx playwright test tests/e2e/sports-articles.spec.ts --project=desktop` | PASS |
| `npx playwright test tests/e2e --project=desktop` | 104 PASS; 2 obsolete 42-route assertions failed, were corrected |
| Targeted rerun of domain migration + internal crawl | PASS: 5/5 |
| `npm run test:a11y` | PASS: 36/36 |

## Schema and metadata verification

- Unique absolute title and description: PASS.
- Self-referencing canonical on preferred www HTTPS origin: PASS.
- Open Graph article type/title/description/image/URL: PASS.
- Twitter large image metadata: PASS.
- BlogPosting with headline, description, image, published/modified dates, author, publisher, main entity, and language: PASS.
- BreadcrumbList: PASS.
- FAQPage matches five visible FAQs per page: PASS.
- Structured-data JSON parses in rendered HTML and uses the canonical origin: PASS.

## Mobile and visual verification

Both new pages rendered at every required width with one H1, eight section figures, one responsive table, five FAQ disclosures, no horizontal overflow, no broken image, and no console error. The hero uses priority loading; supporting images use the framework’s below-fold image behavior and fixed dimensions to reserve layout space.

## Duplicate-content result

Slug, title, primary query, and topic-boundary checks found no competing existing article. NBA and NFL pages have distinct schedules, broadcasters, tables, FAQs, sources, diagrams, and prose. Shared template text is limited to site-wide editorial navigation and safety patterns.

## Remaining blockers and manual actions

1. **Google Search Console:** no access/export was available. Submit `https://www.zenoratv.vip/sitemap.xml`, inspect both new canonical URLs, run Live Test, then request indexing. Do the same only for repaired important pages that are intended to be indexed. Do not submit the seven noindex routes.
2. **Redirect chain:** update Vercel/domain configuration so `http://zenoratv.vip/*` redirects directly to `https://www.zenoratv.vip/*` instead of passing through HTTPS apex.
3. **Deployment:** local changes were not deployed or pushed. Production will continue to show 42 sitemap URLs until an authorized deployment.
4. **Schedules:** recheck official NBA, NFL, ESPN, Netflix, and FOX listings close to December 25 and update `dateModified` only if content actually changes.
5. **Field CWV:** no new real-user data was available. Review Search Console Core Web Vitals/CrUX after deployment; do not treat local responsive tests as field LCP, INP, or CLS.
