import type { RequestHandler } from 'express';
import { z } from 'zod';
import { AppError } from '../errors/AppError.js';

interface RequestSchemas {
  body?: z.ZodType;
  params?: z.ZodType;
  query?: z.ZodType;
}

/**
 * 요청을 스키마로 검증하고 결과를 res.locals.validated에 저장한다.
 * Express 5의 req.query는 읽기 전용이라 덮어쓰지 않는다.
 */
export function validate(schemas: RequestSchemas): RequestHandler {
  const shape = z.object(
    Object.fromEntries(Object.entries(schemas).filter(([, schema]) => schema !== undefined)),
  );

  return (req, res, next) => {
    const result = shape.safeParse({ body: req.body, params: req.params, query: req.query });
    if (!result.success) {
      const details = result.error.issues.map((issue) => ({
        path: issue.path.join('.'),
        message: issue.message,
      }));
      throw new AppError(400, 'VALIDATION_ERROR', '요청 값이 올바르지 않습니다.', details);
    }
    res.locals.validated = result.data;
    next();
  };
}
