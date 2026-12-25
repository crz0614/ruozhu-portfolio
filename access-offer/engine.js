(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.AccessOffer = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const SAMPLE = [
    "Fictional sample. Do not paste real credentials.",
    "GitHub repository: invite the studio account as a collaborator with write role. Owner: client engineering lead.",
    "Stripe dashboard: please email the API key to the studio.",
    "Hosting panel: shared admin login for the whole studio.",
    "Analytics: access will be granted later.",
    "DNS registrar: invite the studio account. Owner: client operations."
  ].join("\n");

  const SECRET_PATTERNS = [
    /\bsk_(?:live|test)_[A-Za-z0-9]{8,}\b/,
    /\bAKIA[0-9A-Z]{16}\b/,
    /\bghp_[A-Za-z0-9]{20,}\b/,
    /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/,
    /\b(?:password|passwd|pwd|api[_-]?key|secret|token)\s*[:=]\s*\S+/i,
    /(?:密码|密钥|口令)\s*[:=：]\s*\S+/,
    /\bBearer\s+[A-Za-z0-9._\-]{12,}\b/i
  ];
  const CREDENTIAL_LABEL = "(?:password|passwd|pwd|api[ _-]?key|secret|token|密码|密钥|口令)";
  const PASTED_VALUE = "[\"'“”‘’]?([\\p{L}\\p{N}_\\-./+]{2,})[\"'“”‘’]?";
  const LABELED_SECRET = new RegExp(CREDENTIAL_LABEL + "\\s*(?:is|是|为|:|=|：)\\s*" + PASTED_VALUE, "iu");
  const JUXTAPOSED_SECRET = new RegExp(CREDENTIAL_LABEL + "\\s+" + PASTED_VALUE, "iu");
  const VALUE_STOPWORDS = /^(?:required|missing|needed|later|please|here|send|email|invite|owner|role|login|is|是)$/i;

  const SECRET_REQUEST = /\b(?:send|email|paste|share|text|forward)\b.{0,40}\b(?:password|passwd|api key|secret|token|credential|login)\b|\b(?:password|api key|secret|token)\b.{0,24}\b(?:email|paste|send)\b/i;
  const SHARED_LOGIN = /\bshared (?:admin )?(?:login|account|password)\b|\bsame password\b|\bmaster password\b/i;
  const DEFERRED = /\b(?:later|tbd|to be confirmed|will send|coming soon|when ready)\b/i;
  const INVITE = /\b(?:invite|invitation|add (?:the )?user|grant|collaborator|staff account|role)\b/i;
  const ROLE = /\b(?:viewer|read[- ]only|editor|write|admin|administrator|billing|maintainer|owner role)\b/i;
  const OWNER = /\bowner\s*:/i;
  const DATE = /\b\d{4}-\d{2}-\d{2}\b|\b(?:monday|tuesday|wednesday|thursday|friday|by )\b/i;

  function looksLikeSecretValue(value) {
    return Boolean(value) && !VALUE_STOPWORDS.test(value);
  }

  function pastedSecretValue(line) {
    const text = String(line || "");
    const labeled = text.match(LABELED_SECRET);
    if (labeled && looksLikeSecretValue(labeled[1])) return labeled[1];
    const juxtaposed = text.match(JUXTAPOSED_SECRET);
    if (juxtaposed && looksLikeSecretValue(juxtaposed[1])) return juxtaposed[1];
    return null;
  }

  function redactValue(line, value) {
    return String(line).split(value).join("[redacted]");
  }

  function looksLikeSecret(line) {
    if (SECRET_PATTERNS.some(function (pattern) { return pattern.test(line); })) return true;
    return Boolean(pastedSecretValue(line));
  }

  function classifyLine(raw, index) {
    const line = String(raw || "").trim();
    if (!line) return null;
    if (/^fictional sample/i.test(line) || /^do not paste/i.test(line)) {
      return { index: index, line: line, kind: "note", flags: [] };
    }
    const pastedValue = pastedSecretValue(line);
    if (SECRET_REQUEST.test(line)) {
      const flags = [{ code: "SECRET_REQUEST", severity: "block", text: "This line asks someone to send a password, key, or token. Ask for an invitation instead." }];
      if (!OWNER.test(line)) flags.push({ code: "OWNER_MISSING", severity: "warn", text: "No owner is named for this access item." });
      return {
        index: index,
        line: pastedValue ? redactValue(line, pastedValue) : line,
        kind: "secret_request",
        flags: flags
      };
    }
    if (looksLikeSecret(line)) {
      return {
        index: index,
        line: "[redacted secret-looking text]",
        kind: "secret_paste",
        flags: [{ code: "SECRET_PASTE", severity: "block", text: "This line looks like a credential. Remove it. This page does not accept secrets." }]
      };
    }
    const flags = [];
    let kind = "unclear";
    if (SHARED_LOGIN.test(line)) {
      kind = "shared_login";
      flags.push({ code: "SHARED_LOGIN", severity: "block", text: "A shared login is not an access grant. Prefer a named invitation." });
    } else if (DEFERRED.test(line) && !DATE.test(line)) {
      kind = "deferred";
      flags.push({ code: "DEFERRED", severity: "block", text: "Access is deferred with no date." });
    } else if (INVITE.test(line)) {
      kind = "invite";
      if (!ROLE.test(line)) flags.push({ code: "ROLE_MISSING", severity: "warn", text: "The invitation does not name a role." });
    } else {
      flags.push({ code: "UNCLEAR", severity: "warn", text: "The line does not say whether access is an invitation, a secret request, or a shared login." });
    }
    if (!OWNER.test(line)) flags.push({ code: "OWNER_MISSING", severity: "warn", text: "No owner is named for this access item." });
    return { index: index, line: line, kind: kind, flags: flags };
  }

  function analyze(text) {
    const lines = String(text || "").split(/\r?\n/);
    const items = [];
    lines.forEach(function (line, index) {
      const item = classifyLine(line, index + 1);
      if (item) items.push(item);
    });
    const actionable = items.filter(function (item) { return item.kind !== "note"; });
    const flags = [];
    if (!actionable.length) {
      flags.push({ code: "EMPTY", severity: "block", text: "Paste at least one access item. Do not paste credentials." });
    }
    actionable.forEach(function (item) {
      item.flags.forEach(function (flag) {
        flags.push({ code: flag.code, severity: flag.severity, text: "Line " + item.index + ": " + flag.text });
      });
    });
    const secretPaste = actionable.some(function (item) { return item.kind === "secret_paste"; });
    return {
      items: items,
      flags: flags,
      secretPaste: secretPaste,
      ready: !secretPaste && flags.every(function (flag) { return flag.severity !== "block"; }) && actionable.length > 0 && actionable.every(function (item) {
        return item.kind === "invite" && item.flags.length === 0;
      })
    };
  }

  return { SAMPLE: SAMPLE, analyze: analyze, looksLikeSecret: looksLikeSecret };
});
