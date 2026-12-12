export interface HealthStatus {
  status: 'ok';
  uptime: number;
  timestamp: string;
}

/** 서버 상태를 반환한다. */
export function getHealthStatus(): HealthStatus {
  return { status: 'ok', uptime: process.uptime(), timestamp: new Date().toISOString() };
}
