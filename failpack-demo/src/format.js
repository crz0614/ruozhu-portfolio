/**
 * Output formatters and the offline token estimator.
 *
 * Token estimation
 * ----------------
 * failpack never calls a tokenizer or a network service. It estimates tokens as
 *
 *     tokens = ceil(utf8ByteLength / 3.7)
 *
 * 3.7 bytes per token is a middle-ground heuristic for English text and source
 * code with common BPE tokenizers (which average roughly 3.5-4.5 bytes per
 * token on CI logs). Treat the numbers as consistent estimates for comparing
 * before/after sizes, not as exact billing counts.
 */

export const BYTES_PER_TOKEN = 3.7;

export function byteLength(text) {
  return new TextEncoder().encode(String(text ?? "")).length;
}

export function estimateTokens(text) {
  const s = String(text ?? "");
  if (s.length === 0) return 0;
  return Math.ceil(byteLength(s) / BYTES_PER_TOKEN);
}

export function countLines(text) {
  const s = String(text ?? "");
  if (s.length === 0) return 0;
  const n = s.split("\n").length;
  return s.endsWith("\n") ? n - 1 : n;
}

const fmt = (n) => Number(n).toLocaleString("en-US");

export function savingsPercent(before, after) {
  if (!before) return 0;
  return Math.max(0, Math.round((1 - after / before) * 1000) / 10);
}

function headerLines(p) {
  const h = [];
  const det = p.runner && p.runner !== p.format && p.runner !== "generic" ? p.format + " / " + p.runner : p.format;
  h.push("- Detected format: " + det);
  if (p.failingStep) h.push("- Failing step: " + p.failingStep);
  if (p.command) h.push("- Command: " + p.command);
  if (p.exitCode !== null && p.exitCode !== undefined) h.push("- Exit code: " + p.exitCode);
  if (p.secretsRedacted > 0) h.push("- Secrets redacted: " + p.secretsRedacted);
  h.push(
    "- Size: " + fmt(p.input.lines) + " → " + fmt(p.outputLines ?? 0) + " lines, ~" +
      fmt(p.input.tokens) + " → ~" + fmt(p.outputTokens ?? 0) + " tokens (" +
      savingsPercent(p.input.tokens, p.outputTokens ?? 0) + "% saved)",
  );
  return h;
}

function gitLines(git) {
  if (!git) return [];
  const out = [];
  if (git.branch) out.push("- Branch: " + git.branch);
  if (git.commit) out.push("- Last commit: " + git.commit);
  if (git.diffStat && git.diffStat.length) {
    out.push("- Uncommitted changes (git diff --stat):");
    for (const l of git.diffStat) out.push("    " + l);
  }
  return out;
}

/**
 * Render the Markdown packet.
 * @param {object} p packet data
 * @param {Array} body selected body lines
 */
export function renderMarkdown(p, body) {
  const parts = [];
  parts.push("# failpack debug packet", "");
  parts.push(...headerLines(p));
  const g = gitLines(p.git);
  if (g.length) parts.push(...g);
  parts.push("");
  if (p.primaryError) {
    parts.push("## Primary error", "", p.primaryError, "");
  }
  parts.push("## Log excerpt", "", "~~~text");
  if (body.length === 0) parts.push(p.empty ? "(empty input)" : "(no relevant lines found)");
  for (const l of body) parts.push(l.text.replace(/\s+$/, ""));
  parts.push("~~~", "");
  return parts.join("\n");
}

export function renderJson(p, body) {
  const obj = {
    tool: "failpack",
    format: p.format,
    runner: p.runner,
    failingStep: p.failingStep ?? null,
    command: p.command ?? null,
    exitCode: p.exitCode ?? null,
    primaryError: p.primaryError ?? null,
    secretsRedacted: p.secretsRedacted,
    redactionsByType: p.redactionsByType,
    input: p.input,
    output: {
      lines: p.outputLines ?? 0,
      bytes: p.outputBytes ?? 0,
      tokens: p.outputTokens ?? 0,
      tokensSavedPercent: savingsPercent(p.input.tokens, p.outputTokens ?? 0),
    },
    stats: {
      noiseLinesDropped: p.noiseDropped,
      duplicateLinesFolded: p.duplicatesFolded,
      linesTrimmedForBudget: p.trimmedForBudget ?? 0,
      budget: p.budget,
    },
    git: p.git ?? null,
    excerpt: body.map((l) => l.text.replace(/\s+$/, "")),
    tokenEstimator: "ceil(utf8Bytes / 3.7)",
  };
  return JSON.stringify(obj, null, 2) + "\n";
}

export const PROMPT_INSTRUCTION =
  "Debug this CI failure: identify the root cause from the packet below and propose the smallest code or config change that fixes it.";

export function renderPrompt(p, body) {
  return PROMPT_INSTRUCTION + "\n\n" + renderMarkdown(p, body);
}

export function render(formatName, p, body) {
  if (formatName === "json") return renderJson(p, body);
  if (formatName === "prompt") return renderPrompt(p, body);
  return renderMarkdown(p, body);
}

export function renderStats(p) {
  const pct = savingsPercent(p.input.tokens, p.output.tokens);
  const lines = [
    "failpack: " + fmt(p.input.lines) + " → " + fmt(p.output.lines) + " lines | " +
      fmt(p.input.bytes) + " → " + fmt(p.output.bytes) + " bytes | ~" +
      fmt(p.input.tokens) + " → ~" + fmt(p.output.tokens) + " tokens (" + pct + "% saved)",
  ];
  const extra = [];
  if (p.secretsRedacted) extra.push(p.secretsRedacted + " secret" + (p.secretsRedacted === 1 ? "" : "s") + " redacted");
  if (p.duplicatesFolded) extra.push(p.duplicatesFolded + " duplicate lines folded");
  if (p.noiseDropped) extra.push(p.noiseDropped + " noise lines dropped");
  if (extra.length) lines.push("failpack: " + extra.join(", "));
  return lines.join("\n") + "\n";
}
