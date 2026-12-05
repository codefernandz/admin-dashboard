import type { Request, Response } from 'express';
import { z } from 'zod';
import { login } from '../services/auth.service.js';
import { ok } from '../utils/api-response.js';

export const loginSchema = z.object({
  email: z.email('Email inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

export async function loginHandler(req: Request, res: Response): Promise<void> {
  const { email, password } = loginSchema.parse(req.body);
  const result = await login(email, password);
  res.status(200).json(ok(result));
}
