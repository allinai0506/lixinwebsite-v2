import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { EDITORIAL_STATS, FEATURED_CLIENTS, INTERNATIONAL_PROJECTS } from '../data/homeHighlights';
import { EXPERT_NEEDS, BOARD_PROFILES, REGIONAL_LEADERS, PRACTICE_AREAS } from '../data/lixinData';
import { EN_PRACTICES } from './englishConstants';

test('English practice links cover each Chinese service exactly once', () => {
  assert.deepEqual(EN_PRACTICES.map(p => p.id).sort(), PRACTICE_AREAS.map(p => p.id).sort());
});

test('each bilingual client and professional has a local image', () => {
  for (const [logo, zh, en] of FEATURED_CLIENTS) {
    assert.ok(zh && en && existsSync('src/assets/images/clients/' + logo + '.webp'), logo);
  }
  const profiles = [...BOARD_PROFILES, ...REGIONAL_LEADERS];
  for (const { name, en } of EXPERT_NEEDS) {
    const profile = profiles.find(person => person.name === name);
    assert.ok(profile && en.name && en.title && en.experience, name);
    assert.ok(existsSync('.' + profile.photo), profile.photo);
  }
});

test('metrics and illustrated projects have English copy', () => {
  for (const { en } of EDITORIAL_STATS) assert.ok(en.figure && en.label && en.detail);
  for (const { en } of INTERNATIONAL_PROJECTS) assert.ok(en.category && en.title && en.detail);
});
