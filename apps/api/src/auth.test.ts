import request from 'supertest';
import { beforeAll, describe, expect, it } from 'vitest';
import { app } from './app.js';
import { SEED_CREDENTIALS, initUserRepository } from './repositories/user.repository.js';

beforeAll(async () => {
  await initUserRepository();
});

describe('POST /api/v1/auth/login', () => {
  it('devuelve 200 con token y usuario sin passwordHash', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: SEED_CREDENTIALS.admin.email, password: SEED_CREDENTIALS.admin.password });

    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data.token).toBeTypeOf('string');
    expect(res.body.data.token.split('.')).toHaveLength(3);
    expect(res.body.data.user.email).toBe('admin@adminhub.dev');
    expect(res.body.data.user).not.toHaveProperty('passwordHash');
  });

  it('devuelve 401 con contraseña incorrecta', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: SEED_CREDENTIALS.admin.email, password: 'incorrecta' });

    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe('UNAUTHORIZED');
  });

  it('devuelve el MISMO error si el email no existe', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: 'nadie@adminhub.dev', password: SEED_CREDENTIALS.admin.password });

    expect(res.status).toBe(401);
    expect(res.body.error.message).toBe('Credenciales inválidas');
  });
});

describe('GET /api/v1/users/me', () => {
  let token: string;

  beforeAll(async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({ email: SEED_CREDENTIALS.admin.email, password: SEED_CREDENTIALS.admin.password });
    token = res.body.data.token;
  });

  it('devuelve 200 con el perfil si el token es válido', async () => {
    const res = await request(app)
      .get('/api/v1/users/me')
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data.email).toBe('admin@adminhub.dev');
    expect(res.body.data).not.toHaveProperty('passwordHash');
  });

  it('devuelve 401 sin token', async () => {
    const res = await request(app).get('/api/v1/users/me');
    expect(res.status).toBe(401);
    expect(res.body.error.message).toBe('Token no proporcionado');
  });

  it('devuelve 401 con token manipulado', async () => {
    const res = await request(app)
      .get('/api/v1/users/me')
      .set('Authorization', `Bearer ${token.slice(0, -5)}XXXXX`);

    expect(res.status).toBe(401);
  });
});