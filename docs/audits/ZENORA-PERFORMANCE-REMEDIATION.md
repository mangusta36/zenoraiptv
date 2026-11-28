# Zenora IPTV Performance Remediation

Date: 2026-11-13  
Project: `/home/mangusta/Projects/zenoraiptv`  
Production origin: `https://www.zenoratv.vip`

## 1. Executive assessment

The reported 25/100 mobile result was not reproducible in a clean browser. The clean local baseline had no browser extensions, reported **0 B of unused JavaScript** and **0 B of unused CSS**, and produced a 73 median mobile homepage score rather than 25. This supports Lighthouse's warning that the reported 2,989 KiB unused-JavaScript finding was contaminated by browser extensions or other injected code.

The local application still had real problems:

- static content was inside a broad Client Component boundary;
- visible Next.js links prefetched multiple route payloads during the initial audit window;
- the footer could briefly occupy the initial viewport while streamed content arrived, producing intermittent 0.398–0.423 CLS;
- homepage-only CSS was included on every route;
- the homepage mobile LCP and TBT missed the requested targets in the clean baseline.

The remediation removed the observed layout shift in all 30 after-runs, reduced route-prefetch traffic, isolated interactive UI, and reduced non-home global CSS by 46%. The final local homepage median improved from **73 to 87 mobile** and **81 to 100 desktop**. The other four representative mobile routes scored **95–98**. The final three-run homepage mobile result remains below the 90 target because of run-to-run host CPU variance; that limitation is reported rather than hidden.

## 2. User-reported starting point

The supplied Lighthouse 13 mobile report, captured with extensions present, reported:

| Metric | User report |
|---|---:|
| Performance | 25 |
| FCP | 1.6 s |
| LCP | 6.2 s |
| TBT | 5,700 ms |
| CLS | 0.423 |
| Speed Index | 4.5 s |
| Main-thread work | 10.5 s |
| JavaScript execution | 7.3 s |
| Unused JavaScript estimate | 2,989 KiB |
| Unused CSS estimate | 235 KiB |
| Long tasks | 20 |

Lighthouse explicitly warned that Chrome extensions affected that capture. Those figures are retained as the reported starting point, not treated as the clean baseline.

## 3. Environment and methodology

- Next.js `15.5.28`, React `19.3.1`, Node `v24.15.0`.
- Production builds only: `next build` followed by `next start`; `next dev` was not used.
- Lighthouse CLI `13.0.1`.
- System Chromium `147.0.7727.101`; Lighthouse's headless user agent reported Chrome 148.
- Browser flags: headless, no sandbox, disabled extensions, incognito, and disabled shared-memory reliance.
- Mobile: Lighthouse's standard simulated mobile configuration, 412 × 823 CSS pixels, DPR 1.75, simulated throttling.
- Desktop: Lighthouse's standard desktop preset with simulated throttling.
- Three sequential runs per route and viewport; tables use the median of each metric, never the best run.
- Routes: `/`, `/pricing`, `/blog`, `/blog/what-is-iptv`, and `/setup/firestick`.
- One diagnostic before pass, one after pass, and one homepage-only follow-up for the confirmed remaining hero-link prefetches.
- One Lighthouse trace-recorder `NO_NAVSTART` failure occurred in the baseline and one in the after pass. Each failed run was discarded and only the missing run was retried.
- Raw reports and traces are under `docs/audits/results/performance/`.

The Lighthouse host benchmark index varied between captures (for example, 1252 in the saved before homepage trace and 1656 in one final after report). Configuration stayed fixed, but local CPU scheduling was not perfectly invariant. This is why medians, raw reports, and the final shortfall are all retained.

## 4. Clean baseline results

### Mobile medians

| Route | Performance | FCP | LCP | TBT | CLS | Main thread | Transfer |
|---|---:|---:|---:|---:|---:|---:|---:|
| Homepage | 73 | 1.04 s | 3.10 s | 910 ms | 0 | 3.75 s | 250 KB |
| Pricing | 85 | 0.85 s | 2.60 s | 466 ms | 0 | 2.40 s | 196 KB |
| Blog index | 83 | 1.11 s | 2.57 s | 551 ms | 0 | 1.93 s | 179 KB |
| Long article | 81 | 1.08 s | 3.05 s | 544 ms | 0 | 3.13 s | 228 KB |
| Device/setup | 93 | 0.96 s | 2.08 s | 301 ms | 0 | 1.99 s | 181 KB |

