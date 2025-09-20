import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async goToSignup() {
    await expect(this.page.getByRole('heading', { name: 'Welcome' })).toBeVisible();
    await expect(this.page.getByRole('link', { name: 'Create an Account' })).toBeVisible();
    await this.page.getByRole('link', { name: 'Create an Account' }).click();
  }
}
