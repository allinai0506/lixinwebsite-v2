export interface RevenuePoint {
  year: string;
  value: number;
}

export interface RevenueSummary {
  firstYear: string;
  firstValue: number;
  peakYear: string;
  peakValue: number;
  latestYear: string;
  latestValue: number;
  cagrPct: number;
  consecutiveYearsAbove100M: number;
  recentFiveYearAvg: number;
  recentFiveYearMin: number;
}

/**
 * Pure summary calculations for the official 2011–2025 revenue series (in 万元).
 */
export function summarizeRevenueSeries(series: RevenuePoint[]): RevenueSummary {
  if (series.length === 0) {
    return {
      firstYear: '',
      firstValue: 0,
      peakYear: '',
      peakValue: 0,
      latestYear: '',
      latestValue: 0,
      cagrPct: 0,
      consecutiveYearsAbove100M: 0,
      recentFiveYearAvg: 0,
      recentFiveYearMin: 0,
    };
  }

  const first = series[0];
  const latest = series[series.length - 1];
  let peak = first;
  for (const pt of series) {
    if (pt.value > peak.value) peak = pt;
  }

  const yearsSpan = Math.max(1, series.length - 1);
  const cagrPct =
    first.value > 0
      ? Number(((Math.pow(latest.value / first.value, 1 / yearsSpan) - 1) * 100).toFixed(1))
      : 0;

  let consecutive = 0;
  for (let i = series.length - 1; i >= 0; i--) {
    if (series[i].value >= 10000) {
      consecutive += 1;
    } else {
      break;
    }
  }

  const recentFive = series.slice(-5);
  const recentSum = recentFive.reduce((acc, pt) => acc + pt.value, 0);
  const recentFiveYearAvg = Math.round(recentSum / recentFive.length);
  const recentFiveYearMin = Math.min(...recentFive.map((pt) => pt.value));

  return {
    firstYear: first.year,
    firstValue: first.value,
    peakYear: peak.year,
    peakValue: peak.value,
    latestYear: latest.year,
    latestValue: latest.value,
    cagrPct,
    consecutiveYearsAbove100M: consecutive,
    recentFiveYearAvg,
    recentFiveYearMin,
  };
}
