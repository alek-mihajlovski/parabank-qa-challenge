import { test, expect } from '@playwright/test';
import { createCustomer } from '../../data/customer';
import { RegisterPage } from '../../pages/register.page';

test('API returns the customer and their account', async ({ page, request }) => {
  // Register a customer, because the API cannot do it
  const customer = createCustomer();
  const registerPage = new RegisterPage(page);
  await registerPage.open();
  await registerPage.register(customer);

  // Log in through the API and check the customer
  const loginResponse = await request.get(
    `services/bank/login/${customer.username}/${customer.password}`,
    { headers: { Accept: 'application/json' } },
  );
  expect(loginResponse.status()).toBe(200);
  const loggedInCustomer = await loginResponse.json();
  expect(loggedInCustomer.firstName).toBe(customer.firstName);
  expect(loggedInCustomer.lastName).toBe(customer.lastName);

  // A new customer has one checking account
  const accountsResponse = await request.get(
    `services/bank/customers/${loggedInCustomer.id}/accounts`,
    { headers: { Accept: 'application/json' } },
  );
  expect(accountsResponse.status()).toBe(200);
  const accounts = await accountsResponse.json();
  expect(accounts).toHaveLength(1);
  expect(accounts[0].type).toBe('CHECKING');
});
