import { test } from 'node:test';
import assert from 'node:assert/strict';
import { PREMIER_PERCENTILE, PREMIER_TIERS, PREMIER_TO_ELO, TIPS } from './data/rankMapping.ts';
import { eloToPremier, faceitLevel, formatTopShare, percentileBelow, premierTier, premierToElo } from './rank.ts';

test('curves are strictly increasing in x and non-decreasing in y', () => {
  for (const curve of [PREMIER_TO_ELO, PREMIER_PERCENTILE]) {
    for (let i = 1; i < curve.length; i++) {
      assert.ok(curve[i][0] > curve[i - 1][0]);
      assert.ok(curve[i][1] >= curve[i - 1][1]);
    }
  }
});

test('conversion hits anchor points and interpolates between them', () => {
  assert.equal(premierToElo(10000), 800);
  assert.equal(premierToElo(12500), 950);
  assert.equal(eloToPremier(1500), 20000);
});

test('conversion round-trips within rounding', () => {
  for (let rating = 0; rating <= 40000; rating += 1250) {
    assert.ok(Math.abs(eloToPremier(premierToElo(rating)) - rating) <= 20, `rating ${rating}`);
  }
});

test('inputs outside the range are clamped', () => {
  assert.equal(premierToElo(-500), 100);
  assert.equal(premierToElo(99999), 3500);
  assert.equal(eloToPremier(0), 0);
});

test('tiers and levels use inclusive lower bounds', () => {
  assert.equal(premierTier(4999).name, 'Grey');
  assert.equal(premierTier(5000).name, 'Light Blue');
  assert.equal(premierTier(38000).name, 'Gold');
  assert.equal(faceitLevel(2000).level, 9);
  assert.equal(faceitLevel(2001).level, 10);
  assert.equal(faceitLevel(50).level, 1);
});

test('percentile stays within 0–100 and formats small shares', () => {
  assert.equal(percentileBelow(-1), 0);
  assert.ok(percentileBelow(99999) < 100);
  assert.equal(formatTopShare(percentileBelow(10000)), 'Top 55.0%');
  assert.equal(formatTopShare(99.6), 'Top 0.40%');
  assert.equal(formatTopShare(99.99), 'Top 0.1%');
});

test('every tier has tips', () => {
  for (const tier of PREMIER_TIERS) assert.ok(TIPS[tier.name].length > 0, tier.name);
});
