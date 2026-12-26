import test from "node:test";
import assert from "node:assert/strict";
import { overviewVerdict } from "./overviewVerdict";

const good = { avgAhi: 2, avgUsage: 6, nights: 30, controlledNights: 28, hasLeakNote: false, lastNightLeak95: 10 };
const verdict = (overrides) => overviewVerdict({ ...good, ...overrides });
const onTrack = { tone: "good", label: "On track" };
const needsAttention = { tone: "warn", label: "Needs attention" };

test("last night's leak changes On track from 24 L/min upward", () => {
  assert.deepEqual(verdict({ lastNightLeak95: 23.9 }), onTrack);
  const checkMask = { tone: "warn", label: "Mostly on track, check mask fit" };
  assert.deepEqual(verdict({ lastNightLeak95: 24 }), checkMask);
  assert.deepEqual(verdict({ lastNightLeak95: 31.2 }), checkMask);
});

test("a missing leak reading stays On track", () => {
  assert.deepEqual(verdict({ lastNightLeak95: null }), onTrack);
});

test("range-wide verdicts outrank last night's leak", () => {
  const lastNightLeak95 = 40;
  assert.deepEqual(verdict({ lastNightLeak95, avgAhi: 16 }), { tone: "bad", label: "High residual AHI" });
  assert.deepEqual(verdict({ lastNightLeak95, avgUsage: 3.9 }), needsAttention);
  assert.deepEqual(verdict({ lastNightLeak95, controlledNights: 20 }), needsAttention);
  assert.deepEqual(verdict({ lastNightLeak95, hasLeakNote: true }), needsAttention);
});
