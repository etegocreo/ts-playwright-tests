import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './base.page';

export class ContactUsPage extends BasePage {
    private readonly getInTouchTitle: Locator;
    private readonly nameInput: Locator;
    private readonly emailInput: Locator;
    private readonly subjectInput: Locator;
    private readonly messageInput: Locator;
    private readonly fileInput: Locator;
    private readonly submitButton: Locator;
    private readonly successMessage: Locator;
    private readonly homeButton: Locator;

    constructor(page: Page) {
        super(page);

        this.getInTouchTitle = page.locator('.contact-form h2');
        this.nameInput = page.locator('input[data-qa="name"]');
        this.emailInput = page.locator('input[data-qa="email"]');
        this.subjectInput = page.locator('input[data-qa="subject"]');
        this.messageInput = page.locator('textarea[data-qa="message"]');
        this.fileInput = page.locator('input[name="upload_file"]');
        this.submitButton = page.locator('input[data-qa="submit-button"]');
        this.successMessage = page.locator('.status.alert-success');
        this.homeButton = page.locator('.btn.btn-success');
    }

    async expectGetInTouchVisible(): Promise<void> {
        await expect(this.getInTouchTitle).toHaveText('Get In Touch');
    }

    async fillContactForm(name: string, email: string, subject: string, message: string): Promise<void> {
        await this.nameInput.fill(name);
        await this.emailInput.fill(email);
        await this.subjectInput.fill(subject);
        await this.messageInput.fill(message);
    }

    async uploadFile(filePath: string): Promise<void> {
        await this.fileInput.setInputFiles(filePath);
    }

    async submitContactForm(): Promise<void> {
        this.page.once('dialog', dialog => dialog.accept());
        await this.submitButton.click();
    }

    async expectSuccessMessageVisible(): Promise<void> {
        await expect(this.successMessage).toHaveText('Success! Your details have been submitted successfully.');
    }
    async clickButtonHome(): Promise<void> {
        await this.homeButton.click();
    }
}