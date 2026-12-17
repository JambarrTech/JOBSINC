import test from 'node:test';
import assert from 'node:assert/strict';
import { ApiError, assertSameOrigin, clientIp, rateLimit, resetRateLimit } from './http';

test('assertSameOrigin accepte une requête same-origin', () => {
  const request = new Request('https://jobsinc.sn/api/offers', {
    method: 'POST',
    headers: { origin: 'https://jobsinc.sn', host: 'jobsinc.sn' },
  });
  assert.doesNotThrow(() => assertSameOrigin(request));
});

test('assertSameOrigin refuse une origine étrangère', () => {
  const request = new Request('https://jobsinc.sn/api/offers', {
    method: 'POST',
    headers: { origin: 'https://evil.example', host: 'jobsinc.sn' },
  });
  assert.throws(
    () => assertSameOrigin(request),
    (error: unknown) => {
      return error instanceof ApiError && error.status === 403;
    },
  );
});

test('clientIp lit x-forwarded-for en priorité', () => {
  const request = new Request('https://jobsinc.sn/api', {
    headers: { 'x-forwarded-for': '1.2.3.4, 5.6.7.8' },
  });
  assert.equal(clientIp(request), '1.2.3.4');
});

test('rateLimit bloque après la limite', async () => {
  resetRateLimit();
  const key = 'test:login:ip';
  await rateLimit(key, 2, 60_000);
  await rateLimit(key, 2, 60_000);
  await assert.rejects(
    () => rateLimit(key, 2, 60_000),
    (error: unknown) => {
      return error instanceof ApiError && error.status === 429;
    },
  );
  resetRateLimit();
});
