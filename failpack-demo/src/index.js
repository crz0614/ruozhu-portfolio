/**
 * failpack programmatic API.
 *
 *   import { packLog } from "failpack";
 *   const result = packLog(rawLog, { format: "md", budget: 1500 });
 */
import { normalizeLog } from "./strip.js";
import { redactSecrets } from "./redact.js";
import {
  detectFormat,
  selectRelevant,
  trimToBudget,
  extractExitCode,
  extractFailingStep,
  extractCommand,
  scoreErrorLine,
} from "./extract.js";
import { render, estimateTokens, byteLength, countLines, savingsPercent, renderStats } from "./format.js";

export { stripAnsi, resolveCarriageReturns, normalizeLog } from "./strip.js";
export { redactSecrets } from "./redact.js";
export { detectFormat, foldDuplicates, isNoise } from "./extract.js";
export { estimateTokens, BYTES_PER_TOKEN } from "./format.js";

export const DEFAULTS = { format: "md", budget: 1500, context: 4, redact: true };

function findPrimaryError(body) {
  let best = null;
  for (const l of body) {
    if (l.gap || l.groupHeader) continue;
    const s = l.score ?? scoreErrorLine(l);
    if (s >= 4 && (!best || s > best.s)) best = { s, text: l.text.replace(/\s+\[×\d+ repeated\]$/, "").trim() };
  }
  if (!best) {
    for (const l of body) {
      if (!l.gap && (l.kind === "error" || (l.score ?? 0) >= 3)) {
        best = { s: 3, text: l.text.trim() };
        break;
      }
    }
  }
  return best ? best.text : null;
}

/**
 * Compress a raw CI log into a debug packet.
 *
 * @param {string} rawText raw log text
 * @param {object} [options]
 * @param {"md"|"json"|"prompt"} [options.format="md"]
 * @param {number} [options.budget=1500] hard ceiling on estimated output tokens
 * @param {number} [options.context=4] context lines around error anchors
 * @param {boolean} [options.redact=true] redact secrets
 * @param {object|null} [options.git] optional git info { branch, commit, diffStat: string[] }
 * @returns {{ output: string, format: string, detectedFormat: string, runner: string, failingStep: string|null, command: string|null, exitCode: number|null, primaryError: string|null, secretsRedacted: number, input: object, outputStats: object, stats: object }}
 */
export function packLog(rawText, options = {}) {
  const opts = { ...DEFAULTS, ...options };
  const formatName = ["md", "json", "prompt"].includes(opts.format) ? opts.format : "md";
  const budget = Number.isFinite(opts.budget) && opts.budget > 0 ? Math.floor(opts.budget) : DEFAULTS.budget;
  const context = Number.isFinite(opts.context) && opts.context >= 0 ? Math.floor(opts.context) : DEFAULTS.context;

  const raw = String(rawText ?? "");
  const input = { lines: countLines(raw), bytes: byteLength(raw), tokens: estimateTokens(raw) };

  let secretsRedacted = 0;
  let redactionsByType = {};
  let text = raw;
  if (opts.redact !== false) {
    const r = redactSecrets(raw);
    text = r.text;
    secretsRedacted = r.count;
    redactionsByType = r.byType;
  }

  const { lines, meta } = normalizeLog(text);
  const { format, runner } = detectFormat(lines, meta);
  const exitCode = extractExitCode(lines);
  const failingStep = extractFailingStep(lines, meta);
  const command = extractCommand(lines, meta, failingStep);
  const sel = selectRelevant(lines, meta, { context });
  const primaryError = findPrimaryError(sel.lines);

  const packet = {
    format,
    runner,
    failingStep,
    command,
    exitCode,
    primaryError,
    secretsRedacted,
    redactionsByType,
    input,
    noiseDropped: sel.noiseDropped,
    duplicatesFolded: sel.duplicatesFolded,
    budget,
    git: opts.git ?? null,
    empty: raw.trim().length === 0,
  };

  // The rendered size appears inside the packet header, so iterate until stable.
  let body = sel.lines;
  let out = "";
  const renderWith = (b, trimmed) => {
    let candidate = "";
    let prevTokens = -1;
    let prevLines = -1;
    for (let iter = 0; iter < 5; iter++) {
      const p = {
        ...packet,
        outputLines: countLines(candidate),
        outputTokens: estimateTokens(candidate),
        outputBytes: byteLength(candidate),
        trimmedForBudget: trimmed,
      };
      candidate = render(formatName, p, b);
      const t = estimateTokens(candidate);
      const ln = countLines(candidate);
      if (t === prevTokens && ln === prevLines) break;
      prevTokens = t;
      prevLines = ln;
    }
    return candidate;
  };

  out = renderWith(body, 0);
  let trimmedForBudget = 0;
  if (estimateTokens(out) > budget) {
    const t = trimToBudget(body, (b) => renderWith(b, 0), budget);
    body = t.lines;
    trimmedForBudget = t.trimmed;
    out = renderWith(body, trimmedForBudget);
    // Re-trim if the updated "trimmed" counter changed sizes (rare).
    if (estimateTokens(out) > budget) {
      const t2 = trimToBudget(body, (b) => renderWith(b, trimmedForBudget), budget);
      body = t2.lines;
      trimmedForBudget += t2.trimmed;
      out = renderWith(body, trimmedForBudget);
    }
  }

  if (estimateTokens(out) > budget) {
    // The packet skeleton alone exceeds the budget (possible for tiny budgets).
    while (out.length > 0 && estimateTokens(out) > budget) {
      out = out.slice(0, Math.max(0, out.length - Math.max(1, Math.ceil(out.length * 0.05))));
    }
  }

  const outputStats = { lines: countLines(out), bytes: byteLength(out), tokens: estimateTokens(out) };
  return {
    output: out,
    format: formatName,
    detectedFormat: format,
    runner,
    failingStep,
    command,
    exitCode,
    primaryError,
    secretsRedacted,
    redactionsByType,
    input,
    outputStats,
    tokensSavedPercent: savingsPercent(input.tokens, outputStats.tokens),
    stats: {
      noiseDropped: sel.noiseDropped,
      duplicatesFolded: sel.duplicatesFolded,
      trimmedForBudget,
      budget,
    },
  };
}

export function formatStats(result) {
  return renderStats({
    input: result.input,
    output: result.outputStats,
    secretsRedacted: result.secretsRedacted,
    duplicatesFolded: result.stats.duplicatesFolded,
    noiseDropped: result.stats.noiseDropped,
  });
}

export default packLog;
