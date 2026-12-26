import { test, expect } from '@playwright/test';
import { createCustomer } from '../../data/customer';
import { OpenAccountPage } from '../../pages/open-account.page';
import { OverviewPage } from '../../pages/overview.page';
import { RegisterPage } from '../../pages/register.page';
import { TransferPage } from '../../pages/transfer.page';

test('customer can transfer money between two accounts', async ({ page }) => {
  const registerPage = new RegisterPage(page);
  const openAccountPage = new OpenAccountPage(page);
  const overviewPage = new OverviewPage(page);
  const transferPage = new TransferPage(page);

  // Prepare a customer with two accounts
  await registerPage.open();
  await registerPage.register(createCustomer());
  await overviewPage.open();
  const accountA = await overviewPage.getFirstAccountNumber();
  await openAccountPage.open();
  const accountB = await openAccountPage.openSavingsAccount();

  // Save the balances before the transfer
  await overviewPage.open();
  const balanceABefore = await overviewPage.getBalance(accountA);
  const balanceBBefore = await overviewPage.getBalance(accountB);

  // Transfer the money
  await transferPage.open();
  await transferPage.transfer(25, accountA, accountB);
  await expect(page.getByRole('heading', { name: 'Transfer Complete!' })).toBeVisible();

  // Check the balances after the transfer
  await overviewPage.open();
  expect(await overviewPage.getBalance(accountA)).toBeCloseTo(balanceABefore - 25);
  expect(await overviewPage.getBalance(accountB)).toBeCloseTo(balanceBBefore + 25);
});
