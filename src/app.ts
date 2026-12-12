import cors from 'cors';
import express, { type Express, type Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import helmet from 'helmet';
import { pinoHttp } from 'pino-http';
import { env } from './config/env.js';
import { AppError } from './errors/AppError.js';
import { logger } from './lib/logger.js';
import { errorHandler } from './middlewares/errorHandler.js';
import { notFound } from './middlewares/notFound.js';
import { apiRouter } from './routes/index.js';

/** Express 앱을 조립한다. 테스트에서는 라우터를 바꿔 넣을 수 있다. */
export function createApp(router: Router = apiRouter): Express {
  const app = express();

  app.use(pinoHttp({ logger }));
  app.use(helmet());
  app.use(cors({ origin: env.CORS_ORIGIN }));
  app.use(
    rateLimit({
      windowMs: 60_000,
      limit: 100,
      handler: (_req, _res, next) => {
        next(new AppError(429, 'TOO_MANY_REQUESTS', '요청이 너무 많습니다.'));
      },
    }),
  );
  app.use(express.json({ limit: '100kb' }));
  app.use('/api/v1', router);
  app.use(notFound);
  app.use(errorHandler);

  return app;
}
