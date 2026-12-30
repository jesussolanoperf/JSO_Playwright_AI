export type RegistrationUser = {
  name: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  company: string;
  address: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
  birthDay: string;
  birthMonth: string;
  birthYear: string;
};

export const createRegistrationUser = (): RegistrationUser => {
  const uniqueId = `${Date.now()}${Math.floor(Math.random() * 1000)}`;
  const emailDomain = `pw${uniqueId}.testautomation.local`;

  return {
    name: `Checkout Fresh User ${uniqueId}`,
    email: `pw-user-${uniqueId}@${emailDomain}`,
    password: 'Password123!',
    firstName: 'Order',
    lastName: 'Validation',
    company: 'QA Labs',
    address: '123 Test Street',
    country: 'United States',
    state: 'Texas',
    city: 'Austin',
    zipcode: '73301',
    mobileNumber: '5125550101',
    birthDay: '10',
    birthMonth: '5',
    birthYear: '1995'
  };
};
