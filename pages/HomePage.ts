import { Page } from '@playwright/test';
export class HomePage {
 readonly page: Page;
 constructor(page: Page) {
 this.page = page;
 }
 async open(): Promise<void> {
 await this.page.goto('/');
 }
 async getTitle(): Promise<string> {
 return await this.page.title();
 }
}