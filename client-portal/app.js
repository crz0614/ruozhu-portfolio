import {
  addChangeRequest,
  createPortal,
  invoiceRows,
  setCurrency,
  setDeliverableStatus,
  setPhaseStatus,
} from "./engine.js";

const $ = (id) => document.getElementById(id);
let state = createPortal();

function money(amount, currency) {
  return currency + " " + Number(amount).toLocaleString("en-US");
}

function render() {
  $("projectName").textContent = state.project.name;
  $("projectSummary").textContent = state.project.summary;
  $("phaseList").innerHTML = state.phases.map((phase) => (
    `<div class="item">
      <header><b>${phase.name}</b><span class="tag">${phase.status}</span></header>
      <div class="toolbar">
        <button type="button" class="secondary" data-phase="${phase.id}" data-status="pending">Pending</button>
        <button type="button" class="secondary" data-phase="${phase.id}" data-status="active">Active</button>
        <button type="button" class="secondary" data-phase="${phase.id}" data-status="done">Done</button>
      </div>
    </div>`
  )).join("");
  $("deliverableList").innerHTML = state.deliverables.map((item) => (
    `<div class="item">
      <header><b>${item.name}</b><span class="tag">${item.status.replaceAll("_", " ")}</span></header>
      <div class="toolbar">
        <button type="button" class="secondary" data-deliverable="${item.id}" data-status="approved">Approve</button>
        <button type="button" class="secondary" data-deliverable="${item.id}" data-status="changes_requested">Request changes</button>
      </div>
    </div>`
  )).join("");
  $("changeList").innerHTML = state.changes.map((item) => (
    `<div class="item"><header><b>${item.title}</b><span class="tag">${item.status}</span></header><span class="muted">${item.id}</span></div>`
  )).join("");
  $("invoiceBody").innerHTML = invoiceRows(state).map((row) => (
    `<tr><td>${row.id}</td><td>${row.label}</td><td>${money(row.amount, row.currency)}</td><td>${row.state}</td></tr>`
  )).join("");
  document.querySelectorAll("[data-currency]").forEach((button) => {
    button.setAttribute("aria-pressed", button.dataset.currency === state.currency ? "true" : "false");
  });
}

$("phaseList").addEventListener("click", (event) => {
  const button = event.target.closest("[data-phase]");
  if (!button) return;
  state = setPhaseStatus(state, button.dataset.phase, button.dataset.status);
  $("status").textContent = "Milestone status updated in this demo workspace.";
  render();
});

$("deliverableList").addEventListener("click", (event) => {
  const button = event.target.closest("[data-deliverable]");
  if (!button) return;
  state = setDeliverableStatus(state, button.dataset.deliverable, button.dataset.status);
  $("status").textContent = button.dataset.status === "approved"
    ? "Deliverable approved in the demo workspace."
    : "Change request recorded against the sample deliverable.";
  render();
});

$("changeForm").addEventListener("submit", (event) => {
  event.preventDefault();
  try {
    state = addChangeRequest(state, $("changeTitle").value);
    $("changeTitle").value = "";
    $("status").textContent = "Change request added to the demo log.";
    $("status").dataset.bad = "false";
    render();
  } catch (error) {
    $("status").textContent = error.message;
    $("status").dataset.bad = "true";
  }
});

document.querySelectorAll("[data-currency]").forEach((button) => {
  button.addEventListener("click", () => {
    state = setCurrency(state, button.dataset.currency);
    $("status").textContent = "Invoice preview switched to " + state.currency.toUpperCase() + ".";
    render();
  });
});

render();
