/**
 * Format detection, noise filtering, duplicate folding, failure metadata
 * extraction, stack-frame filtering and token-budget trimming.
 */
import { estimateTokens } from "./format.js";

/* ------------------------------------------------------------------ */
/* Format detection                                                    */
/* ------------------------------------------------------------------ */

export const FORMATS = ["github-actions", "docker", "vitest-jest", "pytest", "go-test", "cargo", "tsc", "generic"];

export function detectFormat(lines, meta) {
  const texts = lines.map((l) => l.text);
  const joined = texts.join("\n");
  const scores = { docker: 0, "vitest-jest": 0, pytest: 0, "go-test": 0, cargo: 0, tsc: 0 };

  if (texts.some((t) => /^#\d+ /.test(t))) scores.docker += 3;
  if (/ERROR: failed to (solve|build)/.test(joined)) scores.docker += 3;
  if (/^Dockerfile:\d+/m.test(joined)) scores.docker += 2;
  if (/docker buildx|buildkit/i.test(joined)) scores.docker += 1;

  if (/^\s*(FAIL|PASS)\s+\S+\.(test|spec)\.[cm]?[jt]sx?/m.test(joined)) scores["vitest-jest"] += 3;
  if (/\b(Vitest|vitest|Jest|jest)\b/.test(joined)) scores["vitest-jest"] += 2;
  if (/^\s*(Tests|Test Suites):?\s+.*\d+ (failed|passed)/m.test(joined)) scores["vitest-jest"] += 2;
  if (/^\s*(✕|×|✓|✗)\s/m.test(joined)) scores["vitest-jest"] += 1;
  if (/● .*›/.test(joined)) scores["vitest-jest"] += 2;

  if (/=+ (FAILURES|short test summary info|test session starts) =+/.test(joined)) scores.pytest += 4;
  if (/^_{5,} .+ _{5,}$/m.test(joined)) scores.pytest += 2;
  if (/^FAILED \S+::/m.test(joined)) scores.pytest += 3;
  if (/^E\s{2,}/m.test(joined)) scores.pytest += 1;

  if (/^--- FAIL: /m.test(joined)) scores["go-test"] += 4;
  if (/^(FAIL|ok)\s+\S+\s+[\d.]+s/m.test(joined)) scores["go-test"] += 2;
  if (/^=== RUN\s/m.test(joined)) scores["go-test"] += 2;
  if (/^panic: /m.test(joined)) scores["go-test"] += 1;

  if (/^error\[E\d+\]:/m.test(joined)) scores.cargo += 4;
  if (/^\s*(Compiling|Running) \S+ v\d/m.test(joined)) scores.cargo += 2;
  if (/^error: could not compile/m.test(joined)) scores.cargo += 3;
  if (/^test result: FAILED/m.test(joined)) scores.cargo += 3;
  if (/^thread '.*' panicked at/m.test(joined)) scores.cargo += 2;

  const tscErrors = texts.filter((t) => /(?:^|\s)error TS\d+:/.test(t)).length;
  if (tscErrors) scores.tsc += 3 + Math.min(tscErrors, 3);
  if (scores["vitest-jest"] >= 3) scores.tsc = Math.max(0, scores.tsc - 3);

  let best = "generic";
  let bestScore = 0;
  for (const [k, v] of Object.entries(scores)) {
    if (v > bestScore) {
      best = k;
      bestScore = v;
    }
  }
  const runner = bestScore >= 3 ? best : "generic";
  if (meta?.githubActions) return { format: "github-actions", runner };
  return { format: runner, runner };
}

/* ------------------------------------------------------------------ */
/* Noise filtering                                                     */
/* ------------------------------------------------------------------ */

const NOISE = [
  // npm / pnpm / yarn install chatter
  /^\s*npm (http|timing|verb|sill|info|notice)\b/,
  /^\s*npm warn deprecated\b/i,
  /^\s*Progress: resolved \d+/i,
  /^\s*[⠋⠙⠹⠸⠼⠴⠦⠧⠇⠏]\s/,
  /^\s*(Packages|Progress):\s/,
  /^\s*[+-]{3,}\s*$/,
  /^\s*(added|removed|changed|audited) \d+ packages?/i,
  /^\s*\d+ packages are looking for funding/,
  /^\s*run .npm fund. for details/,
  /^\s*found \d+ vulnerabilities/i,
  /^\s*(npm|pnpm|yarn) (warn|WARN)\b.*(deprecated|peer dep|optional)/i,
  /^\s*Lockfile is up to date/,
  /^\s*(Done in|Already up to date)/,
  /^\s*YN\d{4}:/,
  // pip
  /^\s*(Collecting|Downloading|Using cached|Requirement already satisfied|Installing collected packages|Successfully installed|Preparing metadata|Building wheel|Created wheel|Stored in directory)\b/,
  /^\s*Obtaining file:\/\//,
  /^\s*━+/,
  // apt
  /^\s*(Get:\d+|Hit:\d+|Ign:\d+|Fetched |Reading package lists|Building dependency tree|Reading state information|Selecting previously unselected|Preparing to unpack|Unpacking |Setting up |Processing triggers)/,
  /^\s*\(Reading database/,
  // GitHub Actions runner / cache chatter
  /^\s*(Cache hit|Cache restored|Cache saved|Received \d+ of \d+|Sent \d+ of \d+|Cache Size|Post job cleanup|Cleaning up orphan processes)/i,
  /^\s*\[command\]/,
  /^\s*(Complete job name|Download action repository)/,
  /^\s*(Syncing repository|Getting Git version|Copying '.*' to|Temporarily overriding HOME|Adding repository directory to the safe directory|Deleting the contents of|Initializing the repository|Disabling automatic garbage collection|Setting up auth|Fetching the repository|Determining the checkout info|Checking out the ref)/,
  /^\s*(\/usr\/bin\/git|git version )/,
  /^\s*hint: /i,
  /^\s*\*\s+\[new (branch|tag)\]/,
  /^\s*From https:\/\/github\.com/,
  /^\s*(HEAD is now at|Switched to a new branch|branch '[^']+' set up to track)/,
  /^\s*(Found in cache|Uploaded bytes|Uploaded \d)/i,
  // Docker pull / layer progress
  /^#\d+ sha256:[0-9a-f]+ [\d.]+[kMG]?B \/ [\d.]+[kMG]?B/,
  /^#\d+ extracting sha256:/,
  /^#\d+ sha256:[0-9a-f]+ extracting/,
  /^#\d+ (resolve|DONE \d|CACHED$|CACHED \[|load )/,
  /^#\d+ \[internal\]/,
  /^#\d+ transferring (context|dockerfile)/,
  /^#\d+ writing image|^#\d+ naming to/,
  /^\s*[0-9a-f]{12}: (Pulling|Waiting|Verifying|Download complete|Pull complete|Already exists|Extracting|Downloading)/,
  // Generic progress
  /^\s*\d+%\|/,
  /^\s*\[=*>?\s*\]\s*\d+%/,
  /^\s*$/,
];

const KEEP_ANYWAY = /(error|fail|warn|✖|✕|×|ERR!)/i;

export function isNoise(text) {
  if (KEEP_ANYWAY.test(text) && !/^\s*npm (http|timing|verb|sill)\b/.test(text)) return false;
  return NOISE.some((re) => re.test(text));
}

/* ------------------------------------------------------------------ */
/* Line classification                                                 */
/* ------------------------------------------------------------------ */

const ERROR_PATTERNS = [
  /\berror\b(?!s?\s*[:=]?\s*0\b)/i,
  /\bERR!/,
  /\bFAIL(ED|URE|URES)?\b/,
  /\bfail(ed|ing|ure)\b/i,
  /\bpanic(ked)?\b/,
  /Traceback \(most recent call last\)/,
  /\b\w*(Exception|Error)\b:/,
  /^\s*E\s{2,}/,
  /^\s*(✕|×|✗|✖)\s/,
  /AssertionError|assert(ion)? failed/i,
  /exit(ed with)? code [1-9]/i,
  /Process completed with exit code/,
  /Cannot find (module|name|package)/,
  /\bundefined reference\b|\bfatal:/i,
  /not ok \d+/,
];

const WARN_RE = /\bwarn(ing)?\b|⚠|deprecated/i;

export function isErrorLine(text) {
  if (!text) return false;
  if (/^\s*(0 errors?|no errors|errors?: 0)\b/i.test(text)) return false;
  if (/\b0 errors?\b/i.test(text) && !/\b[1-9]\d* errors?\b/i.test(text)) return false;
  return ERROR_PATTERNS.some((re) => re.test(text));
}

export function isPassingTestLine(text) {
  return /^\s*(✓|✔|√|ok \d+|--- PASS:|PASS\s)/.test(text) || /^\s*test \S+ \.\.\. ok$/.test(text) || /^\s*--- PASS/.test(text);
}

export function isWarningLine(text) {
  return WARN_RE.test(text) && !isErrorLine(text);
}

/* ------------------------------------------------------------------ */
/* Stack frames                                                        */
/* ------------------------------------------------------------------ */

const FRAME_RES = [
  /^\s*at\s.+/, // JS / TS
  /^\s*File ".+", line \d+/, // Python
  /^\s+\S+\.go:\d+/, // Go
  /^\s*\d+:\s+(0x[0-9a-f]+\s+-\s+)?\S+/, // Rust backtrace
];

export function isStackFrame(text) {
  return FRAME_RES.some((re) => re.test(text));
}

const DEP_FRAME_RE =
  /(node_modules|node:internal|node:[a-z_/]+|\(internal\/|site-packages|dist-packages|\/usr\/lib\/python|\/usr\/local\/lib\/python|<frozen |\/usr\/local\/go\/src|\/go\/pkg\/mod|\/rustc\/|\/cargo\/registry|\.cargo\/registry|library\/std\/src|\/\.pnpm\/|\/vendor\/|webpack\/bootstrap|vitest\/dist|\/jest-|@vitest\/|\/chai\/)/;

export function isDependencyFrame(text) {
  return isStackFrame(text) && DEP_FRAME_RE.test(text);
}

/**
 * Collapse runs of dependency / stdlib frames into a single marker line.
 */
export function collapseDependencyFrames(lines) {
  const out = [];
  let run = [];
  const flush = () => {
    if (run.length === 0) return;
    if (run.length === 1) out.push(run[0]);
    else {
      const indent = /^\s*/.exec(run[0].text)[0];
      out.push({ ...run[0], text: indent + "… " + run.length + " dependency/stdlib frames omitted", collapsed: true, priority: 3 });
    }
    run = [];
  };
  for (const l of lines) {
    if (l.frame === "dependency") run.push(l);
    else {
      flush();
      out.push(l);
    }
  }
  flush();
  return out;
}

/* ------------------------------------------------------------------ */
/* Duplicate folding                                                   */
/* ------------------------------------------------------------------ */

/** Normalize a line for duplicate comparison (ignore numbers and hex ids). */
function dupKey(text) {
  return text
    .trim()
    .replace(/0x[0-9a-f]+/gi, "0x#")
    .replace(/\b\d+(\.\d+)?(ms|s|m)?\b/g, "#")
    .replace(/\s+/g, " ");
}

/**
 * Fold consecutive duplicate lines and repeated identical blocks (up to 12 lines).
 * Adds " [×N repeated]" to the last line of the kept occurrence.
 */
export function foldDuplicates(lines) {
  const out = [];
  let i = 0;
  let folded = 0;
  while (i < lines.length) {
    let bestPeriod = 0;
    let bestReps = 0;
    for (let p = 1; p <= 12 && i + p * 2 <= lines.length; p++) {
      let reps = 1;
      while (i + (reps + 1) * p <= lines.length) {
        let same = true;
        for (let k = 0; k < p; k++) {
          const a = lines[i + k];
          const b = lines[i + reps * p + k];
          if (a.gap || b.gap || dupKey(a.text) !== dupKey(b.text) || a.text.trim() === "") {
            same = false;
            break;
          }
        }
        if (!same) break;
        reps++;
      }
      if (reps > 1 && reps * p > bestReps * bestPeriod) {
        bestPeriod = p;
        bestReps = reps;
      }
    }
    if (bestReps > 1) {
      const block = lines.slice(i, i + bestPeriod).map((l) => ({ ...l }));
      const last = block[block.length - 1];
      last.text = last.text.replace(/\s+$/, "") + " [×" + bestReps + " repeated]";
      last.repeats = bestReps;
      out.push(...block);
      folded += (bestReps - 1) * bestPeriod;
      i += bestReps * bestPeriod;
    } else {
      out.push(lines[i]);
      i++;
    }
  }
  return { lines: out, folded };
}

/**
 * Fold non-consecutive repeated lines (e.g. the same warning emitted many times).
 * Keeps the first occurrence and annotates it with the total count.
 */
export function foldScatteredDuplicates(lines, minRepeats = 3) {
  const counts = new Map();
  for (const l of lines) {
    const k = dupKey(l.text);
    if (!k || k.length < 12 || l.gap) continue;
    counts.set(k, (counts.get(k) || 0) + 1);
  }
  const seen = new Set();
  const out = [];
  let folded = 0;
  for (const l of lines) {
    const k = dupKey(l.text);
    const c = counts.get(k) || 0;
    if (!l.gap && c >= minRepeats && k.length >= 12) {
      if (seen.has(k)) {
        folded++;
        continue;
      }
      seen.add(k);
      const copy = { ...l };
      if (!/\[×\d+ repeated\]$/.test(copy.text)) copy.text = copy.text.replace(/\s+$/, "") + " [×" + c + " repeated]";
      out.push(copy);
    } else out.push(l);
  }
  return { lines: out, folded };
}

/* ------------------------------------------------------------------ */
/* Failure metadata                                                    */
/* ------------------------------------------------------------------ */

const EXIT_RES = [
  /Process completed with exit code (\d+)/i,
  /exit(?:ed)? (?:with )?(?:code|status)[: ]+(\d+)/i,
  /exit code[: ]+(\d+)/i,
  /ELIFECYCLE\b.*\bexit code (\d+)/i,
  /command .* returned a non-zero code: (\d+)/i,
  /did not complete successfully: exit code: (\d+)/i,
  /\bexit status (\d+)/i,
];

export function extractExitCode(lines) {
  let found = null;
  for (const l of lines) {
    for (const re of EXIT_RES) {
      const m = re.exec(l.text);
      if (m) {
        found = Number(m[1]);
        break;
      }
    }
  }
  return found;
}

export function extractFailingStep(lines, meta) {
  // 1. "gh run view --log" prefix: the step attached to the last error line.
  const errLines = lines.filter((l) => l.kind === "error" || /Process completed with exit code/.test(l.text));
  for (let i = errLines.length - 1; i >= 0; i--) {
    if (errLines[i].step) return errLines[i].step;
  }
  // 2. Steps seen via prefix: the last step that contains an error.
  if (meta.steps.length) {
    const stepsWithError = new Set(lines.filter((l) => l.step && (isErrorLine(l.text) || l.kind === "error")).map((l) => l.step));
    for (let i = meta.steps.length - 1; i >= 0; i--) {
      if (stepsWithError.has(meta.steps[i].step)) return meta.steps[i].step;
    }
  }
  // 3. Groups: the group that contains the "##[error]" annotation, else the one with most errors.
  if (meta.groups.length) {
    const ann = meta.annotations.filter((a) => a.level === "error" && a.group);
    if (ann.length) return ann[ann.length - 1].group;
    const counts = new Map();
    for (const l of lines) if (l.group && isErrorLine(l.text)) counts.set(l.group, (counts.get(l.group) || 0) + 1);
    let best = null;
    for (const g of meta.groups) {
      const c = counts.get(g.name) || 0;
      if (c > 0 && (!best || c >= best.c)) best = { name: g.name, c };
    }
    if (best) return best.name;
  }
  // 4. Docker failing stage
  for (let i = lines.length - 1; i >= 0; i--) {
    const m = /^#(\d+) ERROR: (.*)$/.exec(lines[i].text);
    if (m) {
      const hdr = lines.find((x) => new RegExp("^#" + m[1] + " \\[").test(x.text));
      if (hdr) return hdr.text.replace(/^#\d+\s+/, "");
      return m[2];
    }
  }
  return null;
}

export function extractCommand(lines, meta, failingStep) {
  if (failingStep) {
    const m = /^Run\s+(.+)$/.exec(failingStep);
    if (m) return m[1].trim();
  }
  // Docker: the RUN instruction of the failing step.
  const dockerErr = lines.find((l) => /^#\d+ ERROR/.test(l.text));
  if (dockerErr) {
    const stepNo = /^#(\d+)/.exec(dockerErr.text)[1];
    for (const l of lines) {
      const m = new RegExp("^#" + stepNo + " \\[[^\\]]+\\] RUN (.+)$").exec(l.text);
      if (m) return "RUN " + m[1].trim();
    }
  }
  // Explicit command echoes: "> cmd", "$ cmd" (but not code frames "> 12 |")
  const candidates = [];
  lines.forEach((l, i) => {
    const m = /^\s*(?:>|\$)\s+(\S.*)$/.exec(l.text);
    if (m && !/^\s*>\s*\d+\s*\|/.test(l.text) && !/^\s*>\s*$/.test(l.text)) candidates.push({ cmd: m[1].trim(), i });
  });
  if (candidates.length) {
    const firstErr = lines.findIndex((l) => isErrorLine(l.text));
    const before = candidates.filter((c) => firstErr < 0 || c.i <= firstErr);
    const pick = before.length ? before[before.length - 1] : candidates[candidates.length - 1];
    if (pick.cmd.length < 200) return pick.cmd;
  }
  // GitHub Actions prints the script of a "run:" step right after the group header.
  if (failingStep) {
    const gi = lines.findIndex((l) => l.kind === "group" && l.text === failingStep);
    if (gi >= 0) {
      const cmds = [];
      for (let k = gi + 1; k < lines.length && cmds.length < 3; k++) {
        if (lines[k].kind === "endgroup" || lines[k].kind === "group") break;
        const t = lines[k].text.trim();
        if (!t || /^shell:|^env:/.test(t)) {
          if (/^env:/.test(t)) break;
          continue;
        }
        cmds.push(t);
      }
      if (cmds.length) return cmds.join(" && ");
    }
  }
  return null;
}

/* ------------------------------------------------------------------ */
/* Primary error selection                                             */
/* ------------------------------------------------------------------ */

const PRIMARY_PRIORITY = [
  { re: /^\s*(AssertionError|assert\b.*)/, w: 10 },
  { re: /^E\s{2,}\s*(assert|AssertionError|\w+Error)/, w: 10 },
  { re: /\b(AssertionError|TypeError|ReferenceError|RangeError|SyntaxError|ValueError|KeyError|AttributeError|ImportError|ModuleNotFoundError|NameError|IndexError|RuntimeError|ZeroDivisionError|FileNotFoundError|PermissionError|OSError)\b/, w: 9 },
  { re: /error TS\d+:/, w: 9 },
  { re: /^error\[E\d+\]:/, w: 9 },
  { re: /^\s*Error:\s+\S/, w: 8 },
  { re: /^\s*(Expected|Received|expected|actual)\b.*[:\-+]/, w: 6 },
  { re: /^--- FAIL: /, w: 8 },
  { re: /panicked at/, w: 8 },
  { re: /^panic: /, w: 8 },
  { re: /^\s*(✕|×|✗|✖|FAIL)\s/, w: 7 },
  { re: /^FAILED /, w: 6 },
  { re: /Cannot find (module|name)/, w: 8 },
  { re: /Process completed with exit code/, w: 1 },
  { re: /\bERR!/, w: 4 },
  { re: /ERROR: failed to solve|did not complete successfully/, w: 5 },
];

export function scoreErrorLine(l) {
  const t = l.text;
  if (/\b0 errors?\b/i.test(t) && !/\b[1-9]\d* errors?\b/i.test(t)) return 0;
  let w = 0;
  for (const p of PRIMARY_PRIORITY) if (p.re.test(t)) w = Math.max(w, p.w);
  if (l.kind === "error") w = Math.max(w, 3);
  if (!w && isErrorLine(t)) w = 3;
  if (isWarningLine(t)) w = Math.min(w, 2);
  return w;
}

/* ------------------------------------------------------------------ */
/* Packet building                                                     */
/* ------------------------------------------------------------------ */

/**
 * Select the relevant lines of a normalized log.
 */
export function selectRelevant(lines, meta, options = {}) {
  const context = Math.max(0, options.context ?? 4);

  const kept = [];
  let noiseDropped = 0;
  for (const l of lines) {
    if (l.kind === "endgroup" || l.kind === "debug" || l.kind === "command") {
      noiseDropped++;
      continue;
    }
    if (l.kind === "group") {
      if (/^Run\s/.test(l.text)) kept.push({ ...l, priority: 4, groupHeader: true });
      else noiseDropped++;
      continue;
    }
    if (l.kind !== "error" && isNoise(l.text)) {
      noiseDropped++;
      continue;
    }
    kept.push({ ...l });
  }

  for (const l of kept) {
    l.score = scoreErrorLine(l);
    if (isStackFrame(l.text)) l.frame = isDependencyFrame(l.text) ? "dependency" : "project";
  }

  const anchorIdx = [];
  kept.forEach((l, i) => {
    if (!l.groupHeader && (l.score >= 3 || l.kind === "error")) anchorIdx.push(i);
  });

  const selected = new Set();
  const mark = (i, pr) => {
    if (i < 0 || i >= kept.length) return;
    const l = kept[i];
    l.priority = Math.min(l.priority ?? 99, pr);
    selected.add(i);
  };

  if (anchorIdx.length === 0) {
    // No clear error marker: fall back to warnings and the tail of the log.
    kept.forEach((l, i) => {
      if (isWarningLine(l.text)) {
        for (let k = i - 1; k <= i + 1; k++) mark(k, 3);
      }
    });
    const tail = Math.max(0, kept.length - Math.max(30, context * 6));
    for (let i = tail; i < kept.length; i++) mark(i, 4);
    for (let i = 0; i < Math.min(3, kept.length); i++) mark(i, 6);
  } else {
    const maxScore = Math.max(...anchorIdx.map((i) => kept[i].score));
    for (const i of anchorIdx) {
      const s = kept[i].score;
      const isPrimary = s >= Math.max(6, maxScore - 1);
      const before = isPrimary ? context : Math.min(context, 2);
      const after = isPrimary ? context + 2 : Math.min(context, 2);
      mark(i, isPrimary ? 0 : s >= 4 ? 1 : 2);
      for (let k = i - before; k < i; k++) if (k >= 0 && !isPassingTestLine(kept[k].text)) mark(k, isPrimary ? 2 : 3);
      for (let k = i + 1; k <= i + after; k++) if (k < kept.length && !isPassingTestLine(kept[k].text)) mark(k, isPrimary ? 2 : 3);
      // Extend forward through stack frames and diff/code snippets following the error.
      let k = i + after + 1;
      const limit = i + 40;
      while (k < kept.length && k <= limit) {
        const t = kept[k].text;
        const frame = kept[k].frame;
        const snippet = /^\s*(\+|-|\||\d+\s*\||❯|➜|E\s{2,}|at\s)/.test(t) || /^\s*(Expected|Received|Caused by|note:|help:|-->)/.test(t);
        if (frame || snippet) mark(k, frame === "project" ? 1 : frame === "dependency" ? 3 : 2);
        else if (!/^\s*$/.test(t)) break;
        k++;
      }
    }
    // Summary lines (test counts, failure summaries) are useful and cheap.
    kept.forEach((l, i) => {
      if (/^\s*(Tests|Test Files|Test Suites|Snapshots)\s+\d|^\s*=+ .*(failed|passed).* =+|^test result:|^FAIL\b/.test(l.text)) mark(i, 2);
    });
    // Warnings unrelated to the failure are intentionally left out: when a log
    // has real errors, lint/deprecation warnings only spend budget.
  }

  // Build ordered selection with gap markers.
  let result = [];
  let prev = -1;
  const sorted = [...selected].sort((a, b) => a - b);
  for (const i of sorted) {
    if (prev >= 0 && i > prev + 1) {
      result.push({ text: "… (" + (i - prev - 1) + (i - prev - 1 === 1 ? " line omitted)" : " lines omitted)"), gap: true, priority: 7, n: kept[prev].n });
    }
    result.push(kept[i]);
    prev = i;
  }

  result = result.filter((l) => !(l.groupHeader && l.priority >= 4));

  result = collapseDependencyFrames(result);
  const scattered = foldScatteredDuplicates(result);
  const foldedRes = foldDuplicates(scattered.lines);

  return {
    lines: foldedRes.lines,
    noiseDropped,
    duplicatesFolded: scattered.folded + foldedRes.folded,
    anchors: anchorIdx.length,
    keptCount: kept.length,
  };
}

function cleanupGaps(lines) {
  const out = [];
  for (const l of lines) {
    if (l.gap && (out.length === 0 || out[out.length - 1].gap)) continue;
    out.push(l);
  }
  while (out.length && out[out.length - 1].gap) out.pop();
  return out;
}

/**
 * Trim packet body lines to fit a token budget.
 * @param {Array} bodyLines lines with priority
 * @param {(lines:Array)=>string} render renders the full packet for a set of body lines
 * @param {number} budget
 */
export function trimToBudget(bodyLines, render, budget) {
  let lines = bodyLines.map((l) => ({ ...l }));
  let text = render(lines);
  if (estimateTokens(text) <= budget) return { lines, text, trimmed: 0 };
  let trimmed = 0;

  // Remove low priority lines first (highest priority number), from the bottom.
  for (let pr = 9; pr >= 2; pr--) {
    while (estimateTokens(text) > budget) {
      let idx = -1;
      for (let i = lines.length - 1; i >= 0; i--) {
        if ((lines[i].priority ?? 3) >= pr && !lines[i].protected) {
          idx = i;
          break;
        }
      }
      if (idx < 0) break;
      lines.splice(idx, 1);
      trimmed++;
      lines = cleanupGaps(lines);
      text = render(lines);
    }
    if (estimateTokens(text) <= budget) break;
  }

  // Still too big: truncate long lines.
  if (estimateTokens(text) > budget) {
    for (const max of [240, 160, 100, 60]) {
      lines = lines.map((l) => (l.text.length > max ? { ...l, text: l.text.slice(0, max - 1) + "…" } : l));
      text = render(lines);
      if (estimateTokens(text) <= budget) break;
    }
  }

  // Last resort: drop lines from the bottom, keeping at least one.
  while (estimateTokens(text) > budget && lines.length > 1) {
    lines.pop();
    trimmed++;
    lines = cleanupGaps(lines);
    text = render(lines);
  }
  if (estimateTokens(text) > budget && lines.length >= 1) {
    let t = lines[0].text;
    while (t.length > 0 && estimateTokens(render([{ ...lines[0], text: t + "…" }])) > budget) t = t.slice(0, Math.max(0, Math.floor(t.length * 0.9) - 1));
    lines = [{ ...lines[0], text: t + "…" }];
    text = render(lines);
  }
  if (estimateTokens(text) > budget) {
    // Budget smaller than the packet skeleton itself: hard-truncate characters.
    lines = [];
    let t = text;
    while (t.length > 0 && estimateTokens(t) > budget) t = t.slice(0, Math.max(0, t.length - Math.ceil(t.length * 0.1) - 1));
    text = t;
  }
  return { lines, text, trimmed };
}
