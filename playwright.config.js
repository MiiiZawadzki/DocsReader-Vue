import { defineConfig } from '@playwright/test'

const PORT = 4173

// Screenshots depend on the browser build and system fonts, so their baselines
// are only valid in the Playwright container (see README).
export default defineConfig({
  testDir: './e2e',
  outputDir: './test-results',
  snapshotPathTemplate: '{testDir}/__screenshots__/{projectName}/{arg}{ext}',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI
    ? [['github'], ['html', { open: 'never' }]]
    : [['list'], ['html', { open: 'never' }]],
  // The default threshold (0.2) can't tell the app's light greys apart, so a
  // changed border or shadow would pass.
  expect: { toHaveScreenshot: { threshold: 0.02 } },
  use: {
    baseURL: `http://localhost:${PORT}`,
    locale: 'en-GB',
    timezoneId: 'Europe/Warsaw',
    trace: 'retain-on-failure',
  },
  // The app scrolls inside its own container, so a full-page screenshot would
  // stop at the viewport. Tall viewports capture whole views instead.
  projects: [
    {
      name: 'desktop',
      use: { browserName: 'chromium', viewport: { width: 1440, height: 1500 } },
    },
    {
      name: 'mobile',
      testMatch: 'visual.spec.js',
      use: {
        browserName: 'chromium',
        viewport: { width: 390, height: 1700 },
        hasTouch: true,
      },
    },
  ],
  webServer: {
    command: `npx vite build --outDir .e2e-dist && npx vite preview --outDir .e2e-dist --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    // An empty API URL keeps requests on the page's origin, where the tests
    // intercept them. Nothing reaches a real backend.
    env: {
      VITE_API_URL: '',
      VITE_REVERB_APP_KEY: 'e2e-key',
      VITE_REVERB_HOST: 'localhost',
      VITE_REVERB_PORT: '6001',
      VITE_REVERB_SCHEME: 'http',
    },
  },
})
