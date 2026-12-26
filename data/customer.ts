export interface Customer {
  firstName: string;
  lastName: string;
  street: string;
  city: string;
  state: string;
  zipCode: string;
  phoneNumber: string;
  ssn: string;
  username: string;
  password: string;
}

// Creates a new made-up customer. Every test uses its own customer.
export function createCustomer(): Customer {
  // The username must be unique, so we add the time and a random number to it.
  const uniqueNumber = `${Date.now()}${Math.floor(Math.random() * 1000)}`;

  return {
    firstName: 'Test',
    lastName: 'Customer',
    street: '1 Test Street',
    city: 'Skopje',
    state: 'MK',
    zipCode: '1000',
    phoneNumber: '070000000',
    ssn: '000-00-0000',
    username: `qa${uniqueNumber}`,
    password: 'Test1234!',
  };
}
