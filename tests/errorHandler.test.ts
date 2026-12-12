import { Router } from 'express';
import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { createApp } from '../src/app.js';
import { validate } from '../src/middlewares/validate.js';

const router = Router();
router.post('/users', validate({ body: z.object({ name: z.string() }) }), (_req, res) => {
  res.json(res.locals.validated);
});
router.get('/crash', async () => {
  throw new Error('내부 비밀 정보');
});
const app = createApp(router);

describe('에러 핸들링', () => {
  it('없는 경로는 404', async () => {
    const res = await request(app).get('/api/v1/nope');

    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe('NOT_FOUND');
  });

  it('검증 실패는 400', async () => {
    const res = await request(app).post('/api/v1/users').send({ name: 1 });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
    expect(res.body.error.details[0].path).toBe('body.name');
  });

  it('검증에 성공하면 결과를 전달한다', async () => {
    const res = await request(app).post('/api/v1/users').send({ name: 'kim' });

    expect(res.body).toEqual({ body: { name: 'kim' } });
  });

  it('잘못된 JSON은 400', async () => {
    const res = await request(app)
      .post('/api/v1/users')
      .set('Content-Type', 'application/json')
      .send('{');

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('INVALID_JSON');
  });

  it('비동기 에러는 500이며 내부 메시지를 숨긴다', async () => {
    const res = await request(app).get('/api/v1/crash');

    expect(res.status).toBe(500);
    expect(res.body.error.code).toBe('INTERNAL_ERROR');
    expect(JSON.stringify(res.body)).not.toContain('내부 비밀 정보');
  });
});
