import { Page } from '@playwright/test';

export class OverviewPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto('overview.htm');
  }

  // Returns the number of the first account in the table, for example "26442".
  async getFirstAccountNumber() {
    return this.page.locator('#accountTable tbody a').first().innerText();
  }

  // Returns the balance of an account as a number, for example 515.5.
  async getBalance(accountNumber: string) {
    const row = this.page.locator('#accountTable tbody tr').filter({ hasText: accountNumber });
    const balance = await row.locator('td').nth(1).innerText(); // "$515.50"
    return Number(balance.replace('$', ''));
  }
}
