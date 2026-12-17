import { test, expect } from "@playwright/test";

for (const width of [320, 360, 390, 640, 768, 1440]) {
  for (const language of ["es", "en"] as const) {
    test(`P1 header geometry and working controls at ${width}px (${language})`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(language === "en" ? "/?lang=en" : "/");
      await page.evaluate(() => document.fonts.ready);
      const header = page.locator("header.site-header");
      const geometry = await header.evaluate((element) => {
        const rect = element.getBoundingClientRect();
        const links = [...element.querySelectorAll<HTMLElement>(".header-nav-link")];
        const controls = element.querySelector<HTMLElement>(".header-controls")!;
        const brand = element.querySelector<HTMLElement>(".brand-link")!;
        return {
          height: rect.height,
          brandBorder: getComputedStyle(brand).borderBottomWidth,
          headerRight: element.querySelector(".site-header-inner")!.getBoundingClientRect().right,
          controls: controls.getBoundingClientRect().toJSON(),
          links: links.map((link) => ({ ...link.getBoundingClientRect().toJSON(), fontSize: parseFloat(getComputedStyle(link).fontSize) })),
        };
      });
      expect(geometry.brandBorder).toBe("0px");
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      for (const link of geometry.links) {
        expect(link.height).toBeGreaterThanOrEqual(44);
        expect(link.fontSize).toBeGreaterThanOrEqual(14);
      }
      if (width < 360) {
        expect(geometry.controls.top).toBeGreaterThanOrEqual(geometry.links[0].bottom);
        expect(Math.abs(geometry.controls.right - geometry.headerRight)).toBeLessThanOrEqual(1);
      } else {
        expect(geometry.height).toBeLessThanOrEqual(68);
        for (const link of geometry.links) expect(Math.abs(link.bottom - (geometry.height - 1))).toBeLessThanOrEqual(1);
      }
      if (width < 640) {
        for (let index = 1; index < geometry.links.length; index++) {
          expect(geometry.links[index].left - geometry.links[index - 1].right).toBeGreaterThanOrEqual(8);
        }
      }
      const theme = page.locator('[data-control="theme-toggle"]');
      await theme.click();
      await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
      await page.locator('[data-control="lang-toggle"]').click();
      await expect(page.locator("html")).toHaveAttribute("lang", language === "es" ? "en" : "es");
      await page.reload();
      await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
      await expect(page.locator("html")).toHaveAttribute("lang", language === "es" ? "en" : "es");
    });
  }
}

for (const width of [320, 768, 1440]) {
  for (const language of ["es", "en"] as const) {
    test(`P1 consistent project actions and unobscured chart at ${width}px (${language})`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(language === "en" ? "/?lang=en" : "/");
      for (const theme of ["light", "dark"]) {
        if (theme === "dark") await page.locator('[data-control="theme-toggle"]').click();
        const articles = page.locator("#projects article");
        await expect(articles).toHaveCount(3);
        for (const article of await articles.all()) {
          const links = article.locator(".project-links a");
          await expect(links).toHaveCount(2);
          await expect(links.nth(0)).toHaveClass(/project-action-primary/);
          await expect(links.nth(0)).toHaveAttribute("href", /vercel\.app|workers\.dev/);
          await expect(links.nth(1)).toHaveAttribute("href", /github\.com/);
          expect(await article.locator(".project-technologies li").first().evaluate((el) => getComputedStyle(el).borderTopWidth)).toBe("0px");
        }

        for (const selector of [".project-dashboard", ".project-vellura"]) {
          const card = page.locator(selector);
          const image = card.locator(".project-media-img");
          await image.scrollIntoViewIfNeeded();
          const imageBox = await image.boundingBox();
          const cueBox = await card.locator(".project-plate-cue").boundingBox();
          expect(cueBox!.y).toBeGreaterThanOrEqual(imageBox!.y + imageBox!.height - 1);
          await expect(image).toHaveAttribute("width", "1280");
          await expect(image).toHaveAttribute("height", "800");
        }

        const augma = page.locator(".project-augma");
        const augmaStage = augma.locator(".project-cover-augma");
        await augmaStage.scrollIntoViewIfNeeded();
        const stageBox = await augmaStage.boundingBox();
        const augmaCueBox = await augma.locator(".project-plate-cue").boundingBox();
        expect(augmaCueBox!.y).toBeGreaterThanOrEqual(stageBox!.y + stageBox!.height - 1);
        const augmaColors = await augma.locator('[data-brand="augma-logo"]').evaluate((svg) => ({
          bg: getComputedStyle(svg.parentElement!).backgroundColor,
          stroke: getComputedStyle(svg).stroke,
        }));
        expect(augmaColors).toEqual({
          bg: "rgb(71, 166, 255)",
          stroke: "rgb(6, 11, 20)",
        });
        await expect(augma.locator(".project-note")).toHaveCount(0);

        await expect(page.locator(".project-vellura .project-plate-inner")).not.toContainText(/Lámina 02|Plate 02|Requiere iniciar sesión|Sign-in required/);
        await expect(page.locator(".project-vellura .project-gated-cluster .project-note")).toBeVisible();
      }
    });
  }
}
