import { Page, expect } from '@playwright/test';


export class HomePage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/');
    //await expect(this.page.getByRole('banner').getByRole('link', { name: 'ARY ZAP' })).toBeVisible();
  }

  async clickSignIn() {
    await expect(this.page.getByRole('link', { name: 'Sign in' })).toBeVisible();
    await this.page.getByRole('link', { name: 'Sign in' }).click();
  }
}
