import { defineConfig, devices } from '@playwright/test';

// Checks the built Storybook (storybook-static/). Run `pnpm build-storybook` first; CI does.
export default defineConfig({
  testDir: 'e2e',
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: 'http://127.0.0.1:6106', trace: 'off' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: {
    command:
      'pnpm exec vite preview --outDir storybook-static --host 127.0.0.1 --port 6106 --strictPort',
    url: 'http://127.0.0.1:6106',
    reuseExistingServer: !process.env.CI
  }
});
