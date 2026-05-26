export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  token: string;
}

export const users: User[] = [
  {
    id: 1,
    name: "Fadly Umar",
    email: "fadly@gmail.com",
    password: "123456",
    token: "token-fadly-123",
  },
  {
    id: 2,
    name: "John Doe",
    email: "john@gmail.com",
    password: "123456",
    token: "token-john-456",
  },
];
