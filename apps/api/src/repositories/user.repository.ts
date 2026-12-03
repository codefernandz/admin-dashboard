import type { User } from '../types/user.js';
import { hashPassword } from '../utils/password.js';

// En memoria hasta el Sprint 2 (Drizzle).
let users: User[] = [];

/**
 * Credenciales de desarrollo — NO de produccion.
 * Cambian en el Sprint 2 por un seeder con secretos propios.
 */
const SEED_ADMIN_EMAIL = 'admin@adminhub.dev';
const SEED_ADMIN_PASSWORD = 'Adm1n#Hub2026';
const SEED_VIEWER_EMAIL = 'viewer@adminhub.dev';
const SEED_VIEWER_PASSWORD = 'V13wer#Hub2026';

export async function initUserRepository(): Promise<void> {
  users = [
    {
      id: '1',
      email: SEED_ADMIN_EMAIL,
      name: 'Admin',
      role: 'admin',
      passwordHash: await hashPassword(SEED_ADMIN_PASSWORD),
    },
    {
      id: '2',
      email: SEED_VIEWER_EMAIL,
      name: 'Viewer',
      role: 'viewer',
      passwordHash: await hashPassword(SEED_VIEWER_PASSWORD),
    },
  ];
}

export async function findByEmail(email: string): Promise<User | undefined> {
  return users.find((u) => u.email === email);
}

export async function findById(id: string): Promise<User | undefined> {
  return users.find((u) => u.id === id);
}

/** Exportado para que los tests usen las mismas credenciales que el seed. */
export const SEED_CREDENTIALS = {
  admin: { email: SEED_ADMIN_EMAIL, password: SEED_ADMIN_PASSWORD },
  viewer: { email: SEED_VIEWER_EMAIL, password: SEED_VIEWER_PASSWORD },
} as const;
