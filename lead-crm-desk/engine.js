export const SAMPLE_LEADS = [
  {
    id: "DEMO-LEAD-01",
    company: "Sample Northline Analytics",
    contact: "Sample buyer A",
    industry: "SaaS",
    budgetSignal: "15-40k",
    budgetLabel: "USD 15–40k project signal",
    techStack: ["HubSpot", "Segment", "Postgres"],
    hiringSignals: ["Hiring a RevOps analyst", "Opened a solutions engineer role"],
    productSignals: ["Public changelog mentions CRM sync", "Pricing page added an annual plan"],
    notes: "Sample SaaS team evaluating outbound process cleanup.",
  },
  {
    id: "DEMO-LEAD-02",
    company: "Sample Harbor Clinics Group",
    contact: "Sample operator B",
    industry: "Healthcare ops",
    budgetSignal: "5-15k",
    budgetLabel: "USD 5–15k project signal",
    techStack: ["Jane App", "Google Calendar", "Square"],
    hiringSignals: ["Hiring a front-desk coordinator"],
    productSignals: ["New clinic location page", "Online booking still uses a form"],
    notes: "Sample multi-clinic operator with a manual booking handoff.",
  },
  {
    id: "DEMO-LEAD-03",
    company: "Sample Field & Co. Agency",
    contact: "Sample founder C",
    industry: "Agency",
    budgetSignal: "5-15k",
    budgetLabel: "USD 5–15k project signal",
    techStack: ["Notion", "Slack", "Stripe"],
    hiringSignals: ["Hiring a freelance producer"],
    productSignals: ["Case-study page still lists sample work only"],
    notes: "Sample agency that scopes client work in spreadsheets.",
  },
  {
    id: "DEMO-LEAD-04",
    company: "Sample Ledgerlane Finance",
    contact: "Sample ops lead D",
    industry: "Fintech ops",
    budgetSignal: "40k+",
    budgetLabel: "USD 40k+ project signal",
    techStack: ["Salesforce", "Snowflake", "dbt"],
    hiringSignals: ["Hiring a data engineer", "Hiring a compliance analyst"],
    productSignals: ["Launched a partner portal", "Status page added incident history"],
    notes: "Sample finance-ops team with a partner onboarding backlog.",
  },
  {
    id: "DEMO-LEAD-05",
    company: "Sample Classroom Grid",
    contact: "Sample director E",
    industry: "Education",
    budgetSignal: "under-5k",
    budgetLabel: "Under USD 5k project signal",
    techStack: ["Airtable", "Zapier", "Mailchimp"],
    hiringSignals: [],
    productSignals: ["Enrollment form still emailed as CSV"],
    notes: "Sample education program with a small automation budget.",
  },
  {
    id: "DEMO-LEAD-06",
    company: "Sample Routebay Logistics",
    contact: "Sample dispatcher F",
    industry: "Logistics",
    budgetSignal: "15-40k",
    budgetLabel: "USD 15–40k project signal",
    techStack: ["Shopify", "ShipStation", "QuickBooks"],
    hiringSignals: ["Hiring a warehouse supervisor"],
    productSignals: ["Added a same-day delivery zone", "Support inbox mentions delayed scans"],
    notes: "Sample logistics brand connecting store orders to dispatch.",
  },
  {
    id: "DEMO-LEAD-07",
    company: "Sample Brightpath Studio",
    contact: "Sample owner G",
    industry: "Local services",
    budgetSignal: "under-5k",
    budgetLabel: "Under USD 5k project signal",
    techStack: ["Instagram", "Calendly", "PayPal"],
    hiringSignals: [],
    productSignals: ["Class packs sold by DM"],
    notes: "Sample studio that still confirms bookings by message.",
  },
  {
    id: "DEMO-LEAD-08",
    company: "Sample Keystone Retail Ops",
    contact: "Sample merchant H",
    industry: "E-commerce",
    budgetSignal: "15-40k",
    budgetLabel: "USD 15–40k project signal",
    techStack: ["Shopify", "Gorgias", "Klaviyo"],
    hiringSignals: ["Hiring a support lead", "Hiring a catalog specialist"],
    productSignals: ["Returns portal launched", "Help center missing order-status macros"],
    notes: "Sample merchant with multilingual support volume.",
  },
];

const INDUSTRY_FIT = {
  SaaS: 22,
  Agency: 18,
  "Healthcare ops": 16,
  "Fintech ops": 20,
  Education: 12,
  Logistics: 17,
  "Local services": 14,
  "E-commerce": 19,
};

const BUDGET_FIT = {
  "under-5k": 8,
  "5-15k": 16,
  "15-40k": 22,
  "40k+": 24,
};

