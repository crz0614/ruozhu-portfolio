export const SAMPLE_PROJECT = {
  name: "Interactive demo workspace",
  clientLabel: "Sample client workspace",
  summary: "Sample delivery data for a service engagement. Not a real client record.",
};

export const PHASES = [
  { id: "discovery", name: "Discovery", status: "done" },
  { id: "build", name: "Build", status: "active" },
  { id: "review", name: "Review", status: "pending" },
  { id: "launch", name: "Launch", status: "pending" },
];

export const DELIVERABLES = [
  { id: "scope", name: "Scope brief", phase: "discovery", status: "approved" },
  { id: "workflow", name: "Core workflow build", phase: "build", status: "in_review" },
  { id: "handoff", name: "Handoff notes", phase: "review", status: "pending" },
];

export const INVOICES = [
  { id: "INV-DEMO-1", label: "Kickoff sample invoice", usd: 1200, cny: 8600, eur: 1100, state: "paid" },
  { id: "INV-DEMO-2", label: "Build sample invoice", usd: 2400, cny: 17200, eur: 2200, state: "scheduled" },
  { id: "INV-DEMO-3", label: "Handoff sample invoice", usd: 1200, cny: 8600, eur: 1100, state: "scheduled" },
];

export function createPortal() {
  return {
    project: SAMPLE_PROJECT,
    phases: PHASES.map((phase) => ({ ...phase })),
    deliverables: DELIVERABLES.map((item) => ({ ...item })),
    changes: [
      { id: "CR-DEMO-1", title: "Add a second language to the sample workspace", status: "open" },
    ],
    invoices: INVOICES.map((item) => ({ ...item })),
    currency: "usd",
  };
}

export function setPhaseStatus(state, phaseId, status) {
  if (!["pending", "active", "done"].includes(status)) throw new Error("Unknown phase status");
  return {
    ...state,
    phases: state.phases.map((phase) => (phase.id === phaseId ? { ...phase, status } : phase)),
  };
}

export function setDeliverableStatus(state, deliverableId, status) {
  if (!["pending", "in_review", "approved", "changes_requested"].includes(status)) {
    throw new Error("Unknown deliverable status");
  }
  return {
    ...state,
    deliverables: state.deliverables.map((item) => (item.id === deliverableId ? { ...item, status } : item)),
  };
}

export function addChangeRequest(state, title) {
  const text = String(title || "").trim();
  if (!text) throw new Error("Change request needs a title");
  const next = {
    id: "CR-DEMO-" + (state.changes.length + 1),
    title: text,
    status: "open",
  };
  return { ...state, changes: [next, ...state.changes] };
}

export function setCurrency(state, currency) {
  if (!["usd", "cny", "eur"].includes(currency)) throw new Error("Unknown currency");
  return { ...state, currency };
}

export function invoiceRows(state) {
  return state.invoices.map((invoice) => ({
    ...invoice,
    amount: invoice[state.currency],
    currency: state.currency.toUpperCase(),
  }));
}
