export interface User {
  id: number;
  email: string;
  password: string;
  name: string;
  role: "admin" | "user";
}

export interface Todo {
  id: number;
  title: string;
  description: string;
  ownerId: number;
  deleted: boolean;
}