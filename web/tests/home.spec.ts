import { test, expect } from "@playwright/test";

test("offers the journey demo in the header at every screen size", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  const demo = page.locator("header").getByRole("link", { name: "Try demo" });
  await expect(demo).toHaveAttribute("href", "https://demo.thetraincraft.com");
  for (const width of [320, 375, 380, 390, 499, 500, 640, 1024, 1440]) {
    await page.setViewportSize({ width, height: 680 });
    await expect(demo).toBeInViewport({ ratio: 1 });
    await expect(page.getByRole("switch")).toBeInViewport({ ratio: 1 });
    await expect(page.getByRole("link", { name: "For agents" })).toBeVisible();
  }
});

test("invites visitors to the public repository", async ({ page }, info) => {
  await page.goto("/");
  await expect(
    page.getByRole("link", { name: "Try the interactive demo" }),
  ).toHaveAttribute("href", "https://demo.thetraincraft.com");
  await expect(
    page.getByRole("link", { name: "Download the Android APK" }),
  ).toHaveAttribute(
    "href",
    "https://demo.thetraincraft.com/traincraft-demo.apk",
  );
  await expect(page.getByText(/Bitcoin only at launch/)).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    /No tender\s*required\./,
  );
  await expect(page.getByRole("link", { name: /GitHub/ })).toHaveAttribute(
    "href",
    "https://github.com/BenGWeeks/traincraft",
  );
  await expect(
    page.getByRole("link", { name: "Share a journey" }),
  ).toHaveAttribute(
    "href",
    "https://github.com/BenGWeeks/traincraft/issues/new?template=feature.md",
  );
  await expect(
    page.getByRole("link", { name: "pick a feature" }),
  ).toHaveAttribute(
    "href",
    "https://github.com/BenGWeeks/traincraft/issues?labels=ready",
  );
  await expect(page.locator("img[src='/github.svg']")).toHaveJSProperty(
    "complete",
    true,
  );
  expect(
    await page
      .locator("img[src='/github.svg']")
      .evaluate((el) => (el as HTMLImageElement).naturalWidth),
  ).toBeGreaterThan(0);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.screenshot({ path: info.outputPath("home.png"), fullPage: true });
});

test("explains the project and its limits", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Why we started" }).click();
  await expect(page.locator("#why")).toContainText(
    "£804 million including VAT",
  );
  await expect(page.locator("#why")).toContainText("taxpayer funding");
  await expect(page.locator("#why")).toContainText("stop before payment");
  await expect(page.locator("#why")).toContainText("does not sell tickets yet");
  await page.getByRole("link", { name: "For agents" }).click();
  await expect(page.locator("body")).toContainText("no public booking API");
});

test("sets out the five project principles in the approach section", async ({
  page,
}, info) => {
  await page.goto("/#approach");
  const approach = page.getByRole("region", { name: "Our approach" });
  await expect(approach.getByRole("listitem")).toHaveCount(5);
  await expect(approach.getByRole("heading", { level: 3 })).toHaveText([
    "Open source",
    "Privacy-first",
    "Decentralised",
    "Independent",
    "Sound money",
  ]);
  await expect(approach).toContainText("searches stay on your device");
  await expect(approach).toContainText("run your own copy");
  await expect(approach).toContainText(
    "alternative to government-issued money",
  );
  await page
    .locator("#why")
    .screenshot({ path: info.outputPath("approach.png") });
});

test("serves the same agent guide at both text addresses", async ({
  request,
}) => {
  const guide = await request.get("/llms.txt");
  const alias = await request.get("/llm.txt");
  expect(guide.status()).toBe(200);
  expect(alias.status()).toBe(200);
  expect(alias.headers()["content-type"]).toContain("text/plain");
  const text = await guide.text();
  expect(await alias.text()).toBe(text);
  expect(text).toContain("https://www.thetraincraft.com/#approach");
  expect(text).toContain("https://demo.thetraincraft.com/traincraft-demo.apk");
  expect(text).toContain("no public booking API");
  for (const prefix of ["[FEATURE]", "[BUG]", "[ENHANCEMENT]"]) {
    expect(text).toContain(prefix);
  }
});

test("keeps the illustration in proportion as the screen changes", async ({
  page,
}) => {
  await page.goto("/");
  const landscape = page.locator(".landscape");
  await expect(landscape).toHaveCSS("background-size", "cover");
  const svg = await page.request.get("/hills.svg");
  expect(await svg.text()).toContain('preserveAspectRatio="xMidYMax meet"');
  for (const width of [320, 390, 768, 1024, 1366, 1920, 2560]) {
    await page.setViewportSize({ width, height: 900 });
    const box = await landscape.boundingBox();
    expect(box?.width).toBe(width);
    if (width > 850) expect(box?.height).toBeCloseTo((width * 375) / 1000, 0);
  }
});

test("provides a branded share card and accessible app icons", async ({
  page,
}) => {
  await page.goto("/");
  const image = "https://thetraincraft.com/social-preview.png";
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    image,
  );
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
    "content",
    image,
  );
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    "content",
    "summary_large_image",
  );
  const dimensions = await page.evaluate(async (path) => {
    const card = new Image();
    card.src = path;
    await card.decode();
    return [card.naturalWidth, card.naturalHeight];
  }, new URL(image).pathname);
  expect(dimensions).toEqual([1200, 630]);
  for (const path of ["/mark.svg", "/favicon.ico", "/apple-touch-icon.png"]) {
    await expect(
      page.locator('link[rel$="icon"][href="' + path + '"]'),
    ).toHaveCount(1);
    expect((await page.request.get(path)).status()).toBe(200);
  }
});

test("switches the scene by keyboard and remembers the choice", async ({
  page,
}, info) => {
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await page.goto("/");
  const toggle = page.getByRole("switch", { name: "Dark mode" });
  await expect(toggle).not.toBeChecked();
  await expect(page.locator(".landscape")).toHaveCSS("color-scheme", "light");
  await toggle.press("Space");
  await expect(toggle).toBeChecked();
  await expect(page.locator(".landscape")).toHaveCSS("color-scheme", "dark");
  await page.reload();
  await expect(toggle).toBeChecked();
  await expect(page.locator(".hero")).toHaveCSS(
    "background-image",
    /stars\.svg/,
  );
  await page.screenshot({ path: info.outputPath("night.png"), fullPage: true });
  await toggle.click();
  await expect(toggle).not.toBeChecked();
  await expect(page.locator(".landscape")).toHaveCSS("color-scheme", "light");
});

test("follows a dark system preference and works with storage blocked", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.addInitScript(() =>
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("Blocked");
      },
    }),
  );
  await page.goto("/");
  const toggle = page.getByRole("switch", { name: "Dark mode" });
  await expect(toggle).toBeChecked();
  await expect(page.locator(".landscape")).toHaveCSS("color-scheme", "dark");
  await toggle.click();
  await expect(page.locator(".landscape")).toHaveCSS("color-scheme", "light");
  await page.setViewportSize({ width: 320, height: 680 });
  await expect(toggle).toBeInViewport({ ratio: 1 });
  expect(
    await page
      .locator("header")
      .evaluate((header) => header.scrollWidth <= header.clientWidth),
  ).toBe(true);
});