export function scoreLead(lead) {
  const industry = INDUSTRY_FIT[lead.industry] || 10;
  const budget = BUDGET_FIT[lead.budgetSignal] || 8;
  const hiring = Math.min(18, (lead.hiringSignals || []).length * 9);
  const product = Math.min(16, (lead.productSignals || []).length * 8);
  const stack = Math.min(16, (lead.techStack || []).length * 5);
  const total = Math.max(0, Math.min(100, industry + budget + hiring + product + stack));
  return {
    total,
    breakdown: [
      { label: "Industry fit", value: industry },
      { label: "Budget signal", value: budget },
      { label: "Hiring signals", value: hiring },
      { label: "Product signals", value: product },
      { label: "Detected stack", value: stack },
    ],
  };
}

export function enrichLead(lead) {
  const score = scoreLead(lead);
  return { ...lead, fitScore: score.total, scoreBreakdown: score.breakdown, demo: true };
}

export function listLeads(leads = SAMPLE_LEADS) {
  return leads.map(enrichLead);
}

export function filterLeads(leads, filters = {}) {
  const query = String(filters.query || "").trim().toLowerCase();
  const industry = filters.industry || "all";
  const budget = filters.budget || "all";
  const minScore = Number(filters.minScore || 0);
  return leads.filter((lead) => {
    const haystack = [lead.company, lead.contact, lead.industry, lead.notes, ...(lead.techStack || [])].join(" ").toLowerCase();
    if (query && !haystack.includes(query)) return false;
    if (industry !== "all" && lead.industry !== industry) return false;
    if (budget !== "all" && lead.budgetSignal !== budget) return false;
    if (lead.fitScore < minScore) return false;
    return true;
  });
}

const TONES = {
  direct: "direct",
  warm: "warm",
  concise: "concise",
};

const ANGLES = {
  workflow: "workflow",
  revenue: "revenue",
  ops: "ops",
};

function angleLine(lead, angle) {
  if (angle === "revenue") return "the sample pipeline still depends on manual follow-up after the first reply";
  if (angle === "ops") return "the sample operating handoff still lives in inboxes and spreadsheets";
  return "the sample " + lead.industry.toLowerCase() + " workflow can be scoped as one reviewable milestone";
}

export function buildSequence(lead, options = {}) {
  const tone = TONES[options.tone] || "direct";
  const angle = ANGLES[options.angle] || "workflow";
  const greeting = tone === "warm" ? "Hi " + lead.contact + "," : tone === "concise" ? lead.contact + " —" : "Hello " + lead.contact + ",";
  const closer = tone === "warm"
    ? "If a short scoped conversation would help, I can send a one-page outline."
    : "If useful, I can send a scoped outline with acceptance checks.";
  const steps = [
    {
      step: 1,
      subject: lead.company + " · sample " + angle + " note",
      body: [greeting, "", "This is a demo outreach draft for " + lead.company + ", a fictional sample lead.", "I noticed " + angleLine(lead, angle) + ".", "Detected sample stack: " + lead.techStack.join(", ") + ".", closer, "", "— River studio demo"].join("\n"),
    },
    {
      step: 2,
      subject: "Follow-up: " + lead.company + " sample workflow",
      body: [greeting, "", "Following up on the sample note about " + lead.company + ".", "Hiring/product signals in this demo record: " + ([...(lead.hiringSignals || []), ...(lead.productSignals || [])].join("; ") || "none listed") + ".", "Happy to map one workflow, the failure path, and a paid milestone.", "", "— River studio demo"].join("\n"),
    },
    {
      step: 3,
      subject: "Last sample note for " + lead.company,
      body: [greeting, "", "Closing the sample sequence for " + lead.company + ".", "If the timing is wrong, I will stop here. If a scoped milestone is useful, reply with the current system and deadline.", "", "— River studio demo"].join("\n"),
    },
  ];
  return { tone, angle, steps, disclaimer: "Sample outreach drafts only. Not sent to a real prospect." };
}

function csvCell(value) {
  const text = String(value ?? "");
  const safe = /^[=+\-@]/.test(text) ? "'" + text : text;
  return '"' + safe.replaceAll('"', '""') + '"';
}

export function exportLeadsCsv(leads) {
  const header = ["id", "company", "industry", "budgetSignal", "fitScore", "techStack"];
  const rows = leads.map((lead) => [lead.id, lead.company, lead.industry, lead.budgetSignal, lead.fitScore, (lead.techStack || []).join("; ")]);
  return [header, ...rows].map((row) => row.map(csvCell).join(",")).join("\n");
}

export function exportSequenceCsv(lead, sequence) {
  const header = ["leadId", "company", "step", "subject", "body"];
  const rows = sequence.steps.map((step) => [lead.id, lead.company, step.step, step.subject, step.body]);
  return [header, ...rows].map((row) => row.map(csvCell).join(",")).join("\n");
}
