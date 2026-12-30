import { test, expect } from "@playwright/test";
test("compare sample fares and complete a simulated trip", async ({
  page,
}, info) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Plan a journey",
  );
  await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
    "href",
    "https://demo.thetraincraft.com/",
  );
  await page.screenshot({ path: info.outputPath("start.png"), fullPage: true });
  await page.getByLabel("Passengers").selectOption("2");
  await page.getByText("Find trains").click();
  await page.getByText("09:32 – 10:47").click();
  await expect(page.getByText(/12 min transfer/)).toBeVisible();
  await page.getByText(/Flexible ·/).click();
  await page.screenshot({ path: info.outputPath("fares.png"), fullPage: true });
  await page.getByText("Review trip · £43.00").click();
  await expect(page.getByText(/43,000 sats/)).toBeVisible();
  await page.getByText("Simulate payment", { exact: true }).click();
  await expect(page.getByText(/still pending/)).toBeVisible();
  await page.getByText("Simulate ticket issuance").click();
  await expect(page.getByText(/Not valid for travel/)).toBeVisible();
  await page.getByText("Start again").click();
  await expect(page.getByLabel("Passengers")).toHaveValue("2");
});
test("reverse, validate stations and recover from failures", async ({
  page,
}, info) => {
  await page.goto("/");
  await page.getByRole("switch").click();
  await page.getByLabel("Swap stations").click();
  await expect(page.getByRole("combobox", { name: "From" })).toHaveValue("KGX");
  await page
    .getByRole("combobox", { name: "To", exact: true })
    .selectOption("KGX");
  await expect(page.getByText("Choose two different stations.")).toBeVisible();
  await expect(page.getByText("Find trains")).toBeDisabled();
  await page
    .getByRole("combobox", { name: "To", exact: true })
    .selectOption("SVG");
  await page.screenshot({ path: info.outputPath("night.png"), fullPage: true });
  await page.getByText("Find trains").click();
  await page.getByText(/Review trip/).click();
  await page.getByText("Simulate an expired quote").click();
  await page.getByRole("button", { name: "Choose a new quote" }).click();
  await page.getByText(/Review trip/).click();
  await page.getByText("Simulate payment", { exact: true }).click();
  await page.getByText("Simulate failed issuance").click();
  await expect(page.getByText(/Do not pay again/)).toBeVisible();
  await expect(page.getByText("Simulate payment", { exact: true })).toHaveCount(
    0,
  );
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});
