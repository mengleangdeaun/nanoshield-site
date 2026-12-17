import { defineConfig, devices } from "@playwright/test";

const PORT = 3123;

// Runs against the production build (`npm run test:e2e` builds first).
export default defineConfig({
  testDir: "e2e",
  fullyParallel: true,
  reporter: "list",
  use: { baseURL: `http://localhost:${PORT}` },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    command: `npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}/en/faq`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
