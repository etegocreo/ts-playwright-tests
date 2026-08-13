import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class AccountPage extends BasePage {
  private readonly accountCreatedHeading: Locator;
  private readonly accountDeletedHeading: Locator;
  private readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);

    this.accountCreatedHeading = page.locator('h2[data-qa="account-created"]');
    this.accountDeletedHeading = page.locator('h2[data-qa="account-deleted"]');
    this.continueButton = page.locator('a[data-qa="continue-button"]');
  }

  async expectAccountCreated(): Promise<void> {
    await expect(this.accountCreatedHeading).toHaveText('Account Created!');
  }

  async expectAccountDeleted(): Promise<void> {
    await expect(this.accountDeletedHeading).toHaveText('Account Deleted!');
  }

  async clickContinue(): Promise<void> {
    await this.continueButton.click();
  }
}
