# Noindex Route Audit

Generated from local production-mode HTML at http://127.0.0.1:3100.

| URL | Status | Robots | X-Robots-Tag | Canonical | Sitemap | Reason | Intentional | Source |
|---|---:|---|---|---|---|---|---|---|
| /privacy-policy | 200 | noindex, follow | missing | https://www.zenoratv.vip/privacy-policy | no | unapproved legal draft | yes | src/app/privacy-policy/page.tsx -> src/app/route-metadata.ts: brandMetadata(..., true) |
| /terms | 200 | noindex, follow | missing | https://www.zenoratv.vip/terms | no | unapproved legal draft | yes | src/app/terms/page.tsx -> src/app/route-metadata.ts: brandMetadata(..., true) |
| /refund-policy | 200 | noindex, follow | missing | https://www.zenoratv.vip/refund-policy | no | unapproved legal draft | yes | src/app/refund-policy/page.tsx -> src/app/route-metadata.ts: brandMetadata(..., true) |
| /cookie-policy | 200 | noindex, follow | missing | https://www.zenoratv.vip/cookie-policy | no | unapproved legal draft | yes | src/app/cookie-policy/page.tsx -> src/app/route-metadata.ts: brandMetadata(..., true) |
| /checkout | 200 | noindex, nofollow | missing |  | no | private transaction workflow | yes | src/app/checkout/layout.tsx |
| /order/status | 200 | noindex, nofollow | missing |  | no | private transaction workflow | yes | src/app/order/status/layout.tsx |
| /order/success | 200 | noindex, nofollow | missing |  | no | private transaction workflow | yes | src/app/order/success/layout.tsx |

The four legal pages remain intentionally excluded. The three transaction routes remain private. No valuable editorial or device page appears in this set.
