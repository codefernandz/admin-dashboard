import type { NextFunction, Request, Response } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import type { JwtPayload } from '../types/user.js';
import { HttpError } from './error.js';

// Extiende Request para que `req.user` exista y esté tipado
declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}

export function authMiddleware(req: Request, _res: Response, next: NextFunction): void {
  const header = req.headers.authorization;

  if (!header || !header.startsWith('Bearer ')) {
    next(new HttpError(401, 'UNAUTHORIZED', 'Token no proporcionado'));
    return;
  }

  const token = header.slice(7); // quita "Bearer "

  try {
    const payload = jwt.verify(token, env.JWT_SECRET) as JwtPayload;
    req.user = payload;
    next();
  } catch {
    next(new HttpError(401, 'UNAUTHORIZED', 'Token inválido o caducado'));
  }
}