Mobile median CLS is zero, but 2 of the 15 individual baseline runs recorded a 0.423 footer shift. The median alone therefore did not tell the full layout-stability story.

### Desktop medians

| Route | Performance | FCP | LCP | TBT | CLS | Main thread | Transfer |
|---|---:|---:|---:|---:|---:|---:|---:|
| Homepage | 81 | 0.30 s | 0.83 s | 53 ms | 0.398 | 1.01 s | 341 KB |
| Pricing | 81 | 0.25 s | 0.74 s | 52 ms | 0.398 | 0.82 s | 215 KB |
| Blog index | 100 | 0.32 s | 0.62 s | 49 ms | 0 | 0.76 s | 229 KB |
| Long article | 99 | 0.30 s | 0.67 s | 40 ms | 0 | 0.79 s | 224 KB |
| Device/setup | 100 | 0.27 s | 0.59 s | 53 ms | 0 | 0.69 s | 211 KB |

Six of the 15 individual desktop baseline runs recorded the same 0.398 footer shift.

## 5. Bottlenecks and trace findings

### JavaScript and main-thread work

The production build's baseline first-load JavaScript was 103 kB shared, 120 kB for the homepage, and 115 kB for pricing/device routes. It was not remotely close to the reported 2,989 KiB unused-JavaScript estimate. Clean Lighthouse audits reported 0 B unused JS.

The saved baseline mobile homepage trace recorded nine long tasks in the LCP-sorted representative run. Work was concentrated in the React/Next runtime chunks, webpack startup, initial document processing, and CSS processing. The application contained no third-party analytics, tag-manager, ad, chat-widget, or animation library scripts.

The main application-specific cause was `src/components/site.tsx`: it was marked `use client` and combined the header, pricing selector, static page heroes, FAQs, CTAs, forms, and catalogue UI. Importing static exports from that module expanded hydration boundaries and made unrelated client code available across routes.

Next.js also prefetched route payloads for links that were visible during startup. The baseline homepage network audit contained 29–31 requests in representative runs, including RSC fetches for primary navigation routes. This background work occurred inside the Lighthouse measurement window.

### Layout shift attribution

Every nonzero layout-shift record attributed the shift to `body > footer.footer`. The score was identical within each viewport: about 0.422843 mobile and 0.397872 desktop. The footer briefly entered the viewport before the full streamed page content established its final height, then moved to the bottom of the document. Footer links could also become temporarily eligible for prefetch during this state.

No font-swap culprit was reported. The site uses the system UI font stack and stable Georgia fallback for editorial headings; Lighthouse's font-display insight contained no affected requests.

### LCP identification

- Mobile homepage: the `h1`, “Zenora IPTV — Premium IPTV Plans & Streaming.” The responsive mobile background loaded, but text became the largest painted element.
- Desktop homepage: the hero `<img>` using `/images/cinematic-living-room-desktop.webp`.
- The `<picture>` element selected only `/images/cinematic-living-room-mobile.webp` at mobile widths and only the desktop WebP at desktop widths. No duplicate desktop/mobile hero download was observed.
- The actual desktop LCP image already had fixed dimensions, eager loading, asynchronous decoding, and high fetch priority. Preloading additional images was not justified.

### CSS and images

Before remediation, one 58,747-byte uncompressed global stylesheet contained both shared styles and all homepage cinematic/expansion styles. This made every route parse homepage-only CSS. Lighthouse reported no safely removable unused-CSS opportunity, so rules were not blindly deleted.

The hero WebPs were already appropriately compact: 40,718 bytes mobile and 137,340 bytes desktop. The legacy 2.09 MB PNG remains in `public/` but is not requested by the current hero markup. Article images retain explicit dimensions or aspect-ratio behavior and their original alt text.

## 6. Implemented optimizations

