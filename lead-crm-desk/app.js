import { SAMPLE_LEADS, buildSequence, exportLeadsCsv, exportSequenceCsv, filterLeads, listLeads } from "./engine.js";

const $ = (id) => document.getElementById(id);
const leads = listLeads(SAMPLE_LEADS);
const state = { selectedId: "", tone: "direct", angle: "workflow" };

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function download(filename, text, type) {
  const blob = new Blob([text], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function currentFilters() {
  return {
    query: $("query").value,
    industry: $("industry").value,
    budget: $("budget").value,
    minScore: $("minScore").value,
  };
}

function visibleLeads() {
  return filterLeads(leads, currentFilters());
}

function selectedLead() {
  return leads.find((lead) => lead.id === state.selectedId) || null;
}

function renderFilters() {
  const industries = [...new Set(leads.map((lead) => lead.industry))];
  $("industry").innerHTML = `<option value="all">All industries</option>` + industries.map((industry) => (
    `<option value="${escapeHtml(industry)}">${escapeHtml(industry)}</option>`
  )).join("");
}

function renderTable() {
  const rows = visibleLeads();
  $("leadBody").innerHTML = rows.length
    ? rows.map((lead) => (
      `<tr data-lead="${lead.id}" aria-selected="${lead.id === state.selectedId}">
        <td><b>${escapeHtml(lead.company)}</b><div class="muted">${escapeHtml(lead.contact)}</div></td>
        <td>${escapeHtml(lead.industry)}</td>
        <td>${escapeHtml(lead.budgetLabel)}</td>
        <td class="score">${lead.fitScore}</td>
      </tr>`
    )).join("")
    : `<tr><td colspan="4">No sample leads match these filters.</td></tr>`;
}

function sequenceText(sequence) {
  return sequence.steps.map((step) => `Step ${step.step}: ${step.subject}\n\n${step.body}`).join("\n\n---\n\n");
}

function renderDrawer() {
  const lead = selectedLead();
  const drawer = $("drawer");
  if (!lead) {
    drawer.classList.remove("open");
    drawer.hidden = true;
    return;
  }
  const sequence = buildSequence(lead, { tone: state.tone, angle: state.angle });
  drawer.hidden = false;
  drawer.classList.add("open");
  $("drawerTitle").textContent = lead.company;
  $("drawerMeta").textContent = lead.id + " · " + lead.contact + " · fictional sample lead";
  $("fitScore").textContent = String(lead.fitScore);
  $("leadIndustry").textContent = lead.industry;
  $("leadBudget").textContent = lead.budgetLabel;
  $("scoreList").innerHTML = lead.scoreBreakdown.map((item) => (
    `<div class="item"><header><b>${escapeHtml(item.label)}</b><span class="score">${item.value}</span></header></div>`
  )).join("");
  $("stackList").innerHTML = lead.techStack.map((item) => `<span class="tag">${escapeHtml(item)}</span>`).join("");
  $("signalList").innerHTML = [...lead.hiringSignals, ...lead.productSignals].map((item) => (
    `<div class="item">${escapeHtml(item)}</div>`
  )).join("") || `<p class="muted">No sample hiring or product signals listed.</p>`;
  $("sequenceList").innerHTML = sequence.steps.map((step) => (
    `<div class="item"><header><b>Step ${step.step}</b><span class="tag">${escapeHtml(step.subject)}</span></header><pre>${escapeHtml(step.body)}</pre></div>`
  )).join("");
  document.querySelectorAll("[data-tone]").forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.tone === state.tone ? "true" : "false");
  });
  document.querySelectorAll("[data-angle]").forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.angle === state.angle ? "true" : "false");
  });
}

$("leadBody").addEventListener("click", (event) => {
  const row = event.target.closest("[data-lead]");
  if (!row) return;
  state.selectedId = row.dataset.lead;
  $("status").textContent = "Sample lead opened. Sequence drafts stay in this browser.";
  $("status").dataset.bad = "false";
  renderTable();
  renderDrawer();
});

["query", "industry", "budget", "minScore"].forEach((id) => {
  $(id).addEventListener("input", () => {
    renderTable();
    $("status").textContent = visibleLeads().length + " sample leads match the current filters.";
  });
});

function closeDrawer() {
  state.selectedId = "";
  renderTable();
  renderDrawer();
}

$("closeDrawer").addEventListener("click", closeDrawer);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && state.selectedId) closeDrawer();
});

$("drawer").addEventListener("click", (event) => {
  if (event.target === $("drawer")) closeDrawer();
});

document.querySelectorAll("[data-tone]").forEach((button) => {
  button.addEventListener("click", () => {
    state.tone = button.dataset.tone;
    renderDrawer();
  });
});

document.querySelectorAll("[data-angle]").forEach((button) => {
  button.addEventListener("click", () => {
    state.angle = button.dataset.angle;
    renderDrawer();
  });
});

$("copySequence").addEventListener("click", async () => {
  const lead = selectedLead();
  if (!lead) return;
  try {
    await navigator.clipboard.writeText(sequenceText(buildSequence(lead, state)));
    $("status").textContent = "Sample sequence copied.";
    $("status").dataset.bad = "false";
  } catch {
    $("status").textContent = "Clipboard access was blocked. Copy the drafts manually.";
    $("status").dataset.bad = "true";
  }
});

$("exportSequence").addEventListener("click", () => {
  const lead = selectedLead();
  if (!lead) return;
  download("demo-lead-sequence.csv", exportSequenceCsv(lead, buildSequence(lead, state)), "text/csv;charset=utf-8");
  $("status").textContent = "Sample sequence CSV downloaded.";
});

$("exportLeads").addEventListener("click", () => {
  download("demo-leads.csv", exportLeadsCsv(visibleLeads()), "text/csv;charset=utf-8");
  $("status").textContent = "Filtered sample leads CSV downloaded.";
});

renderFilters();
renderTable();
