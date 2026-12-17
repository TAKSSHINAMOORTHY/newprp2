import { defineConfig } from "@playwright/test";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const baseURL = "http://127.0.0.1:4198";
export default defineConfig({
  testDir: "tests",
  workers: 1,
  timeout: 75000,
  expect: { timeout: 15000 },
  use: {
    channel: "chrome",
    baseURL,
    launchOptions: { args: ["--enable-unsafe-swiftshader"] },
  },
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4198 --strictPort",
    url: baseURL,
    env: {
      LANTERN_DIR: mkdtempSync(join(tmpdir(), "planet-test-")),
      UPSTASH_REDIS_REST_URL: "",
      UPSTASH_REDIS_REST_TOKEN: "",
    },
  },
});
