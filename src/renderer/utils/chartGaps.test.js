import test from "node:test";
import assert from "node:assert/strict";
import { isolatedPointRadius, insertTrendGaps, sampleTrendIndices } from "./chartGaps";

test("a break in recorded dates creates a gap without changing the source nights", () => {
  const first = { date: "2026-12-30", ahi: 2 };
  const second = { date: "2027-01-02", ahi: 3 };
  const nights = [first, second];
  assert.deepEqual(insertTrendGaps(nights), [first, { date: "2026-12-31" }, second]);
  assert.deepEqual(nights, [first, second]);
});

test("consecutive nights get no gap, including across a month end and a clock change", () => {
  const nights = ["2026-02-28", "2026-03-01", "2026-03-02", "2026-03-08", "2026-03-09"].map((date) => ({ date }));
  assert.deepEqual(
    insertTrendGaps(nights).map((night) => night.date),
    ["2026-02-28", "2026-03-01", "2026-03-02", "2026-03-03", "2026-03-08", "2026-03-09"]
  );
});

test("sampling keeps a gap and the isolated therapy night even if regular sampling skips them", () => {
  const missing = [false, false, true, true, false, true, true, false, false, false];
  const indices = sampleTrendIndices(missing, 3);
  assert.deepEqual(indices, [0, 2, 4, 5, 7, 9]);
  assert.deepEqual(
    indices.map((i) => missing[i]),
    [false, true, false, true, false, false]
  );
});

test("a night between two gaps gets a visible point", () => {
  assert.deepEqual(isolatedPointRadius([null, 3, null, 2, 2], 0), [0, 2.4, 0, 0, 0]);
});

test("first and last nights count as isolated when their only neighbour is a gap", () => {
  assert.deepEqual(isolatedPointRadius([1, null, 4], 0), [2.4, 0, 2.4]);
  assert.deepEqual(isolatedPointRadius([0], 0), [2.4]);
});

test("keeps the base radius everywhere else, and zero is a real value", () => {
  assert.equal(isolatedPointRadius([0, 0, null], 2.4), 2.4);
  assert.equal(isolatedPointRadius([1, 2, 3], 0), 0);
});
