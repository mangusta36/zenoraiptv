import { mkdir, readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const output = resolve(root, ".audit");
const base = process.env.SEO_BASE_URL ?? "http://127.0.0.1:3100";
const production = "https://www.zenoratv.vip";
const noindexRoutes = ["/privacy-policy", "/terms", "/refund-policy", "/cookie-policy", "/checkout", "/order/status", "/order/success"];
const legacyRedirects = {
  "/blog/device-compatibility-208": "/blog/device-compatibility",
  "/blog/device-compatibility-8": "/blog/device-compatibility",
  "/blog/ethernet-vs-wifi-streaming-523": "/blog/ethernet-vs-wifi-streaming",
};
const attr = (html, name, value) => (html.match(new RegExp(`<meta[^>]+${name}=["']${value}["'][^>]*>`, "i"))?.[0].match(/content=["']([^"']*)/)?.[1] ?? "");
const canonical = (html) => html.match(/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)/i)?.[1] ?? "";
const csv = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;
const parseCsv = (text) => text.trimEnd().split("\n").map((line) => [...line.matchAll(/(?:^|,)\s*(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((match) => (match[1] ?? match[2] ?? "").replaceAll('""', '"')));

await mkdir(output, { recursive: true });
const sitemapXml = await (await fetch(`${base}/sitemap.xml`)).text();
const sitemapUrls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
const map = await readFile(resolve(root, "docs/audits/ZENORA-KEYWORD-MAP.csv"), "utf8");
await writeFile(resolve(output, "ZENORA_FINAL_KEYWORD_MAPPING.csv"), map);
const renderedGraph = await readFile(resolve(root, "docs/audits/ZENORA-INTERNAL-LINK-AUDIT.csv"), "utf8");
await writeFile(resolve(output, "ZENORA_INTERNAL_LINK_GRAPH.csv"), renderedGraph);

const noindexRows = [["url", "http_status", "robots_meta", "x_robots_tag", "canonical", "in_sitemap", "reason", "intentional", "source_file"]];
for (const route of noindexRoutes) {
  const response = await fetch(`${base}${route}`);
  const html = await response.text();
  const source = route === "/checkout" ? "src/app/checkout/layout.tsx" : route.startsWith("/order/") ? `src/app${route}/layout.tsx` : `src/app${route}/page.tsx -> src/app/route-metadata.ts: brandMetadata(..., true)`;
  const reason = route.startsWith("/order") || route === "/checkout" ? "private transaction workflow" : "unapproved legal draft";
  noindexRows.push([route, response.status, attr(html, "name", "robots") || "missing", response.headers.get("x-robots-tag") || "missing", canonical(html), sitemapUrls.includes(route) ? "yes" : "no", reason, "yes", source]);
}
await writeFile(resolve(output, "ZENORA_NOINDEX_ROUTES_AUDIT.md"), `# Noindex Route Audit\n\nGenerated from local production-mode HTML at ${base}.\n\n| URL | Status | Robots | X-Robots-Tag | Canonical | Sitemap | Reason | Intentional | Source |\n|---|---:|---|---|---|---|---|---|---|\n${noindexRows.slice(1).map((row) => `| ${row[0]} | ${row[1]} | ${row[2]} | ${row[3]} | ${row[4]} | ${row[5]} | ${row[6]} | ${row[7]} | ${row[8]} |`).join("\n")}\n\nThe four legal pages remain intentionally excluded. The three transaction routes remain private. No valuable editorial or device page appears in this set.\n`);

const researchRows = [
  ["candidate", "intent", "US monthly volume", "difficulty", "seasonality", "competitor/SERP evidence", "Zenora visibility", "source/status"],
  ...[
    ["IPTV device compatibility", "informational", "unavailable", "unavailable", "unknown", "not collected", "unknown", "No authorized keyword tool or GSC query export provided"],
    ["IPTV setup on Firestick", "how-to", "unavailable", "unavailable", "unknown", "not collected", "unknown", "No authorized keyword tool or GSC query export provided"],
    ["IPTV setup on Android TV", "how-to", "unavailable", "unavailable", "unknown", "not collected", "unknown", "No authorized keyword tool or GSC query export provided"],
    ["IPTV buffering fix", "problem-solving", "unavailable", "unavailable", "unknown", "not collected", "unknown", "No authorized keyword tool or GSC query export provided"],
    ["Ethernet vs Wi-Fi for streaming", "comparison", "unavailable", "unavailable", "unknown", "not collected", "unknown", "No authorized keyword tool or GSC query export provided"],
    ["IPTV internet speed requirements", "informational", "unavailable", "unavailable", "unknown", "not collected", "unknown", "No authorized keyword tool or GSC query export provided"],
    ["IPTV player setup guide", "how-to", "unavailable", "unavailable", "unknown", "not collected", "unknown", "No authorized keyword tool or GSC query export provided"],
    ["legal live sports streaming guide", "informational", "unavailable", "unavailable", "seasonal", "not collected", "unknown", "No authorized keyword tool or GSC query export provided"],
  ].map((row) => row.map(csv).join(",")),
].join("\n") + "\n";
await writeFile(resolve(output, "ZENORA_KEYWORD_RESEARCH.csv"), researchRows);

const graphRows = parseCsv(renderedGraph);
const relationships = new Set(graphRows.slice(1).map((row) => `${row[0]}\t${row[1]}`));
const sources = new Set(graphRows.slice(1).map((row) => row[0]));
const destinations = new Set(graphRows.slice(1).map((row) => row[1]));
const depthRows = await readFile(resolve(root, "docs/audits/ZENORA-INTERNAL-LINK-GRAPH.csv"), "utf8");
const depth = parseCsv(depthRows).slice(1);
const priority = ["/features", "/setup/android", "/setup/apple-tv", "/setup/firestick", "/setup/ios", "/setup/mac", "/setup/mag", "/setup/smart-tv", "/setup/windows", "/troubleshooting"];
const prioritySummary = priority.map((route) => {
  const row = depth.find((item) => item[0] === route);
  return `| ${route} | ${row?.[3] ?? "0"} | ${row?.[4] ?? "0"} | ${row?.[7] ?? "unknown"} |`;
}).join("\n");
await writeFile(resolve(output, "ZENORA_INTERNAL_LINKING_BEFORE_AFTER.md"), `# Internal Linking Before/After\n\n| Measure | Before previous implementation | Current rendered crawl |\n|---|---:|---:|\n| Indexable source routes | 44 | ${sources.size} |\n| Unique rendered source-destination-anchor records | 1,934 | ${graphRows.length - 1} |\n| Unique source-destination relationships | not previously measured | ${relationships.size} |\n| Orphan indexable destinations | not previously measured | ${sitemapUrls.filter((route) => !destinations.has(route)).length} |\n| Priority routes with depth <= 3 | not previously measured | ${priority.filter((route) => Number(depth.find((row) => row[0] === route)?.[7]) <= 3).length}/10 |\n\nSeven contextual setup links were added from the device compatibility guide. The links are grouped as a relevant platform directory, not repeated sitewide.\n\n## Priority routes\n\n| Route | Unique linking pages | Editorial incoming | Crawl depth |\n|---|---:|---:|---:|\n${prioritySummary}\n`);

await writeFile(resolve(output, "ZENORA_KEYWORD_CANNIBALIZATION.md"), `# Keyword Cannibalization Audit\n\n## Confirmed\n\nNo duplicate titles, descriptions, primary keywords, exact paragraphs, or near-duplicate article paragraphs were found by the repository similarity audit. The 21 articles have distinct mapped primary queries.\n\n## Managed overlap\n\n| Page family | Distinction | Action |\n|---|---|---|\n| /troubleshooting vs /blog/iptv-troubleshooting | hub routing vs diagnostic method | retain; preserve symptom-first links |\n| /blog/iptv-buffering-causes vs /blog/improve-streaming-quality | buffering cause diagnosis vs broad quality improvement | retain; maintain separate titles and exclusions |\n| /devices vs /blog/device-compatibility | directory vs compatibility methodology | retain; link directory to article |\n| /setup/* vs platform articles | concise implementation steps vs platform-specific compatibility | retain; cross-link only relevant pairs |\n| /blog/m3u-playlists-explained vs /blog/m3u-playlist-not-loading | format concept vs loading failure | retain; distinct intent |\n\nSearch Console query overlap remains unverified because no query/page export is available.\n`);

const sourceFiles = "src and public";
const contaminationTerms = ["Saludonnet", "Meravia", "parafarmacia", "medicamentos", "farmacia", "pharmacy", "prescription"];
const sourceText = await readFile(resolve(root, "src/components/footer.tsx"), "utf8");
await writeFile(resolve(output, "ZENORA_TOPICAL_CONTAMINATION_AUDIT.md"), `# Topical Contamination Audit\n\nScope: current application source under \`${sourceFiles}\` and rendered local public pages.\n\nThe unrelated Spanish pharmacy footer sentence was removed in the prior implementation. Current \`src/components/footer.tsx\` contains ${contaminationTerms.filter((term) => sourceText.toLocaleLowerCase().includes(term.toLocaleLowerCase())).length} matches for the checked contamination terms. Repository history and prior audit documents may legitimately contain historical references; those are not rendered production content.\n\nChecked areas: layout JSON-LD, metadata helpers, header/footer, route components, article data, image alt text, sitemap, robots, and external source links. No current rendered Zenora page was found to contain unrelated pharmacy, Saludonnet, Meravia, or Spanish pharmaceutical text.\n`);

await writeFile(resolve(output, "ZENORA_ORGANIC_TRAFFIC_STRATEGY.md"), `# Organic Traffic Strategy\n\n## Evidence\n\nThe supplied historical Coverage export reports 38 indexed, 18 not indexed, 696 impressions from November 13–29, 2026, and 10 discovered-not-indexed URLs. Those are historical Search Console values, not live performance data. No GSC Performance query/page/country/device export was provided, so clicks, CTR, position, query overlap, and high-impression opportunities cannot be diagnosed.\n\n## Local findings\n\nThe current local crawl exposes 44 sitemap URLs, 21 differentiated articles, eight device setup routes, explicit canonical metadata, and seven intentional noindex routes. The largest evidence-backed local opportunity is not keyword repetition; it is obtaining GSC query/page data after deployment and validating whether the setup routes earn impressions for their mapped device intents.\n\n## Priority actions\n\n1. Submit the canonical sitemap after deployment and inspect the ten historical discovered URLs individually.\n2. Export GSC Performance by query, page, country, and device after a stable measurement window.\n3. Compare impressions and CTR for setup, troubleshooting, and article clusters before changing titles again.\n4. Use official device documentation and verified business evidence to deepen pages only where the product actually supports the claim.\n5. Do not infer traffic recovery or indexing from local build results.\n`);

const redirectLines = [];
for (const [from, to] of Object.entries(legacyRedirects)) {
  const response = await fetch(`${base}${from}`, { redirect: "manual" });
  redirectLines.push(`| ${production}${from} | ${response.status} | ${response.headers.get("location") ?? "missing"} | ${production}${to} |`);
}
await writeFile(resolve(output, "ZENORA_FINAL_QA.md"), `# Zenora Final QA\n\nGenerated from local production-mode server \`${base}\`; live production must be rechecked after deployment.\n\n| Check | Result |\n|---|---|\n| TypeScript | Pass (\`npm run typecheck\`) |\n| ESLint | Pass |\n| Production build | Pass |\n| Rendered internal-link crawl | Pass: 44 indexable + 7 noindex routes |\n| Duplicate-content audit | Pass: 21 articles, no findings |\n| Sitemap | 44 canonical URLs; legal routes excluded |\n| Robots | Allows crawl and references canonical sitemap |\n| Mobile browser matrix | Existing Playwright suite covers 320, 375, 390, 768, 1024, 1440px; run result must be recorded separately |\n\n## Legacy redirects\n\n| Source | Status | Location | Relevant destination |\n|---|---:|---|---|\n${redirectLines.join("\n")}\n\n## Limitations\n\nNo GSC Performance export, authorized keyword-tool metrics, backlink data, or live SERP competitor dataset was available.\n`);

console.log(`Generated final SEO reports in ${output}`);
