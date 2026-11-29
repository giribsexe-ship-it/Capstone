import { test, expect } from '../fixtures/test-fixtures';
import { repositories } from '../test-data/repositories';

test('TC06 - Compare UI title with API data',
 async ({ repositoryPage, request }) => {
 await repositoryPage.open();
 const uiTitle = await repositoryPage.getTitle();
 const response = await request.get(
 `https://api.github.com/repos/${repositories.primary.fullName}`
 );
 expect(response.status()).toBe(200);
 const apiData = await response.json();
 expect(uiTitle.toLowerCase()).toContain(
 apiData.full_name.toLowerCase()
 );
 expect(apiData.full_name).toBe(repositories.primary.fullName);
 }
);