import { test, expect } from '@playwright/test';
test('TC07 - Intercept API and return mock JSON', async ({ page }) => {
 const mockRepository = {
 name: 'mock-playwright',
 full_name: 'mock-owner/mock-playwright',
 private: false,
 owner: { login: 'mock-owner' }
 };
 await page.route(
 'https://api.github.com/repos/microsoft/playwright',
 async (route) => {
 await route.fulfill({
 status: 200,
 contentType: 'application/json',
 body: JSON.stringify(mockRepository)
 });
 }
 );
 await page.goto(
 'https://api.github.com/repos/microsoft/playwright'
 );
 await expect(page.locator('body')).toContainText('mock-playwright');
});