import { createApp } from './app.js';
import { env } from './config/env.js';
import { logger } from './lib/logger.js';

const server = createApp().listen(env.PORT, (error) => {
  if (error) {
    logger.fatal({ err: error }, '서버를 시작하지 못했습니다.');
    process.exit(1);
  }
  logger.info(`서버 실행 중: http://localhost:${env.PORT}`);
});

/** 진행 중인 요청을 마친 뒤 종료한다. 10초가 지나면 강제 종료한다. */
function shutdown(signal: NodeJS.Signals): void {
  logger.info(`${signal} 수신, 서버를 종료합니다.`);
  setTimeout(() => process.exit(1), 10_000).unref();
  server.close((error) => process.exit(error ? 1 : 0));
}

process.once('SIGINT', shutdown);
process.once('SIGTERM', shutdown);
