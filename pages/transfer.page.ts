import { Page } from '@playwright/test';

export class TransferPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto('transfer.htm');
  }

  async transfer(amount: number, fromAccount: string, toAccount: string) {
    await this.page.locator('#amount').fill(String(amount));
    await this.page.locator('#fromAccountId').selectOption(fromAccount);
    await this.page.locator('#toAccountId').selectOption(toAccount);
    await this.page.getByRole('button', { name: 'Transfer' }).click();
  }
}
