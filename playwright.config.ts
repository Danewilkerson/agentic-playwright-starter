import { defineConfig, devices, type Project } from '@playwright/test';

import { authStatePath } from './src/config/auth-state';
import { baseUrl, usesSampleApp } from './src/config/env';

const isCi = Boolean(process.env['CI']);

/*
 * Some sandboxed shells inject PLAYWRIGHT_BROWSERS_PATH pointing at a cache
 * that has no browsers. Drop it so launch uses the normal install location.
 */
if (process.env['PLAYWRIGHT_BROWSERS_PATH']?.includes('cursor-sandbox-cache')) {
  delete process.env['PLAYWRIGHT_BROWSERS_PATH'];
}

const baseURL = baseUrl();

const browsers = [
  { name: 'chromium', device: devices['Desktop Chrome'] },
  { name: 'firefox', device: devices['Desktop Firefox'] },
  { name: 'webkit', device: devices['Desktop Safari'] },
] as const;

function uiProjects(): Project[] {
  return browsers.map(({ name, device }) => ({
    name,
    testDir: './tests',
    testIgnore: ['**/auth/**', '**/api/**'],
    dependencies: ['setup'],
    use: {
      ...device,
      baseURL,
      storageState: authStatePath,
    },
  }));
}

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  workers: isCi ? 2 : '50%',
  retries: isCi ? 1 : 0,
  forbidOnly: isCi,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  outputDir: './test-results',
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html', open: 'never' }],
  ],
  use: {
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
    ignoreHTTPSErrors: true,
  },
  ...(usesSampleApp()
    ? {
        webServer: {
          command: 'node scripts/sample-server.mjs',
          url: baseURL,
          reuseExistingServer: !isCi,
        },
      }
    : {}),
  projects: [
    {
      name: 'setup',
      testMatch: /auth\/auth\.setup\.ts/,
      use: { ...devices['Desktop Chrome'], baseURL },
    },
    ...uiProjects(),
    {
      name: 'api',
      testDir: './tests/api',
      use: { baseURL },
    },
  ],
});
