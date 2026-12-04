export type Role = "admin" | "manager" | "viewer";

export type User = {
  id: string;
  email: string;
  name: string;
  role: Role;
  passwordHash: string;
};

export type PublicUser = Omit<User, "passwordHash">;

export type JwtPayload = {
  sub: string;
  email: string;
  role: Role;
};
