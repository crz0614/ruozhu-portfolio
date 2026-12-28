import { PROJECT_TYPES, INTEGRATIONS, buildQuote } from "./engine.js";

const $ = (id) => document.getElementById(id);
const state = {
  projectType: "web",
  integrations: new Set(["auth"]),
  rush: false,
};

function selectedIntegrations() {
  return [...state.integrations];
}

function renderChoices() {
  $("projectTypes").innerHTML = Object.values(PROJECT_TYPES).map((type) => (
    `<button type="button" class="choice" data-type="${type.id}" aria-pressed="${state.projectType === type.id}">${type.label}</button>`
  )).join("");
  $("integrations").innerHTML = Object.values(INTEGRATIONS).map((item) => (
    `<label class="check"><input type="checkbox" data-integration="${item.id}" ${state.integrations.has(item.id) ? "checked" : ""}> ${item.label}</label>`
  )).join("");
}

function renderQuote() {
  const quote = buildQuote({
    projectType: state.projectType,
    description: $("description").value,
    integrations: selectedIntegrations(),
    rush: $("rush").checked,
  });
  $("range").textContent = quote.rangeLabel;
  $("timeline").textContent = quote.timelineLabel;
  $("disclaimer").textContent = quote.disclaimer;
  $("scopeList").innerHTML = quote.scope.map((line) => `<div class="item">${line}</div>`).join("");
  $("milestoneList").innerHTML = quote.milestones.map((item) => (
    `<div class="item"><header><b>${item.name}</b><span class="tag">${item.window}</span></header><span class="muted">${item.detail}</span></div>`
  )).join("");
  $("brief").textContent = quote.brief;
  $("emailCta").href = "mailto:chenruozhu0614@gmail.com?subject=" + encodeURIComponent("Project brief: " + quote.type.label) + "&body=" + encodeURIComponent(quote.brief);
}

$("projectTypes").addEventListener("click", (event) => {
  const button = event.target.closest("[data-type]");
  if (!button) return;
  state.projectType = button.dataset.type;
  renderChoices();
  renderQuote();
});
$("integrations").addEventListener("change", (event) => {
  const input = event.target.closest("[data-integration]");
  if (!input) return;
  if (input.checked) state.integrations.add(input.dataset.integration);
  else state.integrations.delete(input.dataset.integration);
  renderQuote();
});
$("description").addEventListener("input", renderQuote);
$("rush").addEventListener("change", renderQuote);
$("copyBrief").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText($("brief").textContent || "");
    $("status").textContent = "Proposal brief copied.";
    $("status").dataset.bad = "false";
  } catch {
    $("status").textContent = "Clipboard access was blocked. Select the brief and copy it manually.";
    $("status").dataset.bad = "true";
  }
});

renderChoices();
renderQuote();
