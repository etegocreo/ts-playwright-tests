import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class LoginPage extends BasePage {
  private readonly newUserSignupHeading: Locator;
  private readonly nameInput: Locator;
  private readonly emailInput: Locator;
  private readonly signupButton: Locator;

  constructor(page: Page) {
    super(page);

    this.newUserSignupHeading = page.locator('.signup-form h2');
    this.nameInput = page.locator('input[data-qa="signup-name"]');
    this.emailInput = page.locator('input[data-qa="signup-email"]');
    this.signupButton = page.locator('button[data-qa="signup-button"]');
  }

  async expectNewUserSignupVisible(): Promise<void> {
    await expect(this.newUserSignupHeading).toHaveText('New User Signup!');
  }

  async signup(name: string, email: string): Promise<void> {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.signupButton.click();
  }
}
