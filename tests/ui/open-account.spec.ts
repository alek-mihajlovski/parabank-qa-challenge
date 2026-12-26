import { test, expect } from '@playwright/test';
import { createCustomer } from '../../data/customer';
import { OpenAccountPage } from '../../pages/open-account.page';
import { OverviewPage } from '../../pages/overview.page';
import { RegisterPage } from '../../pages/register.page';

test('customer can open a savings account', async ({ page }) => {
  const registerPage = new RegisterPage(page);
  const openAccountPage = new OpenAccountPage(page);
  const overviewPage = new OverviewPage(page);

  await registerPage.open();
  await registerPage.register(createCustomer());

  await openAccountPage.open();
  const newAccount = await openAccountPage.openSavingsAccount();
  await expect(page.getByRole('heading', { name: 'Account Opened!' })).toBeVisible();

  await overviewPage.open();
  await expect(page.getByRole('link', { name: newAccount })).toBeVisible();
});
