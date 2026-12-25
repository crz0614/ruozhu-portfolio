const test = require("node:test");
const assert = require("node:assert/strict");
const engine = require("../access-offer/engine.js");

test("fictional sample is blocked by secret request, shared login, and undated delay", function () {
  const report = engine.analyze(engine.SAMPLE);
  const codes = report.flags.map(function (flag) { return flag.code; });
  assert.equal(codes.includes("SECRET_REQUEST"), true);
  assert.equal(codes.includes("SHARED_LOGIN"), true);
  assert.equal(codes.includes("DEFERRED"), true);
  assert.equal(report.ready, false);
});

test("a complete invitation plan is ready", function () {
  const report = engine.analyze(
    "GitHub repository: invite the studio account as a collaborator with write role. Owner: client engineering lead.\n" +
    "Analytics: invite the studio account with viewer role. Owner: client marketing lead."
  );
  assert.equal(report.ready, true);
  assert.equal(report.flags.length, 0);
});

test("secret-looking text is redacted and blocks the check", function () {
  const report = engine.analyze("Stripe: api_key=sk_live_examplevalue123456");
  assert.equal(report.secretPaste, true);
  assert.equal(report.items[0].line, "[redacted secret-looking text]");
  assert.equal(JSON.stringify(report).includes("sk_live_examplevalue123456"), false);
  assert.equal(report.ready, false);
});

test("an invitation without a role or owner stays unready", function () {
  const report = engine.analyze("GitHub: invite the studio account.");
  const codes = report.flags.map(function (flag) { return flag.code; });
  assert.equal(codes.includes("ROLE_MISSING"), true);
  assert.equal(codes.includes("OWNER_MISSING"), true);
  assert.equal(report.ready, false);
});

test("empty input is blocked", function () {
  const report = engine.analyze("   ");
  assert.equal(report.flags[0].code, "EMPTY");
  assert.equal(report.ready, false);
});
