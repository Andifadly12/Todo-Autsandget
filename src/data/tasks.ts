import { faker } from "@faker-js/faker";

export const tasks = Array.from({ length: 5  }, (_, index) => ({
  id: index + 1,
  title: faker.lorem.word(5),
  status: faker.helpers.arrayElement(["Done", "Pendding"]),
}));
