import { test, expect } from '@playwright/test';
import { repositories } from '../test-data/repositories';
interface RepositoryResponse {
 id: number;
 name: string;
 full_name: string;
 private: boolean;
 owner: { login: string };
}
test('TC05 - Validate public repository API', async ({ request }) => {
 const response = await request.get(
 `https://api.github.com/repos/${repositories.primary.fullName}`,
 { headers: { Accept: 'application/vnd.github+json' } }
 );
 expect(response.status()).toBe(200);
 const data: RepositoryResponse = await response.json();
 expect(data.name).toBe(repositories.primary.name);
 expect(data.full_name).toBe(repositories.primary.fullName);
 expect(data.owner.login).toBe(repositories.primary.owner);
 expect(data.private).toBe(false);
});