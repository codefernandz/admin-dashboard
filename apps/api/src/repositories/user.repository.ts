import type { User } from "../types/user.js";
import { hashPassword } from "../utils/password.js";

// Los usuarios viven en memoria hasta el Sprint 2 (Drizzle).
let users: User[] = [];

export async function initUserRepository(): Promise<void> {
  users = [
    {
      id: "1",
      email: "admin@adminhub.dev",
      name: "Admin",
      role: "admin",
      passwordHash: await hashPassword("admin1234"),
    },
    {
      id: "2",
      email: "viewer@adminhub.dev",
      name: "Viewer",
      role: "viewer",
      passwordHash: await hashPassword("viewer1234"),
    },
  ];
}

export async function findByEmail(email: string): Promise<User | undefined> {
  return users.find((u) => u.email === email);
}

export async function findById(id: string): Promise<User | undefined> {
  return users.find((u) => u.id === id);
}