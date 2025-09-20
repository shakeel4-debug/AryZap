import { Page, expect } from '@playwright/test';

export class PreferencesPage {
  constructor(private page: Page) {}

  async selectGenderAndAge() {
    await expect(this.page.getByRole('heading', { name: 'Your taste, your rules. Help' })).toBeVisible();
    await this.page.getByRole('button', { name: 'Male', exact: true }).click();
    await this.page.getByRole('button', { name: '-44' }).click();
    await this.page.getByRole('button', { name: 'Next' }).click();
  }

  async selectGenres() {
    await expect(this.page.getByRole('heading', { name: 'Which genres make your' })).toBeVisible();
    await this.page.getByRole('button', { name: 'Romance' }).click();
    await this.page.getByRole('button', { name: 'TV Shows' }).click();
    await this.page.getByRole('button', { name: 'Telefilms' }).click();
    await this.page.getByRole('button', { name: 'Next' }).click();
  }
}
