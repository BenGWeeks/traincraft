import { defineConfig } from "@playwright/test";
const demo = process.env.TRAINCRAFT_DEMO === "1";
export default defineConfig({
  testDir: "./tests",
  testMatch: demo ? "demo.spec.ts" : "home.spec.ts",
  use: { baseURL: "http://127.0.0.1:3498" },
  webServer: {
    command: `python3 -m http.server 3498 --bind 127.0.0.1 --directory ${demo ? "out-demo" : "out"}`,
    url: "http://127.0.0.1:3498",
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    { name: "phone", use: { viewport: { width: 390, height: 844 } } },
  ],
});
