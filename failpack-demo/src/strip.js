/**
 * Log normalization: ANSI stripping, carriage-return progress cleanup,
 * GitHub Actions timestamp / "job\tstep\t" prefix parsing and workflow commands.
 */

// CSI sequences, OSC sequences, charset selection, and other two-byte escapes.
const ANSI_RE =
  // eslint-disable-next-line no-control-regex
  /[\u001B\u009B](?:\][^\u0007\u001B]*(?:\u0007|\u001B\\)|\[[0-?]*[ -/]*[@-~]|[ -/]*[0-~])/g;

export function stripAnsi(text) {
  return text.replace(ANSI_RE, "");
}

/**
 * Resolve carriage returns the way a terminal would: each "\r" moves the cursor
 * back to column 0 and subsequent characters overwrite what was there.
 * "\r\n" line endings are normalized first.
 */
export function resolveCarriageReturns(line) {
  if (!line.includes("\r")) return line;
  let s = line.replace(/\r+\n?$/, "");
  if (!s.includes("\r")) return s;
  const parts = s.split("\r");
  let buf = [];
  for (const part of parts) {
    const chars = Array.from(part);
    for (let i = 0; i < chars.length; i++) buf[i] = chars[i];
    // A shorter overwrite leaves the tail of the previous content visible on a
    // real terminal, but for progress bars the newest text is what matters, so
    // trailing leftovers are dropped when the new segment is non-empty.
    if (chars.length > 0 && chars.length < buf.length) buf = buf.slice(0, chars.length);
  }
  return buf.join("");
}

const TS = String.raw`\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z`;
const GH_PREFIX_RE = new RegExp(
  String.raw`^(?:([^\t\n]{1,200})\t([^\t\n]{0,200})\t)?(?:\uFEFF)?(` + TS + String.raw`)(?: |$)`,
);

const CMD_RE = /^##\[(group|endgroup|error|warning|notice|debug|command|section|start-action|end-action)\](.*)$/;

/**
 * Normalize raw log text into structured lines.
 * @returns {{ lines: Array<{text: string, raw: string, n: number, job?: string, step?: string, ts?: string, kind?: string, group?: string}>, meta: object }}
 */
export function normalizeLog(rawText) {
  let text = String(rawText ?? "");
  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
  text = text.replace(/\r\n/g, "\n");
  const hadAnsi = ANSI_RE.test(text);
  ANSI_RE.lastIndex = 0;
  const rawLines = text.split("\n");
  if (rawLines.length && rawLines[rawLines.length - 1] === "") rawLines.pop();

  const lines = [];
  const meta = {
    hadAnsi,
    githubActions: false,
    ghPrefix: false,
    groups: [],
    annotations: [],
    jobs: new Set(),
    steps: [],
  };
  let currentGroup = null;
  let currentStep = null;

  rawLines.forEach((rawLine, idx) => {
    // Parse the GitHub Actions prefix before resolving carriage returns, since a
    // progress-bar rewrite starts at column 0 and would otherwise erase it.
    let line = stripAnsi(rawLine);
    const entry = { text: line, raw: rawLine, n: idx + 1 };

    const m = GH_PREFIX_RE.exec(line);
    if (m) {
      meta.githubActions = true;
      if (m[1] !== undefined) {
        meta.ghPrefix = true;
        entry.job = m[1];
        entry.step = m[2];
        meta.jobs.add(m[1]);
        if (m[2] && m[2] !== currentStep) {
          currentStep = m[2];
          meta.steps.push({ step: m[2], job: m[1], line: idx + 1 });
        }
      }
      entry.ts = m[3];
      line = line.slice(m[0].length);
    }
    line = resolveCarriageReturns(line);
    // Drop remaining non-printable control chars except tab.
    line = line.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
    entry.text = line;

    const c = CMD_RE.exec(line.trim());
    if (c) {
      meta.githubActions = true;
      const [, cmd, rest] = c;
      if (cmd === "group") {
        currentGroup = rest.trim();
        meta.groups.push({ name: currentGroup, start: idx + 1, step: entry.step });
        entry.kind = "group";
        entry.text = currentGroup;
      } else if (cmd === "endgroup") {
        entry.kind = "endgroup";
        entry.text = "";
        currentGroup = null;
      } else if (cmd === "error" || cmd === "warning" || cmd === "notice") {
        entry.kind = cmd;
        // Annotations look like: file=src/a.ts,line=3,col=2::message
        const ann = /^(.*?)::(.*)$/.exec(rest);
        let msg = rest;
        if (ann && /(^|,)\s*(file|line|col|title)=/.test(ann[1])) {
          msg = ann[2];
          entry.annotationProps = ann[1];
        }
        entry.text = msg.replace(/%0A/g, "\n").replace(/%0D/g, "\r").replace(/%25/g, "%");
        meta.annotations.push({ level: cmd, message: entry.text, line: idx + 1, step: entry.step, group: currentGroup });
      } else {
        entry.kind = cmd;
        entry.text = rest;
      }
    }
    if (currentGroup) entry.group = currentGroup;
    // Multi-line annotation messages
    if (entry.text.includes("\n")) {
      const sub = entry.text.split("\n");
      sub.forEach((t, i) => lines.push({ ...entry, text: t, continuation: i > 0 }));
    } else {
      lines.push(entry);
    }
  });

  meta.jobs = [...meta.jobs];
  return { lines, meta };
}
