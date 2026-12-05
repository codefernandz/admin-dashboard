import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { HttpError } from '../middlewares/error.js';
import * as userRepository from '../repositories/user.repository.js';
import type { JwtPayload, PublicUser } from '../types/user.js';
import { verifyPassword } from '../utils/password.js';

const ACCESS_TOKEN_TIL = '15m';

export type LoginResult = {
  token: string;
  user: PublicUser;
};

export async function login(email: string, password: string): Promise<LoginResult> {
  const user = await userRepository.findByEmail(email);

  // Mismo error para "no existe" y "contraseña mal": no revelar qué falló
  const invalid = new HttpError(401, 'UNAUTHORIZED', 'Credenciales inválidas');

  if (!user) throw invalid;

  const passwordOk = await verifyPassword(password, user.passwordHash);
  if (!passwordOk) throw invalid;

  const payload: JwtPayload = {
    sub: user.id,
    email: user.email,
    role: user.role,
  };

  const token = jwt.sign(payload, env.JWT_SECRET, { expiresIn: ACCESS_TOKEN_TIL });

  const { passwordHash, ...publicUser } = user;

  return { token, user: publicUser };
}
