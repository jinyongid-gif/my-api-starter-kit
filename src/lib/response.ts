import type { Response } from 'express';

export interface ErrorBody {
  code: string;
  message: string;
  details?: unknown;
}

/** 성공 응답을 공통 형식으로 보낸다. */
export function sendSuccess<T>(res: Response, data: T, status = 200): void {
  res.status(status).json({ success: true, data });
}

/** 실패 응답을 공통 형식으로 보낸다. */
export function sendError(res: Response, status: number, error: ErrorBody): void {
  res.status(status).json({ success: false, error });
}
