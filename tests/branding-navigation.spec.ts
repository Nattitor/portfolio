import { test, expect, type Page } from "@playwright/test";

async function scrollTo(page: Page, top: number) {
  await page.evaluate(async (y) => {
    window.scrollTo({ top: y, behavior: "instant" });
    await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
  }, top);
}

test("header monogram, static Lyra, tonal bands, plate cues, Vellura lock cluster and dark theme", async ({ page, context }) => {
  await page.goto("/");
  const headerSvg = page.locator("header .brand-link svg");
  await expect(headerSvg).toHaveAttribute("aria-hidden", "true");
  await expect(page.locator('link[rel="icon"][href^="/icon.svg"]')).toHaveCount(1);

  const favicon = await page.request.get("/icon.svg");
  expect(favicon.status()).toBe(200);
  const mark = await favicon.text();
  expect(mark).toContain('viewBox="0 0 64 64"');
  expect(mark).toContain("#f6f7fa");
  expect(mark).toContain("#3865a1");
  expect(mark).toContain("#8a651f");
  expect(mark).not.toContain("<text");

  await expect(page.locator(".lyra-trigger")).toHaveCount(0);
  await expect(page.locator("#contact .nocturne-observatory")).toHaveCount(0);
  const lyraMark = page.locator(".hero-lyra-mark");
  await expect(lyraMark).toBeVisible();
  await expect(lyraMark).toHaveAttribute("aria-hidden", "true");
  await expect(lyraMark.locator('[data-star="epsilon-pair"] circle')).toHaveCount(2);

  await expect(page.locator("#home .hero-actions a.button-secondary")).toHaveAttribute("href", "#contact");

  const articles = page.locator("#projects article");
  await expect(articles).toHaveCount(3);
  for (const article of await articles.all()) {
    const plateLink = article.locator("a.project-plate-link");
    await expect(plateLink).toHaveAttribute("target", "_blank");
    await expect(plateLink).toHaveAttribute("rel", /noopener/);
    await expect(plateLink).toHaveAttribute("rel", /noreferrer/);
    expect(await article.locator(".project-technologies li").count()).toBeLessThanOrEqual(4);
  }

  await expect(page.locator(".project-dashboard .project-plate-cue")).toHaveText("Demo");
  await expect(page.locator(".project-vellura .project-plate-cue")).toHaveText("Demo");
  await expect(page.locator(".project-augma .project-plate-cue")).toHaveText("Vista previa");

  const velluraGatedCluster = page.locator(".project-vellura .project-gated-cluster");
  await expect(velluraGatedCluster.getByRole("link", { name: /Abrir aplicación/ })).toBeVisible();
  await expect(velluraGatedCluster.locator(".project-note")).toHaveText("Requiere iniciar sesión");

  expect(await page.locator("body").evaluate((el) => getComputedStyle(el).backgroundColor)).toBe("rgb(246, 247, 250)");
  expect(await page.locator("#about").evaluate((el) => getComputedStyle(el).backgroundColor)).toBe("rgb(236, 239, 245)");
  expect(await page.locator("#contact").evaluate((el) => getComputedStyle(el).backgroundColor)).toBe("rgb(19, 21, 37)");
  expect(await page.locator("footer").evaluate((el) => getComputedStyle(el).backgroundColor)).toBe("rgb(19, 21, 37)");

  const colophon = page.locator("footer .footer-colophon");
  await expect(colophon).toBeVisible();
  await expect(colophon).toContainText("α Lyrae");

  const themeToggle = page.locator('header [data-control="theme-toggle"]');
  await expect(themeToggle).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

  await themeToggle.click();
  await expect(themeToggle).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  expect((await context.cookies()).find((cookie) => cookie.name === "portfolio-theme")).toMatchObject({
    value: "dark",
    sameSite: "Lax",
    path: "/",
  });
  expect(await page.locator("body").evaluate((el) => getComputedStyle(el).backgroundColor)).toBe("rgb(14, 17, 31)");
  expect(await page.locator("#about").evaluate((el) => getComputedStyle(el).backgroundColor)).toBe("rgb(21, 25, 43)");
  expect(await page.locator("#contact").evaluate((el) => getComputedStyle(el).backgroundColor)).toBe("rgb(9, 11, 21)");
  expect(await page.locator("footer").evaluate((el) => getComputedStyle(el).backgroundColor)).toBe("rgb(9, 11, 21)");

  const reloadedDark = await page.reload();
  expect(await reloadedDark?.text()).toContain('data-theme="dark"');
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await themeToggle.click();
  await expect(themeToggle).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");

  const velluraImg = page.locator(".project-vellura .project-media-img");
  await velluraImg.scrollIntoViewIfNeeded();
  await expect.poll(() => velluraImg.evaluate((node: HTMLImageElement) => node.complete && node.naturalWidth > 0)).toBe(true);

  const augmaCover = page.locator(".project-augma .project-plate-inner");
  await expect(augmaCover).toHaveAttribute("aria-hidden", "true");
  const augmaSvg = augmaCover.locator('[data-brand="augma-logo"]');
  await augmaSvg.scrollIntoViewIfNeeded();
  await expect(augmaSvg).toBeVisible();
  await expect(augmaSvg).toHaveAttribute("viewBox", "0 0 64 64");

  const augmaAssetResponse = await page.request.get("/images/projects/augma-logo.svg");
  expect(augmaAssetResponse.status()).toBe(200);
  expect(augmaAssetResponse.headers()["content-type"]).toContain("image/svg+xml");
  const augmaSvgSource = await augmaAssetResponse.text();
  expect(augmaSvgSource).toContain('viewBox="0 0 64 64"');
  expect(augmaSvgSource).toContain('stroke="currentColor"');
  expect(augmaSvgSource).not.toMatch(/<script|<foreignObject|(?:href|onload)=/i);
});

