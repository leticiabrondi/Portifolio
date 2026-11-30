import { defineConfig, devices } from '@playwright/test';

/* Testes rodam contra o site já construído (npm run build). */
export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: 'http://localhost:4321/Portifolio/',
    trace: 'off',
    ...(process.env.PW_CHROMIUM ? { launchOptions: { executablePath: process.env.PW_CHROMIUM } } : {})
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1366, height: 860 } } },
    { name: 'celular', use: { ...devices['Pixel 7'] } }
  ],
  webServer: {
    command: 'npx astro preview --port 4321',
    url: 'http://localhost:4321/Portifolio/',
    reuseExistingServer: !process.env.CI
  }
});
