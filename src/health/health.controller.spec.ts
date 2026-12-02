import { ServiceUnavailableException } from '@nestjs/common';
import { Pool } from 'pg';
import { HealthController } from './health.controller.js';

describe('HealthController', () => {
  it('retorna ok quando o banco responde', async () => {
    const pool = {
      query: vi.fn().mockResolvedValue({ rows: [{ '?column?': 1 }] }),
    } as unknown as Pool;

    await expect(new HealthController(pool).check()).resolves.toEqual({
      status: 'ok',
      database: 'up',
    });
  });

  it('retorna 503 quando o banco não responde', async () => {
    const pool = {
      query: vi.fn().mockRejectedValue(new Error('connection refused')),
    } as unknown as Pool;

    await expect(new HealthController(pool).check()).rejects.toBeInstanceOf(
      ServiceUnavailableException,
    );
  });
});
