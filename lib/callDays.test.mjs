import assert from "node:assert/strict";
import { test } from "node:test";
import { callDays, callTimes, inReplyHours } from "./callDays.ts";

const iso = (today, n) => callDays(today, n, "").map((d) => d.toISOString().slice(0, 10));

test("skips the first two working days, weekends and Christmas", () => {
  assert.deepEqual(iso("2026-12-21", 4), ["2026-12-24", "2026-12-28", "2026-12-29", "2026-12-30"]);
});

test("skips Easter Monday, which moves every year", () => {
  for (const [today, monday] of [["2027-03-22", "2027-03-29"], ["2028-04-10", "2028-04-17"], ["2029-03-26", "2029-04-02"]]) {
    assert.ok(!iso(today).includes(monday), monday);
  }
});

test("offers ten days, always Monday to Friday", () => {
  for (const today of ["2026-12-31", "2027-04-23", "2027-08-13", "2028-02-28"]) {
    const days = callDays(today);
    assert.equal(days.length, 10);
    assert.ok(days.every((d) => d.getUTCDay() > 0 && d.getUTCDay() < 6));
  }
});

test("starts right after a closed period, then goes back to normal", () => {
  const first = (today) => callDays(today, 1, "2027-01-06")[0].toISOString().slice(0, 10);
  assert.equal(first("2026-12-21"), "2027-01-07");
  assert.equal(first("2027-01-06"), "2027-01-07");
  assert.equal(first("2027-01-07"), "2027-01-12");
});

test("call times leave out the lunch break", () => {
  assert.deepEqual([callTimes[0], callTimes.at(-1), callTimes.includes("13:00")], ["09:00", "17:00", false]);
});

test("reply hours: working days in Italy from 9:00 to 18:00, after the closed period", () => {
  const at = (iso) => inReplyHours(new Date(iso), "2027-01-06");
  assert.equal(at("2027-01-11T08:00:00Z"), true); // Monday 9:00 in Rome
  assert.equal(at("2027-01-11T07:59:00Z"), false); // 8:59
  assert.equal(at("2027-01-11T16:59:00Z"), true); // 17:59
  assert.equal(at("2027-01-11T17:00:00Z"), false); // 18:00
  assert.equal(at("2027-01-09T10:00:00Z"), false); // Saturday
  assert.equal(at("2027-03-29T10:00:00Z"), false); // Easter Monday
  assert.equal(at("2027-07-12T07:30:00Z"), true); // 9:30 in summer time
  assert.equal(at("2027-01-05T10:00:00Z"), false); // closed period
});
