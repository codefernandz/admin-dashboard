import type { Request, Response } from 'express';
import { HttpError } from '../middlewares/error.js';
import { getById } from '../services/user.service.js';
import { ok } from '../utils/api-response.js';

export async function getMe(req: Request, res: Response): Promise<void> {
  if (!req.user) {
    throw new HttpError(401, 'UNAUTHORIZED', 'No autenticado');
  }

  const user = await getById(req.user.sub);
  const { passwordHash: _ph, ...publicUser } = user;
  res.status(200).json(ok(publicUser));
}
