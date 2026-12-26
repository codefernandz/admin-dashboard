import { HttpError } from '../middlewares/error.js';
import { findById } from '../repositories/user.repository.js';
import type { User } from '../types/user.js';

export async function getById(id: string): Promise<User> {
  const user = await findById(id);
  if (!user) throw new HttpError(404, 'NOT_FOUND', 'Usuario no encontrado');
  return user;
}
