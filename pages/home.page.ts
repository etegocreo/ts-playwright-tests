import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class HomePage extends BasePage {
  private readonly slider: Locator;
  private readonly signupLoginLink: Locator;
  private readonly loggedInAs: Locator;
  private readonly deleteAccountLink: Locator;
  private readonly contactUsLink: Locator;

  constructor(page: Page) {
    super(page);

    this.slider = page.locator('#slider-carousel');
    this.signupLoginLink = page.locator('a[href="/login"]');
    this.loggedInAs = page.locator('a:has-text("Logged in as")');
    this.deleteAccountLink = page.locator('a[href="/delete_account"]');
    this.contactUsLink = page.locator('a[href="/contact_us"]');
  }

  async open(): Promise<void> {
    await this.blockAds();
    await this.page.goto('/');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.slider).toBeVisible();
    await expect(this.page).toHaveTitle(/Automation Exercise/);
  }

  async goToSignupLogin(): Promise<void> {
    await this.signupLoginLink.click();
  }

  async expectLoggedInAs(userName: string): Promise<void> {
    await expect(this.loggedInAs).toHaveText(`Logged in as ${userName}`);
  }

  async deleteAccount(): Promise<void> {
    await this.deleteAccountLink.click();
  }

  async goToContactUsPage(): Promise<void> {
    await this.contactUsLink.click();
    await this.page.waitForLoadState('load');
  }
}
