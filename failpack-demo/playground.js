import { packLog } from "./src/index.js";

const SAMPLES = {
  vitest: {
    file: "examples/github-actions-vitest.log",
    label: "GitHub Actions + Vitest",
  },
  docker: {
    file: "examples/docker-build-fail.log",
    label: "Docker multi-stage build",
  },
  pytest: {
    file: "examples/pytest-fail.log",
    label: "Pytest traceback",
  },
};

const $ = (id) => document.getElementById(id);
const logInput = $("logInput");
const budget = $("budget");
const budgetValue = $("budgetValue");
const redact = $("redact");
const packet = $("packet");
const status = $("status");
const copyBtn = $("copyPacket");

let sampleCache = {};
let activeSample = "vitest";
let sourceText = "";
let timer = 0;

function setStatus(message, bad = false) {
  status.textContent = message;
  status.dataset.bad = bad ? "true" : "false";
}

function formatNumber(n) {
  return Number(n).toLocaleString("en-US");
}

function renderResult(result) {
  $("failingStep").textContent = result.failingStep || "Not detected";
  $("exitCode").textContent = result.exitCode === null || result.exitCode === undefined ? "Not detected" : String(result.exitCode);
  $("primaryError").textContent = result.primaryError || "Not detected";
  $("detectedFormat").textContent = result.runner && result.runner !== result.detectedFormat
    ? `${result.detectedFormat} / ${result.runner}`
    : result.detectedFormat;
  $("linesBefore").textContent = formatNumber(result.input.lines);
  $("linesAfter").textContent = formatNumber(result.outputStats.lines);
  $("tokensBefore").textContent = formatNumber(result.input.tokens);
  $("tokensAfter").textContent = formatNumber(result.outputStats.tokens);
  $("savedPct").textContent = `${result.tokensSavedPercent}%`;
  $("secretsCount").textContent = String(result.secretsRedacted);
  packet.textContent = result.output;
  copyBtn.disabled = !result.output;
}

function compactNow() {
  try {
    const result = packLog(sourceText, {
      format: "md",
      budget: Number(budget.value),
      context: 4,
      redact: redact.checked,
    });
    renderResult(result);
    setStatus("Packet updated in this browser. No log text was uploaded.");
  } catch (error) {
    setStatus(error && error.message ? error.message : "Compaction failed.", true);
  }
}

function scheduleCompact() {
  window.clearTimeout(timer);
  timer = window.setTimeout(compactNow, 80);
}

async function loadSample(name) {
  const sample = SAMPLES[name];
  if (!sample) return;
  activeSample = name;
  document.querySelectorAll("[data-sample]").forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.sample === name ? "true" : "false");
  });
  if (!sampleCache[name]) {
    setStatus(`Loading ${sample.label}…`);
    const response = await fetch(sample.file);
    if (!response.ok) throw new Error(`Could not load ${sample.file}`);
    sampleCache[name] = await response.text();
  }
  sourceText = sampleCache[name];
  logInput.value = sourceText;
  compactNow();
}

document.querySelectorAll("[data-sample]").forEach((button) => {
  button.addEventListener("click", () => {
    loadSample(button.dataset.sample).catch((error) => setStatus(error.message, true));
  });
});

logInput.addEventListener("input", () => {
  document.querySelectorAll("[data-sample]").forEach((button) => button.setAttribute("aria-pressed", "false"));
  activeSample = "custom";
  sourceText = logInput.value;
  scheduleCompact();
});
budget.addEventListener("input", () => {
  budgetValue.textContent = budget.value;
  scheduleCompact();
});
redact.addEventListener("change", scheduleCompact);

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(packet.textContent || "");
    setStatus("Markdown packet copied.");
  } catch {
    const range = document.createRange();
    range.selectNodeContents(packet);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    setStatus("Clipboard access was blocked. The packet is selected so you can copy it.");
  }
});

$("clearLog").addEventListener("click", () => {
  logInput.value = "";
  sourceText = "";
  document.querySelectorAll("[data-sample]").forEach((button) => button.setAttribute("aria-pressed", "false"));
  activeSample = "custom";
  compactNow();
});

loadSample(activeSample).catch((error) => setStatus(error.message, true));
