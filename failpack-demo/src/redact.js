/**
 * Secret redaction. Enabled by default; disable with --no-redact.
 *
 * Covered patterns:
 *  - GitHub tokens: ghp_, gho_, ghu_, ghs_, ghr_, github_pat_
 *  - OpenAI/Anthropic-style keys: sk-..., sk-ant-..., sk-proj-...
 *  - AWS access key ids: AKIA..., ASIA...
 *  - Slack tokens: xoxb-, xoxa-, xoxp-, xoxr-, xoxs-
 *  - npm tokens: npm_...
 *  - JWTs: eyJ...three-part
 *  - Authorization headers: "Bearer <token>", "Basic <token>"
 *  - URL credentials: https://user:password@host
 *  - Assignment values: PASSWORD=, TOKEN=, SECRET=, API_KEY=, *_SECRET: ... (env, YAML, JSON)
 */

const RULES = [
  { name: "github-token", re: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{20,255}\b/g, replace: "[REDACTED:github-token]" },
  { name: "github-pat", re: /\bgithub_pat_[A-Za-z0-9_]{20,255}\b/g, replace: "[REDACTED:github-pat]" },
  { name: "jwt", re: /\beyJ[A-Za-z0-9_-]{5,}\.[A-Za-z0-9_-]{5,}\.[A-Za-z0-9_-]{5,}\b/g, replace: "[REDACTED:jwt]" },
  { name: "slack-token", re: /\bxox[baprs]-[A-Za-z0-9-]{10,255}\b/g, replace: "[REDACTED:slack-token]" },
  { name: "aws-access-key", re: /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/g, replace: "[REDACTED:aws-access-key]" },
  { name: "api-key", re: /\bsk-(?:ant-|proj-|live-|test-)?[A-Za-z0-9_-]{16,}\b/g, replace: "[REDACTED:api-key]" },
  { name: "npm-token", re: /\bnpm_[A-Za-z0-9]{36}\b/g, replace: "[REDACTED:npm-token]" },
  {
    name: "auth-header",
    re: /\b(Bearer|Basic|token)\s+([A-Za-z0-9._~+/=-]{8,})/gi,
    replace: (m, scheme, value) => (/^\[REDACTED/.test(value) ? m : scheme + " [REDACTED:auth]"),
  },
  {
    name: "url-credentials",
    re: /\b([a-z][a-z0-9+.-]*:\/\/[^\s/:@]+):([^\s/@]+)@/gi,
    replace: (m, prefix, pw) => (/^\[REDACTED/.test(pw) ? m : prefix + ":[REDACTED:password]@"),
  },
  {
    name: "assignment",
    // KEY=value, KEY: value, "KEY": "value" where KEY contains PASSWORD, PASSWD, TOKEN, SECRET, API_KEY, APIKEY, PRIVATE_KEY
    re: /((?:^|[^A-Za-z0-9])["']?[A-Za-z0-9_.-]*(?:PASSWORD|PASSWD|TOKEN|SECRET|API_?KEY|PRIVATE_?KEY|ACCESS_?KEY)[A-Za-z0-9_.-]*["']?\s*[:=]\s*)("[^"\n]*"|'[^'\n]*'|[^\s"',;]+)/gi,
    replace: (m, prefix, value) => {
      const bare = value.replace(/^["']|["']$/g, "");
      if (!bare || /^\[REDACTED/.test(bare) || /^\*+$/.test(bare) || /^\$\{\{/.test(bare) || /^\$[A-Z_{]/.test(bare)) return m;
      if (/^(true|false|null|undefined|required|optional)$/i.test(bare)) return m;
      const q = /^["']/.test(value) ? value[0] : "";
      return prefix + q + "[REDACTED:secret]" + q;
    },
  },
];

/**
 * @param {string} text
 * @returns {{ text: string, count: number, byType: Record<string, number> }}
 */
export function redactSecrets(text) {
  let out = String(text ?? "");
  let count = 0;
  const byType = {};
  for (const rule of RULES) {
    out = out.replace(rule.re, (...args) => {
      const replaced = typeof rule.replace === "function" ? rule.replace(...args) : rule.replace;
      if (replaced !== args[0]) {
        count++;
        byType[rule.name] = (byType[rule.name] || 0) + 1;
      }
      return replaced;
    });
  }
  return { text: out, count, byType };
}

export const REDACTION_RULE_NAMES = RULES.map((r) => r.name);
