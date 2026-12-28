export const PROJECT_TYPES = {
  web: {
    id: "web",
    label: "Web App",
    summary: "A browser product with accounts, core workflows and an operator view.",
    min: 6000,
    max: 14000,
    days: [14, 28],
    milestones: [
      ["Scope lock", "Confirm users, pages, data and acceptance checks."],
      ["Core build", "Implement the main workflow, persistence and admin path."],
      ["Hardening", "Add tests, failure states and a documented handoff."],
    ],
  },
  mobile: {
    id: "mobile",
    label: "Mobile App",
    summary: "A focused mobile client with one primary job and a release checklist.",
    min: 8000,
    max: 18000,
    days: [18, 35],
    milestones: [
      ["Scope lock", "Confirm platforms, screens and store constraints."],
      ["Core build", "Ship the main flow, API wiring and offline-safe states."],
      ["Release prep", "Test devices, crash paths and store listing notes."],
    ],
  },
  automation: {
    id: "automation",
    label: "AI Workflow Automation",
    summary: "Replace a repeated business process with a reviewed, observable flow.",
    min: 3500,
    max: 9000,
    days: [7, 16],
    milestones: [
      ["Process map", "Capture inputs, approvals and failure handling."],
      ["Automation build", "Connect the tools, retries and human review gate."],
      ["Handoff", "Document operations, alerts and rollback."],
    ],
  },
  mvp: {
    id: "mvp",
    label: "1-Week MVP",
    summary: "A bounded first release that proves one business outcome.",
    min: 2500,
    max: 6000,
    days: [5, 8],
    milestones: [
      ["Day 1 scope", "Freeze the one workflow that must work."],
      ["Build sprint", "Implement the happy path and the main failure path."],
      ["Demo handoff", "Walk through the result and remaining backlog."],
    ],
  },
  bugfix: {
    id: "bugfix",
    label: "Bug Fix & Maintenance",
    summary: "Reproduce, patch and regression-test a broken flow.",
    min: 800,
    max: 2500,
    days: [2, 5],
    milestones: [
      ["Reproduce", "Isolate the failure and write a failing check."],
      ["Patch", "Fix the defect without widening scope."],
      ["Verify", "Confirm the regression test and handoff notes."],
    ],
  },
};

export const INTEGRATIONS = {
  payments: { id: "payments", label: "Payments", min: 1200, max: 2800, days: 3 },
  crm: { id: "crm", label: "CRM / spreadsheet sync", min: 900, max: 2200, days: 2 },
  auth: { id: "auth", label: "Accounts & login", min: 800, max: 1800, days: 2 },
  email: { id: "email", label: "Email / notifications", min: 500, max: 1200, days: 1 },
  inventory: { id: "inventory", label: "Orders or inventory", min: 1000, max: 2400, days: 3 },
  i18n: { id: "i18n", label: "Multilingual UI", min: 600, max: 1400, days: 2 },
  admin: { id: "admin", label: "Admin dashboard", min: 900, max: 2000, days: 2 },
};

function money(n) {
  return "$" + Number(n).toLocaleString("en-US");
}

export function buildQuote(input = {}) {
  const type = PROJECT_TYPES[input.projectType] || PROJECT_TYPES.web;
  const selected = (input.integrations || []).filter((id) => INTEGRATIONS[id]);
  const rush = Boolean(input.rush);
  const description = String(input.description || "").trim();

  let min = type.min;
  let max = type.max;
  let daysMin = type.days[0];
  let daysMax = type.days[1];
  for (const id of selected) {
    min += INTEGRATIONS[id].min;
    max += INTEGRATIONS[id].max;
    daysMin += INTEGRATIONS[id].days;
    daysMax += INTEGRATIONS[id].days + 1;
  }
  if (rush) {
    min = Math.round(min * 1.2);
    max = Math.round(max * 1.25);
    daysMin = Math.max(2, Math.round(daysMin * 0.75));
    daysMax = Math.max(daysMin + 1, Math.round(daysMax * 0.8));
  }

  const scope = [
    type.summary,
    description ? "Requested outcome: " + description : "Add a short description so the brief can name the business outcome.",
    selected.length
      ? "Integrations in this demo estimate: " + selected.map((id) => INTEGRATIONS[id].label).join(", ") + "."
      : "No extra integrations selected.",
    "Out of scope unless added later: unpaid discovery, production credentials, and unlisted third-party contracts.",
  ];

  const milestones = type.milestones.map(([name, detail], index) => ({
    name,
    detail,
    window: index === 0 ? "Start" : index === type.milestones.length - 1 ? "Handoff" : "Build",
  }));

  const brief = [
    "# River studio proposal brief",
    "",
    "This is an interactive demo estimate, not a binding quote.",
    "",
    "- Project type: " + type.label,
    "- Timeline: " + daysMin + "–" + daysMax + " days",
    "- Estimate range: " + money(min) + "–" + money(max),
    "- Rush delivery: " + (rush ? "yes" : "no"),
    "- Integrations: " + (selected.map((id) => INTEGRATIONS[id].label).join(", ") || "none"),
    "",
    "## Scope",
    ...scope.map((line) => "- " + line),
    "",
    "## Milestones",
    ...milestones.map((item) => "- " + item.name + ": " + item.detail),
    "",
    "Contact: chenruozhu0614@gmail.com",
  ].join("\n");

  return {
    type,
    selected,
    rush,
    description,
    min,
    max,
    daysMin,
    daysMax,
    rangeLabel: money(min) + "–" + money(max),
    timelineLabel: daysMin + "–" + daysMax + " days",
    scope,
    milestones,
    brief,
    disclaimer: "Interactive demo estimate, not a binding quote.",
  };
}
