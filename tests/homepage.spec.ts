import { test, expect } from '../fixtures/test-fixtures';

test.describe('GitHub Homepage', () => {
 test.beforeEach(async ({ homePage }) => {
 await homePage.open();
 });

 test.afterEach(async () => {
 console.log('Homepage test completed');
 });

 test('TC01 - Homepage title contains GitHub', async ({ homePage }) => {
 const title = await homePage.getTitle();
 expect(title).toContain('GitHub');
 });

 test('TC02 - Homepage URL is correct', async ({ page }) => {
    await expect(page).toHaveURL('https://github.com/');
 });
});