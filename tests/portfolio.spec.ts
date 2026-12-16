import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const email = "Ryufg.100@gmail.com";
const projects = ["Nattitor Analytics Dashboard", "Vellura"];
const contactStatus = (page: Page) => page.locator("#contact [role='status']");

async function switchToEnglish(page: Page) {
  const languageButton = page.locator("header button[aria-label='Switch to English']:visible");
  await languageButton.click();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
}

test("Spanish SSR, keyboard navigation, projects, OG image and production security headers", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") errors.push(message.text()); });
  page.on("response", (response) => {
    if (response.url().includes("/_next/") && response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
  });

  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  expect(await response?.text()).toContain('<html lang="es"');
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page).toHaveTitle("Freddy Guerra | Desarrollador web");
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName("Freddy Guerra");

  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Saltar al contenido" });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page.locator("main#main-content")).toBeFocused();

  await expect(page.getByText(email, { exact: true })).toBeVisible();
  await expect(page.locator(`a[href="mailto:${email}"]`)).toBeVisible();
  await expect(contactStatus(page)).toHaveText("");

  const articles = page.locator("#projects article");
  await expect(articles).toHaveCount(2);
  for (const name of projects) {
    await expect(articles.getByRole("heading", { name, exact: true })).toBeVisible();
  }
  await expect(page.locator('a[href="#"]')).toHaveCount(0);

  const images = page.locator("#projects img");
  await expect(images).toHaveCount(2);
  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect.poll(() => image.evaluate((node: HTMLImageElement) => node.complete && node.naturalWidth > 0)).toBe(true);
  }

  for (const link of await page.locator('a[target="_blank"]').all()) {
    await expect(link).toHaveAttribute("rel", /noopener/);
    await expect(link).toHaveAttribute("rel", /noreferrer/);
    await expect(link).toHaveAccessibleName(/pestaña nueva/);
  }

  const ogImageUrl = await page.locator('meta[property="og:image"]').getAttribute("content");
  expect(ogImageUrl).toBeTruthy();
  const ogPath = new URL(ogImageUrl!).pathname;
  const ogResponse = await page.request.get(ogPath);
  expect(ogResponse.status()).toBe(200);
  expect(ogResponse.headers()["content-type"]).toContain("image/png");
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");

  const headers = response?.headers() ?? {};
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["strict-transport-security"]).toContain("max-age=63072000");
  expect(headers["x-powered-by"]).toBeUndefined();
  const csp = headers["content-security-policy"];
  expect(csp).toMatch(/nonce-/);
  expect(csp).toMatch(/frame-ancestors\s+'none'/);
  const scriptPolicy = csp.split(";").find((directive) => directive.trim().startsWith("script-src"));
  expect(scriptPolicy).not.toMatch(/unsafe-inline|unsafe-eval/);

  const secondResponse = await page.request.get("/");
  expect(secondResponse.headers()["content-security-policy"]).not.toBe(csp);
  expect(errors).toEqual([]);
});

test("URL-addressable English SSR and cookie persistence", async ({ page, context }) => {
  const enResponse = await page.goto("/?lang=en");
  expect(enResponse?.status()).toBe(200);
  expect(await enResponse?.text()).toContain('<html lang="en"');
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page).toHaveTitle("Freddy Guerra | Web Developer");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /web developer/i);
  expect((await context.cookies()).find((cookie) => cookie.name === "portfolio-lang")).toMatchObject({
    value: "en",
    sameSite: "Lax",
    path: "/",
  });

  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.locator("header button[aria-label='Cambiar a español']:visible").click();
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
});

test("language toggle stays clickable after scrolling without focus workaround", async ({ page, context }) => {
  await page.goto("/");
  await page.evaluate(() => window.scrollTo({ top: 900, behavior: "instant" }));
  await switchToEnglish(page);
  expect((await context.cookies()).find((cookie) => cookie.name === "portfolio-lang")).toMatchObject({
    value: "en",
    sameSite: "Lax",
    path: "/",
  });
  await expect(page.getByRole("link", { name: /GitHub/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /LinkedIn/ })).toBeVisible();
  const reloaded = await page.reload();
  expect(await reloaded?.text()).toContain('<html lang="en"');
});

