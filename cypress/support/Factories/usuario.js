import { faker } from '@faker-js/faker';

export function criarUsuario() {
  return {
    name: faker.person.firstName(),
    email: faker.internet.email(),
    dayBirth: faker.number.int({ min: 1, max: 28 }),
    monthBirth: faker.number.int({ min: 1, max: 12 }),
    yearBirth: faker.number.int({ min: 1900, max: 2007 }),
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    company: faker.company.name(),
    address: faker.location.streetAddress(),
    address2: faker.location.secondaryAddress(),
    country: faker.location.country(),
    state: faker.location.state(),
    city: faker.location.city(),
    zipcode: faker.location.zipCode(),
    mobileNumber: faker.phone.number()
  };
}