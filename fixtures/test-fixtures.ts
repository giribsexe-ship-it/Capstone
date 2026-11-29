import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { RepositoryPage } from '../pages/RepositoryPage';
import { SearchPage } from '../pages/SearchPage';
type MyFixtures = {
 homePage: HomePage;
 repositoryPage: RepositoryPage;
 searchPage: SearchPage;
};
export const test = base.extend<MyFixtures>({
 homePage: async ({ page }, use) => {
 await use(new HomePage(page));
 },
 repositoryPage: async ({ page }, use) => {
 await use(new RepositoryPage(page));
 },
 searchPage: async ({ page }, use) => {
 await use(new SearchPage(page));
 }
});
export { expect };