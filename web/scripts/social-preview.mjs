// After building the site, run node web/scripts/social-preview.mjs to refresh the site card.
// Add --github to render the 2:1 repository card for GitHub Settings.
import { chromium } from "@playwright/test";
import { fileURLToPath } from "node:url";

const github = process.argv.includes("--github");
const viewport = github
  ? { width: 1280, height: 640 }
  : { width: 1200, height: 630 };
const output = github
  ? "../../assets/github-preview.png"
  : "../public/social-preview.png";

const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport,
    colorScheme: "light",
  });
  await page.route("https://preview.invalid/**", (route) => {
    const path = new URL(route.request().url()).pathname.slice(1);
    return route.fulfill({
      path: fileURLToPath(
        new URL("../out/" + (path || "index.html"), import.meta.url),
      ),
    });
  });
  await page.goto("https://preview.invalid/");
  await page.addStyleTag({
    content: `
    header {padding: 48px 68px 0 !important}
    header > div {font-size: 36px !important}
    nav, .intro div, #why {display: none !important}
    .hero {height: ${viewport.height}px}
    .feature {position: absolute; top: 132px; padding: 0 68px; grid-template-columns: 1.4fr 1fr}
    h1 {font-size: 98px}
    .intro p {font-weight: 550; font-size: 28px; line-height: 1.3; max-width: 326px}
    .ticket {width: 386px; transform: rotate(6deg) translateY(-88px)}
    .landscape {position: absolute; bottom: -99px; width: 100%; z-index: -1}
  `,
  });
  await page.locator(".intro p").evaluate((p) => {
    p.textContent = "A community-built rail app for Great Britain.";
  });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({
    path: fileURLToPath(new URL(output, import.meta.url)),
  });
} finally {
  await browser.close();
}
