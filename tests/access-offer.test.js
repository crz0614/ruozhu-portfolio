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

test("pasted secrets without colon or equals are redacted", function () {
  const lines = [
    "Stripe: password is hunter2secret",
    "Stripe: the password is hunter2",
    "the api key is abcdef123456",
    "login password hunter2",
    "Stripe password hunter2",
    "密码是 abc12345",
    "密钥是 abc12345"
  ];
  lines.forEach(function (line) {
    const report = engine.analyze(line);
    assert.equal(report.secretPaste, true, line);
    assert.equal(report.items[0].kind, "secret_paste", line);
    assert.equal(report.items[0].line, "[redacted secret-looking text]", line);
    assert.equal(JSON.stringify(report).includes("hunter2"), false, line);
    assert.equal(JSON.stringify(report).includes("abcdef123456"), false, line);
    assert.equal(JSON.stringify(report).includes("abc12345"), false, line);
    assert.equal(report.ready, false, line);
  });
});

test("a request to send a password stays a secret request, not a pasted secret", function () {
  const report = engine.analyze("please send the password");
  assert.equal(report.secretPaste, false);
  assert.equal(report.items[0].kind, "secret_request");
  assert.equal(report.items[0].line, "please send the password");
  assert.equal(report.flags.some(function (flag) { return flag.code === "SECRET_REQUEST"; }), true);
});

test("a do-not-send warning on an invitation stays an invitation", function () {
  const report = engine.analyze("Do not send passwords. Invite the studio account as editor. Owner: client.");
  assert.equal(report.secretPaste, false);
  assert.equal(report.items[0].kind, "invite");
  assert.equal(report.ready, true);
});

test("collaborator without a permission role is not ready", function () {
  const report = engine.analyze("GitHub: invite the studio account as a collaborator. Owner: client lead.");
  assert.equal(report.items[0].kind, "invite");
  assert.equal(report.flags.some(function (flag) { return flag.code === "ROLE_MISSING"; }), true);
  assert.equal(report.ready, false);
});

test("short letter-only and Chinese pasted values are absent from the report", function () {
  const cases = [
    ["password is sunshine", "sunshine"],
    ["the password is sunshine", "sunshine"],
    ["password sunshine", "sunshine"],
    ["password is letmein", "letmein"],
    ["密码是 sunshine", "sunshine"],
    ["密码是 阳光123", "阳光123"],
    ["Invite studio as editor. Owner: client. password is sunshine", "sunshine"]
  ];
  cases.forEach(function (entry) {
    const report = engine.analyze(entry[0]);
    assert.equal(report.ready, false, entry[0]);
    assert.equal(JSON.stringify(report).includes(entry[1]), false, entry[0]);
  });
});

test("a send-password request with a pasted value stays a request and hides the value", function () {
  const report = engine.analyze("please send the password sunshine");
  assert.equal(report.items[0].kind, "secret_request");
  assert.equal(report.secretPaste, false);
  assert.equal(JSON.stringify(report).includes("sunshine"), false);
  assert.equal(report.flags.some(function (flag) { return flag.code === "SECRET_REQUEST"; }), true);
});

test("status wording after a password label is not a pasted secret", function () {
  ["password required", "password is required", "password missing"].forEach(function (line) {
    const report = engine.analyze(line);
    assert.equal(report.secretPaste, false, line);
    assert.equal(report.items[0].line, line, line);
  });
});

test("quoted values and Chinese 为 values are absent from the report", function () {
  const cases = [
    ["password is \"sunshine\"", "sunshine"],
    ["password is 'sunshine'", "sunshine"],
    ["password is “sunshine”", "sunshine"],
    ["密码是“阳光123”", "阳光123"],
    ["Invite studio as editor. Owner: client. password is \"sunshine\"", "sunshine"],
    ["密码为 abc123", "abc123"],
    ["密钥为 abc123", "abc123"]
  ];
  cases.forEach(function (entry) {
    const report = engine.analyze(entry[0]);
    assert.equal(engine.looksLikeSecret(entry[0]), true, entry[0]);
    assert.equal(report.ready, false, entry[0]);
    assert.equal(JSON.stringify(report).includes(entry[1]), false, entry[0]);
  });
});