for (const language of ["es", "en"] as const) {
  test(`clipboard success, fallback and failure feedback (${language})`, async ({ page }) => {
    await page.goto(language === "en" ? "/?lang=en" : "/");
    const copy = page.getByRole("button", { name: language === "es" ? "Copiar correo" : "Copy email", exact: true });
    const successLabel = language === "es" ? "Correo copiado" : "Email copied";
    const statusSuccess = language === "es" ? "Correo copiado al portapapeles." : "Email copied to clipboard.";
    const failure = language === "es"
      ? "No se pudo copiar. Podés seleccionar la dirección o abrir tu app de correo."
      : "Could not copy. Select the address or open your email app.";

    await page.evaluate(() => Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: { writeText: async (text: string) => { document.documentElement.dataset.copied = text; } },
    }));
    await copy.click();
    await expect(contactStatus(page)).toHaveText(statusSuccess);
    await expect(page.getByRole("button", { name: successLabel, exact: true })).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("data-copied", email);

    await page.evaluate(() => {
      Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async () => { throw new Error("blocked"); } } });
      document.execCommand = () => true;
    });
    await page.getByRole("button", { name: new RegExp(language === "es" ? "Copiar correo|Correo copiado" : "Copy email|Email copied") }).click();
    await expect(contactStatus(page)).toHaveText(statusSuccess);

    await page.evaluate(() => { document.execCommand = () => false; });
    await page.getByRole("button", { name: new RegExp(language === "es" ? "Copiar correo|Correo copiado" : "Copy email|Email copied") }).click();
    await expect(contactStatus(page)).toHaveText(failure);
    await expect(page.getByText(email, { exact: true })).toBeVisible();
    await expect(page.locator("textarea")).toHaveCount(0);

    await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { configurable: true, value: undefined }));
    await copy.click();
    await expect(contactStatus(page)).toHaveText(failure);

    await page.evaluate(() => { document.execCommand = () => true; });
    await copy.click();
    await expect(contactStatus(page)).toHaveText(statusSuccess);
    await expect(contactStatus(page)).toHaveText("", { timeout: 4_000 });
  });
}

test("pending clipboard requests sync accessible button label without trapping focus", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => {
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: () => {
          const root = document.documentElement;
          root.dataset.copyCalls = String(Number(root.dataset.copyCalls ?? "0") + 1);
          return new Promise<void>((resolve) => document.addEventListener("finish-copy", () => resolve(), { once: true }));
        },
      },
    });
  });

  const copy = page.getByRole("button", { name: "Copiar correo", exact: true });
  await copy.focus();
  await page.keyboard.press("Enter");

  const copyingButton = page.getByRole("button", { name: "Copiando…", exact: true });
  await expect(copyingButton).toHaveAttribute("aria-disabled", "true");
  await expect(copyingButton).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("html")).toHaveAttribute("data-copy-calls", "1");

  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Enviar correo", exact: true })).toBeFocused();

  await page.evaluate(() => document.dispatchEvent(new Event("finish-copy")));
  await expect(contactStatus(page)).toHaveText("Correo copiado al portapapeles.");
  const copiedButton = page.getByRole("button", { name: "Correo copiado", exact: true });
  await expect(copiedButton).toHaveAttribute("aria-disabled", "false");
});

test("invalid language cookie, crawler metadata and missing route", async ({ page, context, baseURL }) => {
  await context.addCookies([{ name: "portfolio-lang", value: "fr", url: baseURL! }]);
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");

  const robots = await page.request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain("Sitemap: https://nattitor-portfolio.vercel.app/sitemap.xml");

  const sitemap = await page.request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).toContain("<loc>https://nattitor-portfolio.vercel.app</loc>");
  expect((await page.request.get("/no-such-page")).status()).toBe(404);
});

for (const width of [320, 390, 768, 1440]) {
  for (const language of ["es", "en"] as const) {
    test(`responsive layout, >=12px typography and touch targets at ${width}px (${language})`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(language === "en" ? "/?lang=en" : "/");

      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

      const minFontSize = await page.evaluate(() => {
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let smallest = Infinity;
        let node = walker.nextNode();
        while (node) {
          if (node.textContent?.trim() && node.parentElement) {
            const el = node.parentElement;
            const style = getComputedStyle(el);
            const rect = el.getBoundingClientRect();
            if (style.display !== "none" && style.visibility !== "hidden" && rect.width > 1 && rect.height > 1 && !el.closest(".sr-only")) {
              const size = parseFloat(style.fontSize);
              if (size < smallest) smallest = size;
            }
          }
          node = walker.nextNode();
        }
        return smallest;
      });
      expect(minFontSize).toBeGreaterThanOrEqual(12);

      for (const control of await page.locator("button:visible, a[href]:not(.skip-link):visible").all()) {
        const box = await control.boundingBox();
        expect(box?.height).toBeGreaterThanOrEqual(44);
        expect(box?.width).toBeGreaterThanOrEqual(44);
      }

      if (width === 390 || width === 1440) {
        const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
        expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
      }
    });
  }
}

test("200% text scaling maintains zero horizontal overflow on mobile and desktop", async ({ page }) => {
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.evaluate(() => { document.documentElement.style.fontSize = "32px"; });
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test("reduced motion keeps scroll-behavior auto and suppresses spatial motion without breaking state transitions", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(await page.locator("html").evaluate((node) => getComputedStyle(node).scrollBehavior)).toBe("auto");
  await expect(page.locator(".hero-divider-accent")).toHaveCSS("animation-name", "none");
  expect(await page.locator(".button-primary").first().evaluate((node) => getComputedStyle(node).transitionDuration)).not.toBe("0s");
  await page.locator(".project-dashboard").hover();
  await expect(page.locator(".project-dashboard img")).toHaveCSS("transform", "none");
});
