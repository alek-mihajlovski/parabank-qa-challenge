import { Page } from '@playwright/test';
import { Customer } from '../data/customer';

export class RegisterPage {
  constructor(private page: Page) {}

  async open() {
    await this.page.goto('register.htm');
  }

  async register(customer: Customer) {
    await this.page.locator('[name="customer.firstName"]').fill(customer.firstName);
    await this.page.locator('[name="customer.lastName"]').fill(customer.lastName);
    await this.page.locator('[name="customer.address.street"]').fill(customer.street);
    await this.page.locator('[name="customer.address.city"]').fill(customer.city);
    await this.page.locator('[name="customer.address.state"]').fill(customer.state);
    await this.page.locator('[name="customer.address.zipCode"]').fill(customer.zipCode);
    await this.page.locator('[name="customer.phoneNumber"]').fill(customer.phoneNumber);
    await this.page.locator('[name="customer.ssn"]').fill(customer.ssn);
    await this.page.locator('[name="customer.username"]').fill(customer.username);
    await this.page.locator('[name="customer.password"]').fill(customer.password);
    await this.page.locator('[name="repeatedPassword"]').fill(customer.password);
    await this.page.getByRole('button', { name: 'Register' }).click();
    // Wait until the customer is registered and logged in.
    await this.page.getByRole('link', { name: 'Log Out' }).waitFor();
  }
}
