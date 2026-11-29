import { Page, Locator } from '@playwright/test';
export class RepositoryPage {
 readonly page: Page;
 readonly heading: Locator;
 constructor(page: Page) {
 this.page = page;
 this.heading = page.locator('h1').filter({
 hasText: 'playwright'
 });
 }
 async open(): Promise<void> {
 await this.page.goto('/microsoft/playwright');
 }
 async getTitle(): Promise<string> {
 return await this.page.title();
 }
 async getHeadingText(): Promise<string> {
 return await this.heading.first().innerText();
 }
}

//p