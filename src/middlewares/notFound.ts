import type { RequestHandler } from 'express';
import { AppError } from '../errors/AppError.js';

/** 등록되지 않은 경로를 404 에러로 넘긴다. */
export const notFound: RequestHandler = (req) => {
  throw new AppError(404, 'NOT_FOUND', `경로를 찾을 수 없습니다: ${req.method} ${req.path}`);
};
