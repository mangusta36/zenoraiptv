# Zenora IPTV SEO Audit

Audit date: November 28, 2026
Preferred origin: `https://www.zenoratv.vip`
Framework: Next.js 15.5.28, React 19.3.1, TypeScript 5.9.3

## Executive result

The local production build is technically indexable on 44 canonical routes: 15 primary public pages, 8 setup pages, and 21 blog articles. Seven transactional or policy routes are intentionally `noindex` and excluded from the sitemap. Browser validation found one H1, complete metadata, canonical URLs, crawlable content, valid internal links, and canonical-origin structured data on the audited route set.

No Google Search Console property or export was available. This report therefore verifies technical indexability, not Google indexing. It does not claim that any URL is indexed, crawled, discovered, or selected as canonical by Google.

## Initial condition

- The deployed sitemap exposed 42 canonical URLs and 19 articles before this work.
- Production `robots.txt` and `sitemap.xml` both returned HTTP 200; the preliminary retrieval concern was not reproduced.
- The preferred HTTPS www homepage returned HTTP 200.
- The apex HTTPS host redirected permanently to the www host.
- The HTTP apex used a two-hop chain: `http://zenoratv.vip` → `https://zenoratv.vip` → `https://www.zenoratv.vip`.
- The blog architecture, static generation, BlogPosting/FAQ/Breadcrumb schema, canonical metadata, and existing 19 articles were already mature.
- The footer still contained the unfinished sentence “Business details and policies require final review before publication.”
- Several verification scripts hardcoded the old 19-article/42-route inventory.
- The NBA and NFL Christmas 2026 topics were absent, so the proposed pages did not compete with an existing article.

## Complete canonical URL inventory

### Primary pages (15)

`/`, `/pricing`, `/channels`, `/features`, `/devices`, `/how-it-works`, `/trial`, `/faq`, `/contact`, `/about`, `/setup`, `/troubleshooting`, `/renew`, `/support`, `/blog`

### Setup pages (8)

`/setup/android`, `/setup/apple-tv`, `/setup/firestick`, `/setup/ios`, `/setup/mac`, `/setup/mag`, `/setup/smart-tv`, `/setup/windows`

### Blog articles (21)

`/blog/what-is-iptv`, `/blog/m3u-playlists-explained`, `/blog/device-compatibility`, `/blog/fire-tv-setup-checklist`, `/blog/iptv-troubleshooting`, `/blog/improve-streaming-quality`, `/blog/iptv-security-privacy`, `/blog/choosing-an-iptv-subscription`, `/blog/what-is-an-iptv-player`, `/blog/android-tv-google-tv-iptv`, `/blog/iptv-buffering-causes`, `/blog/ethernet-vs-wifi-streaming`, `/blog/samsung-smart-tv-iptv`, `/blog/apple-tv-iptv-compatibility`, `/blog/iptv-epg-not-working`, `/blog/m3u-playlist-not-loading`, `/blog/iptv-black-screen-no-sound`, `/blog/fire-tv-vs-android-tv`, `/blog/iptv-login-authentication-errors`, `/blog/nba-christmas-day-2026-schedule-how-to-watch`, `/blog/nfl-christmas-day-2026-schedule-how-to-watch`

### Intentionally excluded routes (7)

`/privacy-policy`, `/terms`, `/refund-policy`, `/cookie-policy`, `/checkout`, `/order/status`, `/order/success`

These routes render `noindex` and are not in the sitemap. They should not be submitted for indexing in their current state.

## Findings and evidence

| Severity | Finding | Root cause | Result |
| --- | --- | --- | --- |
| High | Two requested seasonal search intents had no dedicated page | Content gap | Two original, verified sports guides added |
| Medium | HTTP apex has a two-hop redirect chain | Vercel/domain-level HTTP redirect precedes the app host redirect | External infrastructure action remains |
| Medium | Footer exposed unfinished editorial copy | Publication placeholder remained in shared footer | Replaced with factual disclosure; mandatory project legal notice added |
| Medium | Route/article test expectations were stale | Counts were fixed at 42/19 | Updated to 44/21 and retested |
| Low | Sports category was absent | Existing taxonomy covered only fundamentals, setup, performance, and safety | Added one useful crawlable filter, without a thin standalone archive |
| Informational | Google indexing states are unavailable | No Search Console authorization/export | Technical status reported separately; no indexing claims made |

## Indexing-status matrix

No URL can be truthfully assigned to “Crawled — currently not indexed,” “Discovered — currently not indexed,” duplicate/canonical exclusions, soft 404, 403, 5xx, or another Search Console status without Google data. The two new URLs have the following verified local state:

| URL | Type | Local HTTP | Sitemap | Declared canonical | Robots | Google-selected canonical | Google status |
| --- | --- | ---: | --- | --- | --- | --- | --- |
| `/blog/nba-christmas-day-2026-schedule-how-to-watch` | BlogPosting | 200 | Yes | Self-referencing www URL | index/follow default | Unavailable | Unverified |
| `/blog/nfl-christmas-day-2026-schedule-how-to-watch` | BlogPosting | 200 | Yes | Self-referencing www URL | index/follow default | Unavailable | Unverified |

## Robots, sitemap, canonical host, and HTTPS

- Production `robots.txt`: HTTP 200, `text/plain`, public crawling allowed, correct absolute www sitemap reference.
- Production `sitemap.xml`: HTTP 200, `application/xml`, 42 pre-deployment entries using the preferred origin.
- Local post-change sitemap: 44 canonical entries, including both new articles and real article update dates.
- `http://www.zenoratv.vip` → preferred HTTPS www in one permanent redirect.
- `https://zenoratv.vip` → preferred HTTPS www in one permanent redirect.
- `http://zenoratv.vip` currently requires two permanent redirects. Correct this in Vercel/domain redirect settings so HTTP apex points directly to `https://www.zenoratv.vip`.
- DNS and TLS were observed as functioning through successful production requests, but no DNS or certificate configuration was changed.

## Site-wide on-page and crawlability result

The rendered-site validator passed 44 indexable and 7 noindex routes. It checked HTTP response, title, description, H1 count, canonical, robots, Open Graph, Twitter metadata, structured-data origin, internal targets, redirects, duplicate titles/descriptions, orphan detection, and escaped editorial links. It recorded 1,930 unique rendered internal links. Image validation checked 182 browser-rendered and 182 server-rendered image occurrences with zero missing alt attributes.

Detailed machine-readable evidence is in `docs/audits/results/seo-route-inventory.csv`, `docs/audits/ZENORA-INTERNAL-LINK-AUDIT.csv`, and `docs/audits/ZENORA-19-BLOG-KEYWORD-LINK-VERIFICATION.csv` (the legacy filename is retained to avoid breaking established tooling; its contents now cover 21 articles).

## Performance scope

The production build generated 59 static pages successfully. The two article routes are statically generated and their content, links, images, metadata, and JSON-LD are present in crawler-accessible HTML. This execution did not collect new Lighthouse lab scores or real-user Chrome UX Report data, so it makes no new LCP, INP, or CLS claim. Existing performance reports under `docs/audits/results/performance/` were preserved.
