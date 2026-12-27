import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4186'
export default defineConfig({
  testDir: './tests',
  reporter: 'list',
  use: {
    baseURL,
    reducedMotion: 'reduce',
    channel: process.env.PLAYWRIGHT_CHANNEL || 'chrome',
    viewport: { width: 1440, height: 900 },
  },
  webServer: {
    command: 'npm run build && npm run preview -- --host 127.0.0.1 --port 4186 --strictPort',
    url: baseURL,
  },
})
