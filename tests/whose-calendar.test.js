const test = require("node:test");
const assert = require("node:assert/strict");
const engine = require("../whose-calendar/engine.js");

test("China Mid-Autumn notice makes studio and US client due dates disagree", function () {
  const result = engine.analyze(engine.SAMPLE);
  assert.equal(result.studioDue, "2026-10-09");
  assert.equal(result.clientDue, "2026-10-02");
  assert.equal(result.gapDays, 7);
  assert.equal(result.flags.some(function (flag) { return flag.code === "UNNAMED_CALENDAR"; }), true);
  assert.equal(result.flags.some(function (flag) { return flag.code === "CALENDARS_DISAGREE"; }), true);
  assert.equal(result.ready, false);
});

test("naming the client calendar records that due date without clearing a disagreement flag", function () {
  const result = engine.analyze(Object.assign({}, engine.SAMPLE, { namedCalendar: "client" }));
  assert.equal(result.agreedDue, "2026-10-02");
  assert.equal(result.flags.some(function (flag) { return flag.code === "CALENDARS_DISAGREE"; }), true);
});

test("China adjusted Saturday is open in China and closed in the United States", function () {
  assert.equal(engine.dayStatus("CN", "2026-02-14").reason, "makeup_workday");
  assert.equal(engine.dayStatus("CN", "2026-02-14").open, true);
  assert.equal(engine.dayStatus("US", "2026-02-14").open, false);
});

test("calendar-day counting ignores holidays and does not invent a business-day disagreement", function () {
  const result = engine.analyze({
    startDate: "2026-09-25",
    days: 5,
    dayType: "calendar",
    countStart: false,
    studioCalendar: "CN",
    clientCalendar: "US",
    namedCalendar: "unnamed"
  });
  assert.equal(result.studioDue, "2026-09-30");
  assert.equal(result.clientDue, "2026-09-30");
  assert.equal(result.gapDays, 0);
  assert.equal(result.flags.some(function (flag) { return flag.code === "UNNAMED_CALENDAR"; }), false);
});

test("both-open rule waits until both calendars are working", function () {
  const result = engine.analyze(Object.assign({}, engine.SAMPLE, { namedCalendar: "both" }));
  assert.equal(result.agreedDue, result.bothOpenDue);
  assert.ok(result.bothOpenDue >= result.studioDue || result.bothOpenDue >= result.clientDue);
});

test("dates outside 2026-2027 are rejected", function () {
  assert.throws(function () {
    engine.analyze(Object.assign({}, engine.SAMPLE, { startDate: "2025-12-31" }));
  }, /outside_supported_years|invalid_date/);
});
