import { downsampleIndices } from "./downsample";

const DAY_MS = 24 * 60 * 60 * 1000;
const ISOLATED_RADIUS = 2.4;

// A date with no stored row still needs a break on the chart's category axis.
export function insertTrendGaps(nights) {
  return nights.flatMap((night, index) => {
    const nextDay = Date.parse(nights[index - 1]?.date) + DAY_MS;
    if (Date.parse(night.date) > nextDay) {
      return [{ date: new Date(nextDay).toISOString().slice(0, 10) }, night];
    }
    return [night];
  });
}

// Keep the start of each run so sampling cannot drop a short gap or an
// isolated night. A range with many gaps can exceed the normal point budget.
export function sampleTrendIndices(noData, target) {
  const indices = new Set(downsampleIndices(noData.length, target));
  for (let i = 1; i < noData.length; i++) {
    if (noData[i] !== noData[i - 1]) indices.add(i);
  }
  return [...indices].sort((a, b) => a - b);
}

/**
 * Line charts draw no point markers by default, so a value with a gap on both
 * sides would be invisible. Returns `base` unchanged when no point is isolated,
 * otherwise a per-point radius array.
 */
export function isolatedPointRadius(data, base) {
  const missing = (index) => index < 0 || index >= data.length || data[index] == null;
  const isolated = data.map((value, i) => value != null && missing(i - 1) && missing(i + 1));
  if (!isolated.includes(true)) return base;
  return isolated.map((alone) => (alone ? Math.max(base, ISOLATED_RADIUS) : base));
}
