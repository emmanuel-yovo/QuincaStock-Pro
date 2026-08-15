import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 30000,
  expect: {
    timeout: 5000,
  },
  fullyParallel: false, // Electron tests often share SQLite, better to run sequentially or isolate DB
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: 1, // Strict sequential for SQLite concurrency
  reporter: 'html',
  use: {
    trace: 'on-first-retry',
  },
});
