import { test, expect } from "@playwright/test";
test("invites visitors to the public repository", async ({ page }, info) => {
  await page.goto("/");
  await expect(page.getByText(/Bitcoin only at launch/)).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    /No tender\s*required\./,
  );
  await expect(page.getByRole("link", { name: /GitHub/ })).toHaveAttribute(
    "href",
    "https://github.com/BenGWeeks/traincraft",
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
  await expect(page.locator("#why")).toContainText("government funding");
  await page.getByRole("link", { name: "For agents" }).click();
  await expect(page.locator("body")).toContainText("no public booking API");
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
