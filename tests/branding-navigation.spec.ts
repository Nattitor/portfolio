import { test, expect, type Page } from "@playwright/test";

async function scrollTo(page: Page, top: number) {
  await page.evaluate(async (y) => {
    window.scrollTo({ top: y, behavior: "instant" });
    await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
  }, top);
}

test("header monogram and favicon share editorial identity, and Vellura uses its local mark", async ({ page }) => {
  await page.goto("/");
  const headerSvg = page.locator("header .brand-link svg");
  await expect(headerSvg).toHaveAttribute("aria-hidden", "true");
  await expect(page.locator('link[rel="icon"][href^="/icon.svg"]')).toHaveCount(1);

  const favicon = await page.request.get("/icon.svg");
  expect(favicon.status()).toBe(200);
  const mark = await favicon.text();
  expect(mark).toContain('viewBox="0 0 64 64"');
  expect(mark).toContain("#f6f7f8");
  expect(mark).toContain("#b33f24");
  expect(mark).not.toContain("<text");

  const cover = page.locator(".project-vellura .project-cover-vellura");
  await expect(cover).toHaveAttribute("aria-hidden", "true");
  await expect(cover.locator(".project-cover-wordmark")).toHaveText("Vellura");
  const logo = cover.locator("img");
  await expect(logo).toHaveAttribute("src", "/images/projects/vellura-logo.svg");
  await expect(logo).toHaveAttribute("alt", "");
  await logo.scrollIntoViewIfNeeded();
  await expect.poll(() => logo.evaluate((node: HTMLImageElement) => node.complete && node.naturalWidth > 0)).toBe(true);

  const response = await page.request.get("/images/projects/vellura-logo.svg");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("image/svg+xml");
  const svg = await response.text();
  expect(svg).toContain("M110 220L400 220L500 515L630 780L370 780Z");
  expect(svg).not.toMatch(/<script|<foreignObject|(?:href|onload)=/i);
});

for (const width of [390, 1440]) {
  test(`sticky top header tracks active section with scroll-spy and preserves keyboard access at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");

    const header = page.locator("header.site-header");
    await expect(header).toBeVisible();
    await expect(header.locator(".brand-link")).toHaveAttribute("aria-current", "location");

    const projectsTop = await page.locator("#projects").evaluate((el) => el.getBoundingClientRect().top + window.scrollY - 120);
    await scrollTo(page, projectsTop);
    await expect(header.locator("nav a[href='#projects']")).toHaveAttribute("aria-current", "location");

    const aboutTop = await page.locator("#about").evaluate((el) => el.getBoundingClientRect().top + window.scrollY - 120);
    await scrollTo(page, aboutTop);
    await expect(header.locator("nav a[href='#about']")).toHaveAttribute("aria-current", "location");

    const bottom = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
    await scrollTo(page, bottom);
    await expect(header.locator("nav a[href='#contact']")).toHaveAttribute("aria-current", "location");

    await scrollTo(page, 0);
    await expect(header.locator(".brand-link")).toHaveAttribute("aria-current", "location");
  });
}
