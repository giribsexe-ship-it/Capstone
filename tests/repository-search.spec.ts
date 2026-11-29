import { test, expect } from '../fixtures/test-fixtures';
import { repositories } from '../test-data/repositories';
test.describe('Repository Search', () => {
 test('TC03 - Search result is visible', async ({ searchPage }) => {
 await searchPage.searchRepository();
 await expect(
 searchPage.repositoryCard.result.first()
 ).toBeVisible();
 });
 test('TC04 - Open the repository', async ({ repositoryPage, page }) => {
 await repositoryPage.open();
 await expect(page).toHaveURL(repositories.primary.url);
 });
});