import test from 'node:test';
import assert from 'node:assert/strict';
import { routes } from './routes';

test('routes expose les chemins publics principaux', () => {
  assert.equal(routes.home, '/');
  assert.equal(routes.offers, '/offres');
  assert.equal(routes.login, '/connexion');
  assert.equal(routes.admin.login, '/admin/connexion');
});

test('routes dynamiques construisent un chemin stable', () => {
  assert.equal(routes.offerDetail('abc123'), '/offres/abc123');
});
