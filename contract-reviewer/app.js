import { SAMPLE_CONTRACTS, reviewContract } from "./engine.js";

const $ = (id) => document.getElementById(id);
const state = { sampleId: "saas_msa" };

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function highlightHtml(text, risks) {
  let html = escapeHtml(text);
  const excerpts = [...new Set(risks.map((risk) => risk.excerpt))].sort((a, b) => b.length - a.length);
  for (const excerpt of excerpts) {
    const severity = risks.find((risk) => risk.excerpt === excerpt)?.severity === "medium" ? "medium" : "high";
    html = html.replaceAll(escapeHtml(excerpt), `<mark class="risk-${severity}">${escapeHtml(excerpt)}</mark>`);
  }
  return html;
}

function download(filename, text) {
  const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function renderChoices() {
  $("sampleChoices").innerHTML = Object.values(SAMPLE_CONTRACTS).map((sample) => (
    `<button type="button" class="choice" data-sample="${sample.id}" aria-pressed="${state.sampleId === sample.id}">${sample.title.replace("Sample ", "")}</button>`
  )).join("");
}

function renderReview(review) {
  $("riskCount").textContent = String(review.risks.length);
  $("partyCount").textContent = String(review.facts.parties.length);
  $("factBody").innerHTML = [
    ["Parties", review.facts.parties.join("; ") || "Not extracted"],
    ["Dates", review.facts.dates.join("; ") || "Not extracted"],
    ["Amounts", review.facts.amounts.join("; ") || "Not extracted"],
    ["Payment terms", review.facts.paymentTerms.join("; ") || "Not extracted"],
  ].map(([field, value]) => `<tr><td>${field}</td><td>${escapeHtml(value)}</td></tr>`).join("");
  $("highlighted").innerHTML = highlightHtml(review.text, review.risks);
  $("redlineList").innerHTML = review.risks.length
    ? review.risks.map((risk) => (
      `<div class="item"><header><b>${escapeHtml(risk.label)}</b><span class="tag ${risk.severity}">${risk.severity}</span></header>
        <div class="redline"><div><span class="muted">Original sample clause</span><p>${escapeHtml(risk.excerpt)}</p></div>
        <div><span class="muted">Suggested redline</span><p>${escapeHtml(risk.suggestion)}</p></div></div>
        <span class="muted">${escapeHtml(risk.why)}</span></div>`
    )).join("")
    : `<p class="muted">No demo risk patterns matched this text.</p>`;
  $("memo").textContent = review.memo;
  $("emailCta").href = "mailto:chenruozhu0614@gmail.com?subject=" + encodeURIComponent("Contract review demo") + "&body=" + encodeURIComponent(review.memo);
}

function currentReview(usePaste) {
  if (usePaste) {
    state.sampleId = "";
    renderChoices();
    return reviewContract({ text: $("contractText").value, title: "Pasted sample text" });
  }
  const sample = SAMPLE_CONTRACTS[state.sampleId] || SAMPLE_CONTRACTS.saas_msa;
  $("contractText").value = sample.text;
  return reviewContract({ sampleId: sample.id });
}

$("sampleChoices").addEventListener("click", (event) => {
  const button = event.target.closest("[data-sample]");
  if (!button) return;
  state.sampleId = button.dataset.sample;
  renderChoices();
  renderReview(currentReview(false));
  $("status").textContent = "Sample contract loaded. Demo risk flags updated.";
  $("status").dataset.bad = "false";
});

$("runReview").addEventListener("click", () => {
  renderReview(currentReview(!state.sampleId));
  $("status").textContent = "Demo review updated from the current text.";
});

$("usePaste").addEventListener("click", () => {
  renderReview(currentReview(true));
  $("status").textContent = "Pasted text reviewed in this browser. Not legal advice.";
});

$("copyMemo").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText($("memo").textContent || "");
    $("status").textContent = "Review memo copied.";
    $("status").dataset.bad = "false";
  } catch {
    $("status").textContent = "Clipboard access was blocked. Select the memo and copy it manually.";
    $("status").dataset.bad = "true";
  }
});

$("exportMemo").addEventListener("click", () => {
  download("demo-contract-review-memo.md", $("memo").textContent || "");
  $("status").textContent = "Markdown review memo downloaded.";
  $("status").dataset.bad = "false";
});

renderChoices();
renderReview(currentReview(false));
