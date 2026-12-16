import test from 'node:test';
import assert from 'node:assert/strict';
import { loginSchema, offerSchema, signupSchema } from './schemas';

test('loginSchema normalise email et accepte un mot de passe', () => {
  const parsed = loginSchema.parse({ email: '  TEST@JobsInc.sn  ', password: 'secret123' });
  assert.equal(parsed.email, 'test@jobsinc.sn');
  assert.equal(parsed.adminOnly, false);
});

test('signupSchema refuse un mot de passe court', () => {
  const result = signupSchema.safeParse({
    role: 'CANDIDATE',
    name: 'Awa Diop',
    email: 'awa@example.com',
    password: 'court',
  });
  assert.equal(result.success, false);
});

test('offerSchema rejette un type invalide', () => {
  const result = offerSchema.safeParse({
    title: 'Dev',
    type: 'CDI',
    city: 'Dakar',
    description: 'Une description suffisamment longue.',
  });
  assert.equal(result.success, false);
});
