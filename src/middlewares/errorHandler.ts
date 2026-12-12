import type { ErrorRequestHandler } from 'express';
import { AppError } from '../errors/AppError.js';
import { sendError } from '../lib/response.js';

/** body-parser가 던지는 4xx 에러인지 확인한다. */
function isClientError(error: unknown): error is Error & { status: number; type?: string } {
  return (
    error instanceof Error &&
    'status' in error &&
    typeof error.status === 'number' &&
    error.status >= 400 &&
    error.status < 500
  );
}

/** 모든 에러를 공통 응답 형식으로 변환한다. */
export const errorHandler: ErrorRequestHandler = (error, req, res, next) => {
  // 이미 응답을 보내기 시작했다면 Express 기본 처리기에 맡긴다.
  if (res.headersSent) {
    next(error);
    return;
  }

  if (error instanceof AppError) {
    const { status, code, message, details } = error;
    sendError(res, status, { code, message, details });
    return;
  }

  if (isClientError(error)) {
    const isInvalidJson = error.type === 'entity.parse.failed';
    sendError(res, error.status, {
      code: isInvalidJson ? 'INVALID_JSON' : 'BAD_REQUEST',
      message: isInvalidJson ? 'JSON 형식이 올바르지 않습니다.' : '잘못된 요청입니다.',
    });
    return;
  }

  req.log.error({ err: error }, '처리되지 않은 에러');
  sendError(res, 500, { code: 'INTERNAL_ERROR', message: '서버 오류가 발생했습니다.' });
};
