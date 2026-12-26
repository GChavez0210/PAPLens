import test from "node:test";
import assert from "node:assert/strict";
import { parseLocalDate } from "./localDate";

test("parseLocalDate keeps the calendar day west of UTC", () => {
  const previous = process.env.TZ;
  process.env.TZ = "America/Mexico_City";
  try {
    const date = parseLocalDate("2026-12-21");
    assert.equal(date.getDay(), 1); // Monday
    assert.equal(date.getDate(), 21);
    // The naive parse is UTC midnight, i.e. the previous evening here.
    assert.equal(new Date("2026-12-21").getDay(), 0);
  } finally {
    if (previous === undefined) delete process.env.TZ;
    else process.env.TZ = previous;
  }
});
