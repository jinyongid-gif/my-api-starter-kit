import { describe, expect, it } from 'vitest';
import { parseEnv } from '../src/config/env.js';

describe('parseEnv', () => {
  it('기본값을 채운다', () => {
    expect(parseEnv({})).toMatchObject({ NODE_ENV: 'production', PORT: 4000 });
  });

  it('잘못된 PORT는 거부한다', () => {
    expect(() => parseEnv({ PORT: 'abc' })).toThrow();
  });
});
