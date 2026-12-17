import test from 'node:test';
import assert from 'node:assert/strict';
import { hashPassword, verifyPassword } from './password';

test('hashPassword + verifyPassword valident le bon mot de passe', async () => {
  const hash = await hashPassword('Password123!');
  assert.notEqual(hash, 'Password123!');
  assert.equal(await verifyPassword('Password123!', hash), true);
  assert.equal(await verifyPassword('wrong-password', hash), false);
});
