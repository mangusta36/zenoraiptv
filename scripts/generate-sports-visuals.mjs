import { mkdirSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join } from "node:path";

const output = join(process.cwd(), "public/images/sports");
mkdirSync(output, { recursive: true });

const heroes = [
  ["/home/mangusta/.codex/generated_images/01a22218-23e5-7321-aa01-52a5d167a088/exec-e778dc71-2ff4-470e-9050-002425fc4ecf.png", "nba-christmas-day-2026.webp"],
  ["/home/mangusta/.codex/generated_images/01a22218-23e5-7321-aa01-52a5d167a088/exec-195cc88d-2728-4bf6-b9da-21eb14dd56af.png", "nfl-christmas-day-2026.webp"],
];

for (const [source, filename] of heroes) {
  const result = spawnSync("magick", [source, "-resize", "1200x630^", "-gravity", "center", "-extent", "1200x630", "-strip", "-quality", "52", join(output, filename)], { encoding: "utf8" });
  if (result.status) throw new Error(result.stderr);
}

const visuals = [
  ["nba-2026-schedule", "CHRISTMAS SCHEDULE", "5 games · Dec 25", ["12:00 ET · New York", "5:00 ET · Los Angeles", "10:30 ET · San Francisco"], "#42d9c8"],
  ["nba-2026-matchups", "FIVE MATCHUPS", "East to West", ["San Antonio → New York", "Philadelphia → Los Angeles", "Denver → Golden State"], "#f7a955"],
  ["nba-2026-watch-options", "AUTHORIZED VIEWING", "United States", ["ABC · local affiliate", "ESPN · eligible plan", "ESPN App · sign-in may apply"], "#68a7ff"],
  ["nba-2026-time-zones", "TIME-ZONE PLAN", "Eastern → Pacific", ["12:00 ET = 9:00 PT", "5:00 ET = 2:00 PT", "10:30 ET = 7:30 PT"], "#b58cff"],
  ["nba-2026-devices", "DEVICE PREFLIGHT", "Test before tip-off", ["Official app store", "Current software", "Captions and remote"], "#42d9c8"],
  ["nba-2026-connection", "CONNECTION CHECK", "Same room · same device", ["Run a live test", "Compare Wi-Fi or Ethernet", "Change one variable"], "#f7a955"],
  ["nba-2026-viewing-plan", "VIEWING PLAN", "December 24 → 25", ["Verify the schedule", "Charge remotes", "Open app 20 min early"], "#68a7ff"],
  ["nba-2026-faq", "QUICK ANSWERS", "Official facts first", ["5 scheduled games", "ABC + ESPN", "Smart TV support varies"], "#b58cff"],
  ["nfl-2026-schedule", "CHRISTMAS TRIPLEHEADER", "3 games · Dec 25", ["1:00 ET · Netflix", "4:30 ET · Netflix", "8:15 ET · FOX"], "#70d98b"],
  ["nfl-2026-matchups", "THREE MATCHUPS", "Week 16", ["Green Bay → Chicago", "Buffalo → Denver", "Los Angeles → Seattle"], "#f0bd55"],
  ["nfl-2026-watch-options", "TWO VIEWING PATHS", "United States", ["Netflix · first two games", "FOX · night game", "Verify local availability"], "#68a7ff"],
  ["nfl-2026-netflix", "NETFLIX DOUBLEHEADER", "Not the full slate", ["1:00 ET · Packers–Bears", "4:30 ET · Bills–Broncos", "8:15 ET moves to FOX"], "#e66b71"],
  ["nfl-2026-dates", "DECEMBER 24 vs 25", "Keep the dates separate", ["Dec 24 · Prime Video", "Dec 25 · Netflix × 2", "Dec 25 · FOX finale"], "#b58cff"],
  ["nfl-2026-devices", "DEVICE PREFLIGHT", "Test both platforms", ["Official app store", "Account recovery ready", "Remote + captions checked"], "#70d98b"],
  ["nfl-2026-buffering", "PLAYBACK DIAGNOSIS", "Preserve the symptom", ["App or account?", "Device or network?", "Provider status?"], "#f0bd55"],
  ["nfl-2026-faq", "QUICK ANSWERS", "League schedule first", ["3 Christmas games", "Netflix carries 2", "FOX carries the finale"], "#68a7ff"],
];

const escape = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll("–", "&#8211;");

for (const [name, title, subtitle, cards, accent] of visuals) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
  <defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#071320"/><stop offset="1" stop-color="#142a3d"/></linearGradient><filter id="shadow"><feDropShadow dx="0" dy="8" stdDeviation="10" flood-opacity=".3"/></filter></defs>
  <rect width="800" height="500" rx="28" fill="url(#bg)"/><circle cx="715" cy="80" r="120" fill="${accent}" opacity=".08"/><circle cx="80" cy="460" r="150" fill="${accent}" opacity=".06"/>
  <text x="56" y="74" fill="${accent}" font-family="Arial,sans-serif" font-size="18" font-weight="700" letter-spacing="3">ZENORA VIEWING GUIDE</text>
  <text x="56" y="130" fill="#fff" font-family="Arial,sans-serif" font-size="38" font-weight="800">${escape(title)}</text>
  <text x="56" y="164" fill="#b8c8d6" font-family="Arial,sans-serif" font-size="21">${escape(subtitle)}</text>
  ${cards.map((card, index) => `<g transform="translate(${56 + index * 238} 220)" filter="url(#shadow)"><rect width="214" height="166" rx="18" fill="#10263a" stroke="${accent}" stroke-opacity=".45"/><circle cx="38" cy="38" r="14" fill="${accent}"/><text x="38" y="44" text-anchor="middle" fill="#071320" font-family="Arial,sans-serif" font-size="16" font-weight="800">${index + 1}</text><text x="22" y="91" fill="#fff" font-family="Arial,sans-serif" font-size="18" font-weight="700">${escape(card.split(" · ")[0])}</text><text x="22" y="122" fill="#b8c8d6" font-family="Arial,sans-serif" font-size="16">${escape(card.split(" · ").slice(1).join(" · "))}</text></g>`).join("")}
  <path d="M56 430 H744" stroke="${accent}" stroke-width="3" stroke-linecap="round" opacity=".7"/><text x="744" y="464" text-anchor="end" fill="#8fa5b7" font-family="Arial,sans-serif" font-size="14">Verify official schedules close to game day</text>
  </svg>`;
  const temp = join("/tmp", `${name}.svg`);
  writeFileSync(temp, svg);
  const result = spawnSync("magick", [temp, "-resize", "800x500!", "-strip", "-quality", "78", join(output, `${name}.webp`)], { encoding: "utf8" });
  if (result.status) throw new Error(result.stderr);
}

console.log(`Generated ${heroes.length + visuals.length} sports WebP assets in ${output}`);
