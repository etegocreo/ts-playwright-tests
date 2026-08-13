import { Page } from '@playwright/test';

export abstract class BasePage {
  constructor(protected readonly page: Page) {}

  async blockAds(): Promise<void> {
    const adPatterns = [
      '**/*googlesyndication.com/**',
      '**/*doubleclick.net/**',
      '**/*googletagservices.com/**',
      '**/*google-analytics.com/**',
      '**/*adservice.google.*/**',
    ];

    for (const pattern of adPatterns) {
      await this.page.route(pattern, (route) => route.abort());
    }
  }
}
