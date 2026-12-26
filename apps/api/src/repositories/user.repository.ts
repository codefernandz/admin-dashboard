import { asc, eq, isNull, type SQL } from 'drizzle-orm';
import { db } from '../db/client.js';
import { roles, users } from '../db/schema/index.js';
import type { Role, User } from '../types/user.js';

async function findOne(where: SQL | undefined): Promise<User | undefined> {
  const rows = await db
    .select({
      id: users.id,
      email: users.email,
      name: users.name,
      passwordHash: users.passwordHash,
      role: roles.name,
    })
    .from(users)
    .innerJoin(roles, eq(users.roleId, roles.id))
    .where(where)
    .limit(1);

  const row = rows[0];
  if (!row) return undefined;
  return { ...row, role: row.role as Role };
}

export async function list(): Promise<User[]> {
  const rows = await db
    .select({
      id: users.id,
      email: users.email,
      name: users.name,
      passwordHash: users.passwordHash,
      role: roles.name,
    })
    .from(users)
    .innerJoin(roles, eq(users.roleId, roles.id))
    .where(isNull(users.deletedAt))
    .orderBy(asc(users.createdAt));

  return rows.map((row) => ({ ...row, role: row.role as Role }));
}

export async function findByEmail(email: string): Promise<User | undefined> {
  return findOne(eq(users.email, email));
}

export async function findById(id: string): Promise<User | undefined> {
  return findOne(eq(users.id, id));
}

export function listSql() {
  return db.select().from(users).where(isNull(users.deletedAt)).toSQL();
}

/** Exportado para que los tests usen las mismas credenciales que el seed. */
export const SEED_CREDENTIALS = {
  admin: { email: 'admin@adminhub.dev', password: 'Adm1n#Hub2026' },
  manager: { email: 'manager@adminhub.dev', password: 'M4nager#Hub2026' },
  viewer: { email: 'viewer@adminhub.dev', password: 'V13wer#Hub2026' },
} as const;
