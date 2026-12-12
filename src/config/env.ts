import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('production'),
  PORT: z.coerce.number().int().min(1).max(65535).default(4000),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']).default('info'),
  CORS_ORIGIN: z
    .string()
    .default('http://localhost:3000')
    .transform((value) => value.split(',').map((origin) => origin.trim())),
});

export type Env = z.infer<typeof envSchema>;

/** 환경 변수를 검증해 타입이 지정된 객체로 반환한다. */
export function parseEnv(source: NodeJS.ProcessEnv): Env {
  return envSchema.parse(source);
}

/** 검증에 실패하면 원인을 출력하고 프로세스를 종료한다. */
function loadEnv(): Env {
  const result = envSchema.safeParse(process.env);
  if (!result.success) {
    // 로거가 환경 변수에 의존하므로 stderr에 직접 출력한다.
    process.stderr.write(`환경 변수 검증 실패:\n${z.prettifyError(result.error)}\n`);
    process.exit(1);
  }
  return result.data;
}

export const env = loadEnv();
