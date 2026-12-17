import test from 'node:test';
import assert from 'node:assert/strict';
import { createToken, hashToken } from './tokens';

test('createToken retourne un jeton non vide et url-safe', () => {
  const token = createToken();
  assert.ok(token.length >= 32);
  assert.match(token, /^[A-Za-z0-9_-]+$/);
});

test('createToken génère des valeurs différentes', () => {
  assert.notEqual(createToken(), createToken());
});

test('hashToken est déterministe et non réversible en clair', () => {
  const token = 'abc123';
  const a = hashToken(token);
  const b = hashToken(token);
  assert.equal(a, b);
  assert.notEqual(a, token);
  assert.match(a, /^[a-f0-9]{64}$/);
});
