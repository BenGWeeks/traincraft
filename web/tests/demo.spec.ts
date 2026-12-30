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
test("sample boards follow the local search without sending the journey", async ({
  page,
}, info) => {
  const requests: string[] = [];
  page.on("request", (r) => {
    if (r.url().includes("/GetDepartureBoard/")) requests.push(r.url());
  });
  await page.goto("/");
  const board = page.getByRole("region", { name: "Sample departures" });
  await expect(board).toContainText("Cambridge · 09:00");
  await expect(board).toContainText("09:25");
  await expect(board).toContainText("Cancelled");
  await expect(board).toContainText("Unknown");
  await board.getByLabel("Sample board date").selectOption("2027-01-07");
  await page.getByLabel("Swap stations").click();
  await page.getByLabel("Depart after").selectOption("16");
  const url = "/api/20220120/GetDepartureBoard/KGX/2027-01-07/16.json";
  await expect(board.getByRole("link")).toHaveAttribute("href", url);
  expect(requests).toEqual([]);
  const data = await page.request.get(url);
  expect(data.headers()["content-type"]).toContain("application/json");
  expect(await data.json()).toMatchObject({
    synthetic: true,
    crs: "KGX",
    generatedAt: "2027-01-07T16:00:00Z",
  });
  expect(
    (
      await page.request.get("/api/20220120/GetDepartureBoard/ZZZ.json")
    ).status(),
  ).toBe(404);
  await page.screenshot({ path: info.outputPath("board.png"), fullPage: true });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});
