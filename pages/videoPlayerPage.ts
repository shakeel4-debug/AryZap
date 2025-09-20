import { Page, expect } from '@playwright/test';
import { BasePage } from './basePage';

export class VideoPlayerPage extends BasePage {
  readonly videoPlayer: Locator;
  readonly playButton: Locator;
  readonly pauseButton: Locator;
  readonly videoTitle: Locator;

  constructor(page: Page) {
    super(page);
    this.videoPlayer = page.locator('video');
    this.playButton = page.locator('.play-button');
    this.pauseButton = page.locator('.pause-button');
    this.videoTitle = page.locator('.video-title');
  }

  async playVideo() {
    await this.playButton.click();
  }

  async verifyVideoIsPlaying() {
    await expect(this.pauseButton).toBeVisible({ timeout: 10000 });
    await expect(this.videoPlayer).toBeVisible();
  }

  async getVideoTitle() {
    return await this.videoTitle.textContent();
  }
}