1. Added a stable `100vh` minimum for `#main-content`, keeping the footer below the initial viewport while streamed content resolves. This addresses the measured CLS source rather than hiding content.
2. Created `src/components/header.tsx` so only the mobile-menu interaction hydrates in the shared layout.
3. Created `src/components/pricing.tsx` for the pricing selector and kept its full six-connection behavior and annual promotion.
4. Created `src/components/forms.tsx` for the genuinely interactive forms and catalogue filter.
5. Created `src/components/site-static.tsx` for page heroes, FAQ details, WhatsApp action markup, icons, and CTAs. These now render as Server Components.
6. Updated page imports so static content no longer crosses the old all-client boundary.
7. Disabled automatic prefetch for shared header/footer links and the two above-fold hero links. Navigation and CTA destinations are unchanged; routes load on activation.
8. Moved cinematic hero and homepage-expansion CSS imports from the root layout to the homepage. Non-home routes now receive a 31,768-byte shared stylesheet rather than the former 58,747-byte global file.
9. Preserved the existing `<picture>` hero implementation and its single responsive image selection because traces confirmed it was already correct.

## 7. Files changed

Application changes:

- `src/app/globals.css`
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/components/footer.tsx`
- `src/components/hero-cinematic.tsx`
- `src/components/pages.tsx`
- `src/components/forms.tsx`
- `src/components/header.tsx`
- `src/components/pricing.tsx`
- `src/components/site-static.tsx`

Generated/updated evidence:

- `docs/audits/ZENORA-PERFORMANCE-REMEDIATION.md`
- `docs/audits/results/performance/**`
- existing build, Playwright, pricing screenshot, and blog-verification evidence files updated by their repository scripts.

## 8. Final local results

### Mobile medians

| Route | Performance | FCP | LCP | TBT | CLS | Main thread | Transfer |
|---|---:|---:|---:|---:|---:|---:|---:|
| Homepage | 87 | 1.10 s | 2.68 s | 367 ms | 0 | 2.65 s | 206 KB |
| Pricing | 97 | 0.82 s | 1.99 s | 175 ms | 0 | 1.23 s | 143 KB |
| Blog index | 98 | 0.93 s | 2.20 s | 129 ms | 0 | 1.18 s | 155 KB |
| Long article | 95 | 0.92 s | 2.14 s | 210 ms | 0 | 1.47 s | 189 KB |
| Device/setup | 98 | 0.80 s | 1.93 s | 129 ms | 0 | 1.18 s | 166 KB |

### Desktop medians

| Route | Performance | FCP | LCP | TBT | CLS | Main thread | Transfer |
|---|---:|---:|---:|---:|---:|---:|---:|
| Homepage | 100 | 0.32 s | 0.67 s | 52 ms | 0 | 0.73 s | 303 KB |
| Pricing | 100 | 0.23 s | 0.52 s | 9 ms | 0 | 0.30 s | 143 KB |
| Blog index | 100 | 0.27 s | 0.55 s | 17 ms | 0 | 0.33 s | 171 KB |
| Long article | 100 | 0.26 s | 0.55 s | 0 ms | 0 | 0.34 s | 168 KB |
| Device/setup | 100 | 0.22 s | 0.50 s | 2 ms | 0 | 0.29 s | 166 KB |

All 15 mobile and all 15 desktop final-route reports recorded zero CLS.

## 9. Required homepage comparison table

| Metric | Clean Before | Clean After | Change |
|---|---:|---:|---:|
| Mobile Performance | 73 | 87 | +14 |
| Mobile LCP | 3.10 s | 2.68 s | -0.42 s |
| Mobile TBT | 910 ms | 367 ms | -543 ms |
| Mobile CLS | 0 | 0 | 0 (intermittent 0.423 eliminated) |
| Desktop Performance | 81 | 100 | +19 |
| Desktop LCP | 0.83 s | 0.67 s | -0.16 s |
| Desktop TBT | 53 ms | 52 ms | -1 ms |
| Desktop CLS | 0.398 | 0 | -0.398 |

## 10. Bundle and payload comparison

| Item | Before | After | Result |
|---|---:|---:|---:|
| Shared root JS | 103 kB | 103 kB | unchanged framework floor |
| Homepage first-load JS | 120 kB | 116 kB | -4 kB |
| Pricing/device first-load JS | 115 kB | 114 kB | -1 kB |
| Non-home global CSS | 58,747 B | 31,768 B | -26,979 B (-46%) |
| Homepage CSS | 58,747 B | 58,778 B split across shared/page CSS | effectively unchanged; scoped correctly |
| Mobile homepage median transfer | 250 KB | 206 KB | -44 KB |
| Desktop homepage median transfer | 341 KB | 303 KB | -38 KB |

The final homepage network audit contains 15 requests and no RSC route-prefetch fetches. It requests exactly one hero WebP for the active viewport.

## 11. Production comparison

A single read-only production homepage run was captured with the same Lighthouse version and browser flags. It is contextual only and is not a three-run median:

| Viewport | Performance | LCP | TBT | CLS | Transfer |
|---|---:|---:|---:|---:|---:|
| Production mobile, one run | 83 | 2.30 s | 569 ms | 0 | 241 KB |
| Production desktop, one run | 100 | 0.66 s | 55 ms | 0 | 333 KB |

Production adds real network, TLS, CDN, cache, and hosting variability; local production mode uses loopback HTTP. No deployment or production mutation was performed, so this comparison does not claim the local code is live.

## 12. Visual and responsive verification

Custom QA covered 375, 390, 410, 768, and 1440 px across the homepage, pricing, blog index, representative article, and Firestick setup page:

- no horizontal overflow;
- no broken visible images;
- no clipped or invisible main content;
- no page errors or console errors;
- the mobile menu opened and closed;
- pricing updated to the six-device values and retained the WhatsApp destination;
- blog article links resolved;
- mobile widths selected the mobile hero WebP and desktop selected the desktop WebP.

Viewport screenshots are in `docs/audits/results/performance/visual/`. Existing pricing screenshots were also regenerated by Playwright.

## 13. Functional and SEO verification

Passing checks:

- `npm run typecheck`
- `npm run lint`
- `npm run build`
- `npm run verify:build`
- `npm run verify:image-alt`: 49 pages, 42 indexable, 7 noindex, 19 articles, 164 rendered image occurrences, zero missing alt attributes
- `npm run validate:links`: 42 indexable routes, 7 noindex routes, 1,777 unique rendered internal links
- `npm run verify:blog-keywords`: 19/19 server HTML and 19/19 browser DOM checks
- `npm run validate:guides`: 19 unique slugs and titles; all existing WebP references valid
- `npm run test:static`: canonical domain, sitemap, metadata, 42-route keyword map, 24 prices, six connection options, and annual promotion passed
- `npm run check:budget`: 351,136 B shared root JS under the 409,600 B budget
- selected existing Playwright suite: **110 passed** across `mobile-small` and `desktop`
- Axe WCAG AA Playwright suite: **12 passed** across the homepage, pricing, blog, article, contact, and FAQ on mobile and desktop

The guide validator still notes the pre-existing editorial target of eight support images is unmet for 15 articles (7/8 each). That is not a performance regression and no duplicate placeholder was added.

## 14. Preserved behavior and content

- Brand, canonical domain, hero messaging, and cinematic composition unchanged.
- Six connection options and all 24 configured price combinations unchanged.
- The 12 paid months + 2 free months / 14 total months promotion unchanged.
- WhatsApp, checkout, and trial destinations unchanged.
- All 19 article bodies, slugs, keyword mappings, and internal-link architecture preserved.
- Image alt text preserved.
- Sitemap, robots, and seven noindex routes preserved.

## 15. Remaining bottlenecks

1. The final homepage mobile median is 87 with 2.68 s LCP and 367 ms TBT, below the requested 90 / 2.5 s / 200 ms targets. The three final individual mobile scores were 94, 85, and 87, showing meaningful host-CPU variance.
2. The mobile LCP is text, so its remaining delay is rendering/main-thread contention rather than a missing image preload.
3. React and Next's two large shared runtime chunks remain the dominant JavaScript CPU cost. Removing them would require a materially different application architecture and was not justified for this bounded pass.
4. Pricing remains interactive React UI. Deferring or replacing it would risk hiding commercial content or breaking the six-connection experience merely to improve Lighthouse, which was explicitly out of scope.
5. Desktop hero transfer remains dominated by the intentionally high-quality 137 kB cinematic WebP, but desktop LCP is already 0.67 s.

## 16. Honest final assessment

The original 25 score and multi-megabyte unused-JavaScript claim were contaminated and are not representative of this application in a clean profile. Real application issues nevertheless existed and were fixed: broad hydration boundaries, unnecessary route prefetch work, globally shipped homepage CSS, and an intermittent footer layout shift.

Layout stability, representative route performance, payloads, and main-thread work improved without changing the design, pricing, promotion, SEO corpus, or functional paths. Desktop exceeds the target and four of five representative mobile routes exceed 90. The final homepage mobile median does not consistently reach 90, so the remediation is a substantial verified improvement rather than a claim of universal 90+ performance.
