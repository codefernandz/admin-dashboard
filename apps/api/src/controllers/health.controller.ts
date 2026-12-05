import type { Request, Response } from 'express';
import { ok } from '../utils/api-response.js';

export function health(_req: Request, res: Response): void {
  res.status(200).json(ok({ status: 'ok' }));
}
