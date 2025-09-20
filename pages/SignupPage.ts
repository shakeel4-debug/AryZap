import { Page, expect } from '@playwright/test';

export class SignupPage {
  constructor(private page: Page) {}

  async createAccount(email: string, password: string) {
    await expect(this.page.getByText('Already have an account? Login')).toBeVisible();
    await this.page.getByRole('textbox', { name: 'Enter Email' }).fill(email);
    await this.page.getByRole('button', { name: 'Get Started' }).click();

    await this.page.getByRole('textbox', { name: 'Add a password' }).fill(password);
    await this.page.getByRole('textbox', { name: 'Re-enter password' }).fill(password);
    await this.page.getByRole('button', { name: 'Next' }).click();

    await this.page.getByRole('checkbox', { name: 'By checking the box you agree' }).check();
    await this.page.getByRole('button', { name: 'Next' }).click();
  }
}
