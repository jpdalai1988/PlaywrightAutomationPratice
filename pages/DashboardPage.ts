import { Page, Locator } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly profileIcon: Locator;

  constructor(page: Page) {
    this.page = page;
    this.profileIcon = page.locator('#profileIcon');
  }

  async isLoaded() {
    await this.profileIcon.waitFor({ state: 'visible' });
  }
}
