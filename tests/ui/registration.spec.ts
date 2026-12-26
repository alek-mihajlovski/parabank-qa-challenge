import { test, expect } from '@playwright/test';
import { createCustomer } from '../../data/customer';
import { LoginPage } from '../../pages/login.page';
import { RegisterPage } from '../../pages/register.page';

test('customer can register, log out and log in again', async ({ page }) => {
  const customer = createCustomer();
  const registerPage = new RegisterPage(page);
  const loginPage = new LoginPage(page);

  await registerPage.open();
  await registerPage.register(customer);
  await expect(page.getByText('Your account was created successfully.')).toBeVisible();

  await loginPage.logout();
  await loginPage.login(customer.username, customer.password);
  await expect(page.getByRole('heading', { name: 'Accounts Overview' })).toBeVisible();
});
