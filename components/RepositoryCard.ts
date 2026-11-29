import { Page, Locator } from '@playwright/test';
export class RepositoryCard {
 readonly page: Page;
 readonly result: Locator;
 constructor(page: Page, owner: string, name: string) {
 this.page = page;
 this.result = page.locator(`a[href="/${owner}/${name}"]`);
 }
 async isVisible(): Promise<boolean> {
 return await this.result.first().isVisible();
 }
 async open(): Promise<void> {
 await this.result.first().click();
 }
}