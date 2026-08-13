export interface NewUser {
  title: 'Mr' | 'Mrs';
  name: string;
  email: string;
  password: string;
  birthDay: string;
  birthMonth: string;
  birthYear: string;
  firstName: string;
  lastName: string;
  company: string;
  address: string;
  address2: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
}

export function generateUser(): NewUser {
  const timestamp = Date.now();

  return {
    title: 'Mrs',
    name: 'Diana Test',
    email: `diana.test.${timestamp}@example.com`,
    password: 'Test1234!',
    birthDay: '10',
    birthMonth: 'May',
    birthYear: '1995',
    firstName: 'Diana',
    lastName: 'Dementieva',
    company: 'QA Learning',
    address: 'Shevchenka street 1',
    address2: 'apt. 25',
    country: 'Canada',
    state: 'Kyiv region',
    city: 'Kyiv',
    zipcode: '01001',
    mobileNumber: '+380501112233',
  };
}
