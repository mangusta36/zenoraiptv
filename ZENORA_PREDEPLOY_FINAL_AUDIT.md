# Zenora pre-deploy final audit

Audit date: 2026-11-28. This report distinguishes the local production build from the currently deployed site.

## Final inventory

| Metric | Count |
| --- | ---: |
| Blog articles | 21 |
| Eligible/indexable canonical URLs | 44 |
| Sitemap URLs | 44 |
| Explicit noindex document routes | 7 |
| Next build generation counter | 59 |
| Prerender-manifest routes | 56 |
| Dynamic route patterns | 1 (`/blog/[slug]`) |

### Why 59 is not 44

The build’s `Generating static pages (59/59)` is a framework work-item counter, not an indexability count. The 44-URL SEO inventory includes `/blog`, which is dynamically rendered rather than a static-generation job. The prerender manifest contains 56 concrete outputs. The raw difference of 15 can be reconciled as these net non-indexable/framework items:

1. `/privacy-policy` — public legal page, noindex.
2. `/terms` — public legal page, noindex.
3. `/refund-policy` — public legal page, noindex.
4. `/cookie-policy` — public legal page, noindex.
5. `/checkout` — transactional page, noindex.
6. `/order/status` — transactional status page, noindex.
7. `/order/success` — transactional confirmation page, noindex.
8. `/_not-found` — framework 404 output.
9. `/apple-icon.png` — metadata asset.
10. `/favicon.ico` — metadata asset.
11. `/icon.svg` — metadata asset.
12. `/robots.txt` — crawler-control metadata route.
13. `/sitemap.xml` — discovery metadata route.
14. Net Next.js App Router fallback-generation work item — not a public indexable URL.
15. Net Next.js route/fallback bookkeeping work item — not a public indexable URL.

This is a net reconciliation rather than 15 extra public pages: the framework counter includes internal work while the 44 eligible count includes the dynamic `/blog` archive. No sitemap URL is missing from the eligible canonical inventory.

## SEO and article verification

- Canonical origin: `https://www.zenoratv.vip` on all 44 eligible routes.
- Sitemap: 44 unique canonical URLs; exact match with eligible inventory.
- Robots: canonical sitemap reference, no accidental block of eligible routes.
- Eligible noindex conflicts: 0.
- Explicit noindex routes: 7/7 correctly noindex.
- H1: exactly one on all audited documents.
- Titles/descriptions: no duplicates across eligible routes.
- Open Graph/Twitter metadata and JSON-LD canonical origin: PASS.
- Blog server HTML and browser DOM: 21/21 PASS.
- New article branded links: 2 + 2 = 4, exact anchor `Zenora IPTV`, direct `/` destination.
- New article incoming contextual sources: 4 each.
- Broken links, redirecting internal links, orphan URLs: 0/0/0.
- Maximum crawl depth: 2.

The SEO article skill checklist was reapplied to the new articles: answer-first copy, keyword-led headings, current official sources, source-backed schedule claims, meaningful table, FAQ and `FAQPage`, `BlogPosting`, logical headings, WebP hero/support images, descriptive alt text, internal links, and restraint around rights/availability claims all pass. The articles do not claim Zenora owns broadcasting rights or guarantees channel availability.

## Duplicate and cannibalization audit

`npm run verify:duplicates` compared all 21 articles:

- Duplicate titles: 0.
- Duplicate meta descriptions: 0.
- Duplicate primary keywords: 0.
- Exact duplicate paragraphs across articles: 0.
- Near-duplicate paragraphs at ≥0.80 five-word-shingle Jaccard: 0.
- NBA/NFL article-level similarity: 0.0034.

The two sports pages have distinct intent (NBA vs NFL), schedules, broadcasters, tables, headings, FAQs, sources, and technical preparation details. Their direct cross-link is useful rather than cannibalizing.

## Images and responsive behavior

- Image-alt audit: 51 pages, 182 browser-rendered plus 182 server-rendered occurrences, 0 missing alt attributes.
- Both sports articles: one 1200×630 hero and eight 800×500 section WebPs each.
- Full responsive E2E: 320, 375, 390, 768, 1024, and 1440 px; no tested overflow or broken images.
- Requested acceptance widths 320, 390, 768, 1024, and 1440 are all covered.
- Unexpected browser console errors in the sports responsive test: 0.

## Verification commands and results

| Check | Result |
| --- | --- |
| `npm run typecheck` | PASS |
| `npm run lint` | PASS |
| `npm run validate:guides` | PASS, 21 unique articles |
| `npm run verify:duplicates` | PASS |
| `npm run build` | PASS, 59/59 generation work items |
| `npm run test:e2e` | PASS, 636/636 |
| `npm run test:a11y` | PASS, 36/36 |
| `npm run test:static` | PASS, 44-URL map |
| `npm run validate:links` | PASS, 44 indexable + 7 noindex, 1,934 unique links |
| `npm run verify:blog-keywords` | PASS, 21/21 HTML + DOM |
| `npm run verify:image-alt` | PASS, 182/182 occurrences |
| Local production smoke | PASS: root, both new articles, sitemap, robots, privacy all 200 |

The initial E2E attempt exposed two obsolete assertions for the former sports-link pattern. The implementation was not relaxed: the tests were changed to require zero sports-keyword homepage links and exactly two visible, direct branded links. The entire 636-test suite was then restarted from test 1 and passed.

## Live-production status and limitations

- Live canonical `https://www` paths tested: 200.
- Live HTTPS apex paths: one 308 to canonical `www`.
- Live HTTP `www`: one 308 to canonical HTTPS.
- Live HTTP apex: two 308 hops because HTTPS normalization precedes host normalization; documented as a platform limitation in `ZENORA_REDIRECT_REPAIR.md`.
- Google Search Console was not available. This audit does **not** claim Google indexing, coverage, inspection, or crawl-request success.
- No deployment, push, or commit was performed.

## Git/worktree summary

The worktree was already dirty and those changes were preserved. At report time, `git diff --stat` covered 35 tracked files with 1,791 insertions and 117 deletions, plus untracked reports, generated audit artifacts, sports images, scripts, and existing component files. That aggregate includes work outside this narrow repair; it is not presented as a clean commit diff.

Task-specific additions include the article-similarity auditor, internal-link graph CSV, three final reports, sports-link test assertions, and contextual-link improvements. Pricing, WhatsApp, checkout/subscription behavior, and existing design were not intentionally changed by this repair.

## Final verdicts

- Redirect chain: **PLATFORM LIMITATION**.
- Internal linking: **PASS**.
- Brand homepage links: **PASS**.
- Technical SEO: **PASS**.
- Article quality: **PASS**.
- Production build: **PASS**.
- Deployment readiness: **READY**, with the known two-hop HTTP-apex platform limitation and no Google Search Console evidence.