for (const width of [320, 360, 390, 640]) {
  for (const language of ["es", "en"] as const) {
    test(`compact mobile header stays within its layout budget without overflow at ${width}px (${language})`, async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto(language === "en" ? "/?lang=en" : "/");
      const headerBox = await page.locator("header.site-header").boundingBox();
      expect(headerBox).not.toBeNull();
      expect(headerBox!.height).toBeLessThanOrEqual(width < 360 ? 112 : 68);
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

      const geometry = await page.evaluate(() => {
        const header = document.querySelector("header.site-header")!;
        const headerRect = header.getBoundingClientRect();
        const innerRect = header.querySelector(".site-header-inner")!.getBoundingClientRect();
        const brandRect = header.querySelector(".brand-link")!.getBoundingClientRect();
        const navRect = header.querySelector("nav.site-nav-row")!.getBoundingClientRect();
        const navLinks = Array.from(header.querySelectorAll(".header-nav-link"), (link) => link.getBoundingClientRect());
        const controlsRect = header.querySelector(".header-controls")!.getBoundingClientRect();
        const targets = Array.from(
          header.querySelectorAll("a.brand-link, a.header-nav-link, .header-utility-btn"),
          (control) => {
            const rect = control.getBoundingClientRect();
            return { width: rect.width, height: rect.height };
          },
        );
        return {
          headerRect: { left: headerRect.left, right: headerRect.right, bottom: headerRect.bottom, top: headerRect.top },
          innerRect: { left: innerRect.left, right: innerRect.right, top: innerRect.top, bottom: innerRect.bottom },
          brandRect: { left: brandRect.left, right: brandRect.right, top: brandRect.top, bottom: brandRect.bottom },
          navRect: { left: navRect.left, right: navRect.right, top: navRect.top, bottom: navRect.bottom },
          navLinks: navLinks.map((rect) => ({ left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom })),
          controlsRect: { left: controlsRect.left, right: controlsRect.right, top: controlsRect.top, bottom: controlsRect.bottom },
          targets,
        };
      });

      for (const target of geometry.targets) {
        expect(target.width).toBeGreaterThanOrEqual(44);
        expect(target.height).toBeGreaterThanOrEqual(44);
      }

      if (width < 360) {
        // Intentional compact two-row header: brand + nav on row 1, controls right-aligned on row 2.
        expect((geometry.navRect.top + geometry.navRect.bottom) / 2).toBeCloseTo((geometry.brandRect.top + geometry.brandRect.bottom) / 2, 0);
        expect(geometry.controlsRect.top).toBeGreaterThanOrEqual(geometry.navRect.bottom - 1);
        expect(geometry.navRect.right).toBeLessThanOrEqual(geometry.headerRect.right);
        expect(geometry.controlsRect.right).toBeGreaterThan(geometry.headerRect.left + (geometry.headerRect.right - geometry.headerRect.left) / 2);
        expect(geometry.controlsRect.right).toBeLessThanOrEqual(geometry.headerRect.right);
      } else {
        expect((geometry.navRect.top + geometry.navRect.bottom) / 2).toBeCloseTo((geometry.brandRect.top + geometry.brandRect.bottom) / 2, 0);
        expect((geometry.controlsRect.top + geometry.controlsRect.bottom) / 2).toBeCloseTo((geometry.brandRect.top + geometry.brandRect.bottom) / 2, 0);
        expect(geometry.navRect.right).toBeLessThanOrEqual(geometry.controlsRect.left);
      }

      // Nav links are >=14px and never overlap each other.
      const navLinkOrder = await page.locator(".header-nav-link").evaluateAll((links) =>
        links.map((link) => ({ text: link.textContent?.trim(), size: parseFloat(getComputedStyle(link).fontSize) })),
      );
      for (const link of navLinkOrder) expect(link.size).toBeGreaterThanOrEqual(14);
      for (let i = 1; i < geometry.navLinks.length; i += 1) {
        expect(geometry.navLinks[i].left).toBeGreaterThanOrEqual(geometry.navLinks[i - 1].right);
      }
    });
  }
}

