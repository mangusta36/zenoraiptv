# Zenora redirect repair and verification

Audit date: 2026-11-28. Canonical origin: `https://www.zenoratv.vip`.

## Verdict

**PLATFORM LIMITATION.** HTTPS requests to the apex redirect once to the canonical `www` host. HTTP requests to `www` also redirect once. HTTP requests to the apex require two `308` hops because Vercel upgrades the scheme before the Next.js host redirect runs. No loop, path loss, or query loss was found.

## Live production evidence

Real requests were made with redirects disabled against `/`, `/blog`, both 2026 Christmas articles, `/pricing`, `/pricing?connections=2`, `/devices`, `/setup/firestick`, `/sitemap.xml`, and `/robots.txt`.

| Requested variant | First response | Location | Next response |
| --- | ---: | --- | ---: |
| `http://zenoratv.vip/{path}` | 308 | `https://zenoratv.vip/{path}` | 308 to `https://www.zenoratv.vip/{path}` |
| `https://zenoratv.vip/{path}` | 308 | `https://www.zenoratv.vip/{path}` | 200 |
| `http://www.zenoratv.vip/{path}` | 308 | `https://www.zenoratv.vip/{path}` | 200 |
| `https://www.zenoratv.vip/{path}` | 200 | none | n/a |

The query test preserved `?connections=2` through both hops. Every deep path preserved its pathname. The two new articles already return `200` live; this does not imply that all local changes in this audit are deployed.

## Root cause by hop

1. `http://zenoratv.vip` → `https://zenoratv.vip`: Vercel edge HTTPS normalization occurs before application routing.
2. `https://zenoratv.vip` → `https://www.zenoratv.vip`: the host redirect in `next.config.ts` sends the apex to the canonical host.
3. `http://www.zenoratv.vip` → `https://www.zenoratv.vip`: Vercel edge HTTPS normalization reaches the canonical host directly.

DNS observed during the audit:

- Apex A: `216.198.79.1`.
- `www` CNAME: `9d09de38d073b1cf.vercel-dns-017.com`.
- Resolved `www` A responses: `64.29.17.65`, `216.198.79.65`.

## Repository inspection and changes

- `next.config.ts` already contains the permanent apex-host redirect and preserves `:path*`.
- No `vercel.json` or middleware redirect exists.
- No redirect file was changed. Adding another application redirect would not bypass an edge-level HTTP-to-HTTPS hop and could introduce duplicate behavior.

Local production smoke tests returned `200` for `/`, both new articles, `/sitemap.xml`, `/robots.txt`, and `/privacy-policy`.

## Exact Vercel actions

These actions require project-dashboard access and were not performed:

1. Open Vercel → the Zenora project → **Settings** → **Domains**.
2. Confirm both `zenoratv.vip` and `www.zenoratv.vip` belong to the same production project.
3. Select **Edit** for `zenoratv.vip`; in **Redirect to**, choose `www.zenoratv.vip`, then save. Keep `www` as the primary served domain.
4. Use the domain inspection panel (or `vercel domains inspect zenoratv.vip` and `vercel domains inspect www.zenoratv.vip`) and compare the exact A/CNAME values Vercel supplies with the DNS provider. Do not replace the observed A record with a generic value unless Vercel explicitly requests it for this project.
5. After propagation, repeat the four-host matrix with redirects disabled. Expect the apex HTTP request may still upgrade to HTTPS before the domain redirect; only Vercel can alter that edge ordering.

Vercel recommends `www` as primary with the apex redirected to it and documents the dashboard **Redirect to** control: <https://vercel.com/docs/domains/working-with-domains/deploying-and-redirecting>. Its setup guide says project-specific DNS values shown by domain inspection take precedence over generic examples: <https://vercel.com/docs/domains/set-up-custom-domain>.

## Final redirect verdict

- Canonical HTTPS `www`: PASS.
- Deep path and query preservation: PASS.
- Redirect loops: 0.
- Apex HTTPS chain: optimized to one hop.
- Apex HTTP chain: two hops, **PLATFORM LIMITATION** supported by live evidence.
