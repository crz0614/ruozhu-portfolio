import { createDesk, draftReply, recordAction } from "./engine.js";

const $ = (id) => document.getElementById(id);
let state = createDesk();
let selectedId = state.tickets[0].id;

function selectedTicket() {
  return state.tickets.find((ticket) => ticket.id === selectedId) || state.tickets[0];
}

function renderList() {
  $("ticketList").innerHTML = state.tickets.map((ticket) => (
    `<button type="button" class="item" data-ticket="${ticket.id}" aria-pressed="${ticket.id === selectedId}">
      <header><b>${ticket.subject}</b><span class="tag ${ticket.priority}">${ticket.priority}</span></header>
      <span class="muted">${ticket.customer} · ${ticket.language.toUpperCase()} · ${ticket.intent.replaceAll("_", " ")}</span>
    </button>`
  )).join("");
}

function renderDetail() {
  const ticket = selectedTicket();
  $("ticketSubject").textContent = ticket.subject;
  $("ticketMeta").textContent = `${ticket.id} · ${ticket.order} · ${ticket.customer} · ${ticket.language.toUpperCase()}`;
  $("ticketBody").textContent = ticket.body;
  $("intent").textContent = ticket.intent.replaceAll("_", " ");
  $("priority").textContent = ticket.priority;
  $("queue").textContent = ticket.queue;
  $("replyDraft").textContent = draftReply(ticket);
}

function renderAudit() {
  $("auditList").innerHTML = state.audit.length
    ? state.audit.map((entry) => `<div class="item"><b>${entry.action.replaceAll("_", " ")}</b><span class="muted">${entry.ticketId} · ${entry.note}</span></div>`).join("")
    : `<p class="muted">No demo audit events yet. Draft a reply or toggle a refund/exchange review.</p>`;
}

function render() {
  renderList();
  renderDetail();
  renderAudit();
}

$("ticketList").addEventListener("click", (event) => {
  const button = event.target.closest("[data-ticket]");
  if (!button) return;
  selectedId = button.dataset.ticket;
  $("status").textContent = "Sample ticket selected. Triage and reply draft updated.";
  $("status").dataset.bad = "false";
  render();
});

$("draftReply").addEventListener("click", () => {
  state = recordAction(state, selectedId, "reply_drafted");
  $("status").textContent = "Reply draft generated from the sample ticket.";
  $("status").dataset.bad = "false";
  render();
});

$("refundToggle").addEventListener("change", () => {
  if (!$("refundToggle").checked) return;
  state = recordAction(state, selectedId, "refund_review");
  $("status").textContent = "Refund review added to the demo audit trail.";
  render();
});

$("exchangeToggle").addEventListener("change", () => {
  if (!$("exchangeToggle").checked) return;
  state = recordAction(state, selectedId, "exchange_hold");
  $("status").textContent = "Exchange hold added to the demo audit trail.";
  render();
});

$("copyReply").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText($("replyDraft").textContent || "");
    $("status").textContent = "Reply draft copied.";
    $("status").dataset.bad = "false";
  } catch {
    $("status").textContent = "Clipboard access was blocked. Select the draft and copy it manually.";
    $("status").dataset.bad = "true";
  }
});

render();