for (const width of [320, 360, 390, 640, 768, 1440]) {
  test(`header brand has no floating underline and active nav underline sits flush on the header rule at ${width}px`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");

    const brandBorder = await page.locator("header .brand-link").evaluate((el) => getComputedStyle(el).borderBottomWidth);
    expect(brandBorder).toBe("0px");
    const brandStroke = await page.locator("header .brand-link .brand-monogram-frame").evaluate((el) => getComputedStyle(el).strokeWidth);
    expect(brandStroke).toBe("3px");

    await page.locator('header nav a[href="#about"]').click();
    await expect.poll(() => page.locator("#about").evaluate((el) => el.getBoundingClientRect().top)).toBeLessThanOrEqual(160);
    await expect(page.locator('header nav a[href="#about"]')).toHaveAttribute("aria-current", "location");

    const alignment = await page.evaluate(() => {
      const header = document.querySelector("header.site-header")!;
      const inner = header.querySelector(".site-header-inner")!;
      const active = header.querySelector(".header-nav-link-active")!;
      const headerRect = header.getBoundingClientRect();
      const innerRect = inner.getBoundingClientRect();
      const activeRect = active.getBoundingClientRect();
      return {
        headerBottom: headerRect.bottom,
        innerBottom: innerRect.bottom,
        navBottom: header.querySelector(".site-nav-row")!.getBoundingClientRect().bottom,
        activeBottom: activeRect.bottom,
        activeBorderColor: getComputedStyle(active).borderBottomColor,
        borderBottomWidth: getComputedStyle(active).borderBottomWidth,
      };
    });
    expect(alignment.borderBottomWidth).toBe("2px");
    expect(alignment.activeBorderColor).not.toBe("rgba(0, 0, 0, 0)");
    if (width >= 360) {
      // The 2px active stroke bottom edge coincides with the header's bottom edge (>=640 the
      // last inline block row ends at the same boundary; 360-639 have no bottom padding).
      expect(Math.abs(alignment.activeBottom - alignment.headerBottom)).toBeLessThanOrEqual(1);
    } else {
      expect(Math.abs(alignment.activeBottom - alignment.navBottom)).toBeLessThanOrEqual(1);
    }
  });
}

for (const width of [390, 1440]) {
  test(`sticky top header tracks active section with scroll-spy and syncs on mount at ${width}px`, async ({ page }) => {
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

    await page.reload();
    await expect(header.locator("nav a[href='#about']")).toHaveAttribute("aria-current", "location");

    const bottom = await page.evaluate(() => document.documentElement.scrollHeight - window.innerHeight);
    await scrollTo(page, bottom);
    await expect(header.locator("nav a[href='#contact']")).toHaveAttribute("aria-current", "location");

    await scrollTo(page, 0);
    await expect(header.locator(".brand-link")).toHaveAttribute("aria-current", "location");
  });
}

test("320px grid keeps focus and visual order brand -> nav -> controls with 8px nav gaps", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 844 });
  await page.goto("/");

  const navGap = await page.locator("header nav.site-nav-row").evaluate((el) => parseFloat(getComputedStyle(el).columnGap));
  expect(navGap).toBeGreaterThanOrEqual(8);

  await page.keyboard.press("Tab");
  await expect(page.locator(".skip-link")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.locator("header .brand-link")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.locator("header nav a[href='#projects']")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.locator("header nav a[href='#about']")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.locator("header nav a[href='#contact']")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.locator('header [data-control="theme-toggle"]')).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.locator('header [data-control="lang-toggle"]')).toBeFocused();
});

test("header theme/lang controls and reduced motion still work after the layout change", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 360, height: 844 });
  await page.goto("/");

  await page.locator('header [data-control="theme-toggle"]').click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.locator('header [data-control="lang-toggle"]').click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator('header [data-control="lang-toggle"]')).toHaveText("ES");
  expect(await page.locator(".header-nav-link-active").count()).toBe(0);

  const navTransition = await page.locator(".header-nav-link").first().evaluate((el) => getComputedStyle(el).transitionDuration);
  expect(navTransition).not.toBe("0s");
});
