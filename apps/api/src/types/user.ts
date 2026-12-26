export type Role = 'admin' | 'manager' | 'viewer';

export type User = {
  id: string;
  email: string;
  name: string;
  role: Role;
  passwordHash: string;
};

export type PublicUser = Omit<User, 'passwordHash'>;

export type JwtPayload = {
  sub: string;
  email: string;
  role: Role;
};

export type CreateUserData = {
  email: string;
  name: string;
  passwordHash: string;
  roleId: string;
};

export type UpdateUserData = Partial<{ email: string; name: string }>;
