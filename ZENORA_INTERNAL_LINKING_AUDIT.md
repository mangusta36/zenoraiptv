# Zenora internal linking audit

Audit date: 2026-11-28. Scope: rendered local production build.

## Executive result

- Indexable URLs audited: **44**.
- Blog articles audited: **21**.
- Unique rendered internal links: **1,930 initial → 1,934 final**.
- Orphan indexable pages: **0 initial → 0 final**.
- Broken internal links: **0 initial → 0 final**.
- Internal links through redirects: **0 initial → 0 final**.
- Conflicting canonicals: **0**.
- Maximum crawl depth from `/`: **2**.
- Unreachable indexable URLs: **0**.

The canonical machine-readable inventories are `docs/audits/ZENORA-INTERNAL-LINK-AUDIT.csv`, `docs/audits/ZENORA-INTERNAL-LINK-GRAPH.csv`, and `docs/audits/results/seo-route-inventory.csv`.

## Two new articles

Counts below come from rendered HTML. “Additional contextual” counts unique article destinations in editorial content, excluding the homepage; repeated useful anchors to the same guide are not inflated.

| Article URL | Exact brand anchor | Destination | Editorial brand links | Additional contextual destinations | Incoming contextual sources | HTTP | Result |
| --- | --- | --- | ---: | ---: | ---: | ---: | --- |
| `/blog/nba-christmas-day-2026-schedule-how-to-watch` | `Zenora IPTV` | `/` | 2 | 5 | 4 | 200 | PASS |
| `/blog/nfl-christmas-day-2026-schedule-how-to-watch` | `Zenora IPTV` | `/` | 2 | 4 | 4 | 200 | PASS |

Each article places its first branded link in section 3 of 8 and its second in section 7 of 8, in distinct paragraphs. Combined rendered branded editorial homepage links: **4**. Sports-keyword anchors to the homepage: **0**, preventing the homepage from being described as the destination for an article-specific sports query.

Incoming editorial sources for each article are:

- `/blog/device-compatibility`.
- `/blog/improve-streaming-quality`.
- `/blog/iptv-buffering-causes`.
- The other Christmas sports article.

The NBA article points contextually to the NFL article and the NFL article points contextually to the NBA article. Both remain accessible from the blog archive and related-content system.

## Per-article graph metrics

Incoming and outgoing totals are deduplicated rendered links. Editorial incoming counts only `article-body` context.

| Article | Incoming | Outgoing | Unique linking pages | Editorial incoming | Depth |
| --- | ---: | ---: | ---: | ---: | ---: |
| android-tv-google-tv-iptv | 6 | 44 | 5 | 0 | 2 |
| apple-tv-iptv-compatibility | 2 | 44 | 2 | 0 | 2 |
| choosing-an-iptv-subscription | 12 | 44 | 7 | 4 | 1 |
| device-compatibility | 56 | 42 | 23 | 20 | 1 |
| ethernet-vs-wifi-streaming | 19 | 44 | 12 | 9 | 1 |
| fire-tv-setup-checklist | 11 | 42 | 9 | 2 | 2 |
| fire-tv-vs-android-tv | 3 | 44 | 3 | 0 | 2 |
| improve-streaming-quality | 22 | 44 | 12 | 10 | 1 |
| iptv-black-screen-no-sound | 7 | 45 | 6 | 1 | 2 |
| iptv-buffering-causes | 27 | 47 | 10 | 11 | 1 |
| iptv-epg-not-working | 4 | 45 | 4 | 1 | 2 |
| iptv-login-authentication-errors | 12 | 46 | 9 | 2 | 1 |
| iptv-security-privacy | 24 | 40 | 14 | 7 | 1 |
| iptv-troubleshooting | 33 | 41 | 16 | 5 | 2 |
| m3u-playlist-not-loading | 10 | 44 | 7 | 2 | 1 |
| m3u-playlists-explained | 19 | 40 | 11 | 6 | 1 |
| nba-christmas-day-2026-schedule-how-to-watch | 7 | 42 | 5 | 4 | 2 |
| nfl-christmas-day-2026-schedule-how-to-watch | 7 | 41 | 5 | 4 | 2 |
| samsung-smart-tv-iptv | 4 | 44 | 4 | 0 | 2 |
| what-is-an-iptv-player | 17 | 43 | 11 | 6 | 1 |
| what-is-iptv | 16 | 39 | 7 | 4 | 1 |

Some older device articles have no `article-body` incoming link but are not orphans: archive, topic-journey, related-content, hub, navigation, and/or footer routes provide multiple incoming paths. No artificial editorial link was added where relevance was weak.

## Homepage brand authority

The homepage remains the branded landing page. The two sports articles now use only the exact brand anchor for homepage links and explicitly separate technical guidance from broadcaster rights or account entitlement. Existing non-sports keyword-link behavior was preserved because it is covered by the established article regression suite; the sports correction is deliberately scoped.

## Files modified for this repair

- `src/app/blog/[slug]/page.tsx`.
- `src/data/sports-guides.ts`.
- `src/data/guides.ts`.
- `scripts/validate-internal-links.mjs`.
- `scripts/verify-blog-keywords-and-links.mjs`.
- `tests/e2e/article-seo.spec.ts`.
- `tests/e2e/blog-keywords-and-links.spec.ts`.
- `tests/e2e/internal-link-crawl.spec.ts`.
- `tests/e2e/sports-articles.spec.ts`.
- Generated CSV/Markdown audit artifacts under `docs/audits`.

## Verdict

**PASS.** All 44 indexable pages are reachable, canonical, status 200, and represented in the sitemap. Both new articles exceed the three-source incoming editorial requirement without adding irrelevant links.
