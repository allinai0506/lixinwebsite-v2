import test from 'node:test';
import assert from 'node:assert/strict';
import { summarizeRevenueSeries } from './revenueMetrics';
import { REVENUE_SERIES } from '../data/lixinData';

test('summarizeRevenueSeries accurately computes official 2011–2025 metrics', () => {
  const s = summarizeRevenueSeries(REVENUE_SERIES);

  assert.equal(s.firstYear, '2011');
  assert.equal(s.firstValue, 5878);
  assert.equal(s.peakYear, '2021');
  assert.equal(s.peakValue, 32177);
  assert.equal(s.latestYear, '2025');
  assert.equal(s.latestValue, 25443);
  assert.equal(s.consecutiveYearsAbove100M, 12); // 2014..2025
  assert.equal(s.recentFiveYearMin, 25443); // >= 2.5亿元 across 2021–2025
  assert.ok(s.recentFiveYearAvg > 28000 && s.recentFiveYearAvg < 28500);
  assert.ok(s.cagrPct >= 10.5 && s.cagrPct <= 11.5);
});

test('summarizeRevenueSeries preserves empty-input safety', () => {
  const s = summarizeRevenueSeries([]);
  assert.equal(s.peakValue, 0);
  assert.equal(s.consecutiveYearsAbove100M, 0);
});
