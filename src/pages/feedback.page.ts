import { type Locator, type Page } from '@playwright/test';

export class FeedbackPage {
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly subjectInput: Locator;
  readonly messageInput: Locator;
  readonly sendMessageButton: Locator;
  readonly clearButton: Locator;
  readonly heading: Locator;
  readonly pageBody: Locator;

  constructor(private readonly page: Page) {
    this.nameInput = this.page.getByRole('textbox', { name: 'Your Name' });
    this.emailInput = this.page.getByRole('textbox', { name: 'Your email address' });
    this.subjectInput = this.page.getByRole('textbox', { name: 'Subject' });
    this.messageInput = this.page.getByRole('textbox', { name: 'Type your questions here...' });
    this.sendMessageButton = this.page.getByRole('button', { name: 'Send Message' });
    this.clearButton = this.page.getByRole('button', { name: 'Clear' });
    this.heading = this.page.getByRole('heading', { name: 'Feedback' });
    this.pageBody = this.page.locator('body');
  }

  async goto() {
    await this.page.goto('/feedback.html');
  }

  async submitFeedback(data: { name: string; email: string; subject: string; message: string }) {
    await this.nameInput.fill(data.name);
    await this.emailInput.fill(data.email);
    await this.subjectInput.fill(data.subject);
    await this.messageInput.fill(data.message);
    await this.sendMessageButton.click().catch(() => {});
    await this.page.waitForLoadState('networkidle').catch(() => {});
  }

  async clearForm() {
    await this.clearButton.click();
  }
}
