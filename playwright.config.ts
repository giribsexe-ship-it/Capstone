//playwright.config.ts
import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
 testDir: './tests',
 fullyParallel: true,
 forbidOnly: !!process.env.CI,
 retries: process.env.CI ? 1 : 0,
 workers: process.env.CI ? 2 : undefined,
 reporter: [
 ['list'],
 ['html', { open: 'never' }]
 ],
 use: {
 baseURL: 'https://github.com',
 trace: 'on',
 screenshot: 'on',
 video: 'on'
 },
 projects: [{
 name: 'chromium',
 use: { ...devices['Desktop Chrome'] }
 }]
});