import type { ErrorRequestHandler } from 'express';
import { ZodError } from 'zod';
import { fail } from '../utils/api-response.js';

export class HttpError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    message: string,
    public readonly details?: unknown,
  ) {
    super(message);
    this.name = 'HttpError';
  }
}

export const errorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  if (err instanceof ZodError) {
    res.status(400).json(
      fail(
        'VALIDATION_ERROR',
        'Datos inválidos',
        err.issues.map((i) => ({ field: i.path.join('.'), message: i.message })),
      ),
    );
    return;
  }

  if (err instanceof HttpError) {
    res.status(err.status).json(fail(err.code, err.message, err.details));
    return;
  }

  console.error('[UNHANDLED]', err);
  res.status(500).json(fail('INTERNAL_ERROR', 'Error interno del servidor'));
};
