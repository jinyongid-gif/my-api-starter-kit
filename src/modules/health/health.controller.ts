import type { RequestHandler } from 'express';
import { sendSuccess } from '../../lib/response.js';
import { getHealthStatus } from './health.service.js';

/** 상태 확인 요청을 처리한다. */
export const getHealth: RequestHandler = (_req, res) => {
  sendSuccess(res, getHealthStatus());
};
