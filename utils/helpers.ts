import { Page } from '@playwright/test';

export async function generateRandomEmail() {
  return `testuser${Date.now()}@example.com`;
}

export async function takeScreenshot(page: Page, name: string) {
  await page.screenshot({ path: `screenshots/${name}-${Date.now()}.png` });
}