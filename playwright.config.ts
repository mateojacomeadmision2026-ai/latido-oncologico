import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  timeout: 60_000,
  expect: {
    timeout: 10_000,
  },
  fullyParallel: false,
  retries: 0,
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:4174/latido-oncologico/',
    locale: 'es-EC',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'webkit-ipad',
      use: {
        browserName: 'webkit',
        viewport: { width: 1180, height: 820 },
        hasTouch: true,
        isMobile: false,
      },
    },
    {
      name: 'chromium-ipad',
      use: {
        browserName: 'chromium',
        viewport: { width: 1180, height: 820 },
        hasTouch: true,
      },
    },
  ],
  webServer: {
    command: 'npx vite preview --host 127.0.0.1 --port 4174 --strictPort',
    url: 'http://127.0.0.1:4174/latido-oncologico/',
    reuseExistingServer: false,
    timeout: 30_000,
  },
})
