export class SearchPage {
  constructor(private page: Page) {}

  async searchAndPlay(show: string) {
    // Click search icon / open search bar
    await this.page.locator('#navbarSupportedContent').getByRole('link').nth(0).click();

    // Type search text
    const searchBox = this.page.getByRole('textbox', { name: 'Search...' });
    await searchBox.fill(show);

    // Submit by pressing Enter
    await searchBox.press('Enter');

    // Click first "Play" link in results
    await this.page.getByRole('link', { name: 'Play' }).first().click();
  }
}
