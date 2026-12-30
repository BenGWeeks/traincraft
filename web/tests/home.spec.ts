import { test, expect } from "@playwright/test";
test("invites visitors to the public repository", async ({ page }, info) => {
  await page.goto("/");
  await expect(page.getByText(/Bitcoin only at launch/)).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "of our own",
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
