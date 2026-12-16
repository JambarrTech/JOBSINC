import test from 'node:test';
import assert from 'node:assert/strict';
import { initialsFor, roleLabels, companyStatusLabels } from './format';

test('initialsFor retourne les initiales (2 lettres max)', () => {
  assert.equal(initialsFor('Awa Diop'), 'AD');
  assert.equal(initialsFor('  jean   pierre  martin '), 'JM');
});

test('initialsFor gère un nom court ou vide', () => {
  assert.equal(initialsFor('Awa'), 'AW');
  assert.equal(initialsFor(''), '?');
});

test('les libellés de rôles exposent les rôles supportés', () => {
  assert.equal(roleLabels.CANDIDATE, 'Candidat');
  assert.equal(roleLabels.COMPANY, 'Entreprise');
  assert.equal(roleLabels.ADMIN, 'Administrateur');
});

test('les libellés de statuts entreprise exposent les statuts clés', () => {
  assert.equal(companyStatusLabels.PENDING, 'En attente');
  assert.equal(companyStatusLabels.VERIFIED, 'Validée');
});
