import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const baseUrl = new URL(process.env.BASE_URL ?? "https://www.zenoratv.vip");
const screenshotDir = process.env.SCREENSHOT_DIR;
const expectedPageCount = Number(process.env.EXPECTED_PAGE_COUNT ?? 44);
const sportsSlugs = [
  "nba-christmas-day-2026-schedule-how-to-watch",
  "nfl-christmas-day-2026-schedule-how-to-watch",
];

function routeFor(url) {
  const parsed = new URL(url);
  return new URL(`${parsed.pathname}${parsed.search}`, baseUrl).href;
}

async function imageResponseIsValid(request, imageUrl) {
  if (imageUrl.startsWith("data:") || imageUrl.startsWith("blob:")) return;
  const response = await request.get(imageUrl, { timeout: 30_000 });
  const contentType = response.headers()["content-type"] ?? "";
  const body = await response.body();
  if (!response.ok()) throw new Error(`${response.status()} ${imageUrl}`);
  if (!contentType.toLowerCase().startsWith("image/")) {
    throw new Error(`non-image Content-Type ${contentType || "(missing)"} for ${imageUrl}`);
  }
  if (body.length === 0) throw new Error(`empty response for ${imageUrl}`);
  if (/text\/html/i.test(contentType) || /^\s*</.test(body.subarray(0, 32).toString("utf8"))) {
    throw new Error(`HTML/soft-404 response for ${imageUrl}`);
  }
}

async function inspectPage(page, request, url) {
  const failedResponses = [];
  const recordFailure = (response) => {
    if (response.request().resourceType() === "image" && !response.ok()) {
      failedResponses.push(`${response.status()} ${response.url()}`);
    }
  };
  page.on("response", recordFailure);
  const response = await page.goto(url, { waitUntil: "networkidle", timeout: 45_000 });
  if (!response?.ok()) throw new Error(`${response?.status() ?? "NO_RESPONSE"} ${url}`);

  const images = page.locator("img");
  const imageCount = await images.count();
  const currentSources = [];
  for (let index = 0; index < imageCount; index += 1) {
    const image = images.nth(index);
    await image.scrollIntoViewIfNeeded();
    await page.waitForFunction(
      (position) => {
        const element = document.images[position];
        return Boolean(element?.complete);
      },
      index,
      { timeout: 15_000 },
    );
    const state = await image.evaluate(async (element) => {
      try {
        await element.decode();
      } catch {
        // Dimensions below provide a deterministic failure description.
      }
      const style = getComputedStyle(element);
      const box = element.getBoundingClientRect();
      return {
        currentSrc: element.currentSrc,
        complete: element.complete,
        naturalWidth: element.naturalWidth,
        naturalHeight: element.naturalHeight,
        visible:
          style.display !== "none" &&
          style.visibility !== "hidden" &&
          Number.parseFloat(style.opacity || "1") > 0 &&
          box.width > 0 &&
          box.height > 0,
      };
    });
    if (!state.complete || state.naturalWidth <= 0 || state.naturalHeight <= 0 || !state.visible) {
      throw new Error(`image did not render on ${url}: ${JSON.stringify(state)}`);
    }
    if (!state.currentSrc) throw new Error(`image has no currentSrc on ${url}`);
    currentSources.push(state.currentSrc);
  }
  page.off("response", recordFailure);
  if (failedResponses.length) throw new Error(`failed image responses on ${url}: ${failedResponses.join(", ")}`);
  for (const source of new Set(currentSources)) await imageResponseIsValid(request, source);
  return { imageCount, sources: currentSources };
}

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext();
const request = context.request;
let totalImages = 0;
const uniqueImages = new Set();

try {
  const sitemapResponse = await request.get(new URL("/sitemap.xml", baseUrl).href);
  if (!sitemapResponse.ok()) throw new Error(`sitemap returned ${sitemapResponse.status()}`);
  const sitemap = await sitemapResponse.text();
  const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => routeFor(match[1]));
  if (pages.length !== expectedPageCount) {
    throw new Error(`expected ${expectedPageCount} sitemap URLs, found ${pages.length}`);
  }

  for (const url of pages) {
    const page = await context.newPage();
    await page.setViewportSize({ width: 1440, height: 900 });
    try {
      const result = await inspectPage(page, page.request, url);
      totalImages += result.imageCount;
      result.sources.forEach((source) => uniqueImages.add(source));
    } finally {
      await page.close();
    }
  }

  if (screenshotDir) {
    await mkdir(screenshotDir, { recursive: true });
    for (const viewport of [{ name: "desktop", width: 1440, height: 900 }, { name: "mobile", width: 390, height: 844 }]) {
      for (const slug of sportsSlugs) {
        const page = await context.newPage();
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        try {
          await inspectPage(page, page.request, new URL(`/blog/${slug}`, baseUrl).href);
          await page.screenshot({ path: `${screenshotDir}/${slug}-${viewport.name}.png`, fullPage: true });
        } finally {
          await page.close();
        }
      }
    }
  }

  console.log(`PASS: ${pages.length} pages, ${totalImages} rendered image instances, ${uniqueImages.size} unique image URLs.`);
} finally {
  await context.close();
  await browser.close();
}
