import { expect, test } from "@playwright/test";

const slugs = [
  "nba-christmas-day-2026-schedule-how-to-watch",
  "nfl-christmas-day-2026-schedule-how-to-watch",
];
const viewports = [
  { width: 320, height: 800 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1024, height: 768 },
  { width: 1440, height: 900 },
];

test("sports guides render complete crawler-visible content without horizontal overflow", async ({ page }) => {
  test.setTimeout(120_000);
  const consoleErrors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") consoleErrors.push(message.text());
  });

  for (const viewport of viewports) {
    await page.setViewportSize(viewport);
    for (const slug of slugs) {
      const response = await page.goto(`/blog/${slug}`, { waitUntil: "networkidle" });
      expect(response?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("article.article-body section[id^='s']:not(#sources)")).toHaveCount(8);
      await expect(page.locator("article.article-body table")).toHaveCount(1);
      await expect(page.locator("article.article-body details")).toHaveCount(5);
      const brandedLinks = page.locator('article.article-body a[href="/"]', { hasText: /^Zenora IPTV$/ });
      await expect(brandedLinks).toHaveCount(2);
      await expect(brandedLinks.nth(0)).toBeVisible();
      await expect(brandedLinks.nth(1)).toBeVisible();
      await expect(page.locator('article.article-body a[href="/"]', { hasText: /Christmas Day 2026/ })).toHaveCount(0);
      await expect(page.locator("script[type='application/ld+json']")).not.toHaveCount(0);
      await expect(page.locator(".article-section-image img")).toHaveCount(8);
      const images = page.locator("img");
      await expect(images).toHaveCount(9);
      for (let index = 0; index < await images.count(); index += 1) {
        const image = images.nth(index);
        await image.scrollIntoViewIfNeeded();
        await expect
          .poll(() => image.evaluate((element) => {
            if (!(element instanceof HTMLImageElement)) return false;
            return element.complete && element.naturalWidth > 0 && element.naturalHeight > 0;
          }))
          .toBe(true);
        await expect(image).toBeVisible();
        await expect(image).not.toHaveAttribute("src", /\/_next\/image/);
        await image.evaluate((element) => {
          if (!(element instanceof HTMLImageElement)) return;
          return element.decode();
        });
      }
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `${slug} overflow at ${viewport.width}px`).toBeLessThanOrEqual(1);
    }
  }
  expect(consoleErrors).toEqual([]);
});
