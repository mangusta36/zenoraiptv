# Zenora IPTV SEO Implementation

Implementation date: November 28, 2026

## Completed changes

- Added exactly two articles under the existing static blog route.
- Added a `sports` editorial category and topic journey.
- Added both URLs to the derived sitemap through the shared guide collection.
- Exposed both pages in crawlable HTML through the blog archive, featured article, category filter, related articles, topic journeys, and footer.
- Added self-referencing canonicals, article Open Graph/Twitter metadata, BlogPosting, BreadcrumbList, FAQPage, and `inLanguage: en-US`.
- Added 18 original WebP files: two 1200×630 hero images and eight 800×500 section visuals per article.
- Added official research records from NBA, ESPN, NFL, and Netflix sources.
- Expanded the keyword map and internal-link graph from 42 to 44 indexable routes.
- Replaced the unfinished footer publication sentence with a factual disclosure and added the project-mandated parafarmacia notice.
- Updated route, article, image, keyword, canonical, internal-link, accessibility, and responsive test coverage.

## New article behavior

| Page | Before | Corrected behavior |
| --- | --- | --- |
| NBA Christmas Day 2026 | No dedicated page | 2,037 data-level editorial words; five-game schedule; ABC/ESPN/ESPN App; time zones; devices; connection planning; 9 images; 5 FAQs |
| NFL Christmas Day 2026 | No dedicated page | 2,031 data-level editorial words; complete three-game schedule; Netflix/Netflix/FOX distinction; Christmas Eve separation; 9 images; 5 FAQs |

Rendered editorial counts are 2,110 and 2,104 respectively because the shared article template adds visible editorial navigation and verification copy. Navigation, footer, metadata, and JSON-LD are excluded.

## Files added

- `src/data/sports-guides.ts`
- `tests/e2e/sports-articles.spec.ts`
- `public/images/sports/*` (18 WebP assets)
- `ZENORA_SEO_AUDIT.md`
- `ZENORA_SEO_IMPLEMENTATION.md`
- `ZENORA_BLOG_RESEARCH.md`
- `ZENORA_FINAL_QA.md`

## Existing files changed for this implementation

- `src/data/guides.ts`
- `src/data/article-research.ts`
- `src/data/topic-architecture.ts`
- `src/app/blog/[slug]/page.tsx`
- `src/app/blog/page.tsx`
- `src/components/footer.tsx`
- `docs/audits/ZENORA-KEYWORD-MAP.csv`
- `playwright.config.ts`
- `scripts/check-platform.mjs`
- `scripts/validate-guides.mjs`
- `scripts/verify-blog-keywords-and-links.mjs`
- `scripts/verify-image-alt.mjs`
- `tests/e2e/article-seo.spec.ts`
- `tests/e2e/blog-keywords-and-links.spec.ts`
- `tests/e2e/domain-migration.spec.ts`
- `tests/e2e/internal-link-crawl.spec.ts`
- `tests/e2e/routes.spec.ts`
- Generated audit evidence under `docs/audits/`

Other dirty worktree files predated this task and were preserved; they are not attributed to this implementation.

## Redirect and infrastructure result

The existing Next.js host redirect correctly sends the apex host to `https://www.zenoratv.vip`. Production still has a platform-level two-hop chain only for the HTTP apex. Eliminating it requires a Vercel/domain redirect that sends `http://zenoratv.vip/*` directly to `https://www.zenoratv.vip/*`. No DNS, TLS, deployment, or hosting setting was changed.

## Content and claims safeguards

- No broadcast-rights claim was made for Zenora IPTV.
- Viewing guidance names only officially announced US platforms.
- The NFL article explicitly includes the FOX finale and does not imply that Netflix carries all three games.
- No player statistics, outcome predictions, testimonials, search volumes, keyword difficulty, or indexing results were invented.
- Schedules are labeled subject to change and point readers to official sources.
- No medications or prohibited product/catalog functionality were introduced.
