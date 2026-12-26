import { Page } from '@playwright/test';

export class OpenAccountPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto('openaccount.htm');
  }

  // Opens a savings account and returns its number.
  async openSavingsAccount() {
    await this.page.locator('#type').selectOption('SAVINGS');
    await this.page.locator('#fromAccountId').selectOption({ index: 0 });
    await this.page.getByRole('button', { name: 'Open New Account' }).click();
    return this.page.locator('#newAccountId:visible').innerText();
  }
}
