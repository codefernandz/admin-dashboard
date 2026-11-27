import cors from 'cors';
import express from 'express';
import { env } from './config/env.js';
import { errorHandler } from './middlewares/error.js';
import { healthRouter } from './routes/health.routes.js';
import { fail } from './utils/api-response.js';

export const app = express();

app.use(cors({ origin: env.CORS_ORIGIN }));
app.use(express.json());

app.use('/api/v1/health', healthRouter);

app.use((_req, res) => {
  res.status(404).json(fail('NOT_FOUND', 'Recurso no encontrado'));
});

app.use(errorHandler);