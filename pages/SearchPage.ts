import { Page } from '@playwright/test';
import { RepositoryCard } from '../components/RepositoryCard';
export class SearchPage {
 readonly page: Page;
 readonly repositoryCard: RepositoryCard;
 constructor(page: Page) {
 this.page = page;
 this.repositoryCard = new RepositoryCard(
 page, 'microsoft', 'playwright'
 );
 }
 async searchRepository(): Promise<void> {
 await this.page.goto(
 '/search?q=microsoft%2Fplaywright&type=repositories'
 );
}
}