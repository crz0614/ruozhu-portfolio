import assert from "node:assert/strict";
import { SAMPLE_CONTRACTS, extractFacts, reviewContract } from "../contract-reviewer/engine.js";
import {
  SAMPLE_LEADS,
  buildSequence,
  exportLeadsCsv,
  exportSequenceCsv,
  filterLeads,
  listLeads,
} from "../lead-crm-desk/engine.js";
import {
  SERVICES,
  buildIcs,
  createBooking,
  isBookableDate,
  priceBooking,
  receiptText,
  slotsForDate,
} from "../booking-checkout/engine.js";

assert.equal(Object.keys(SAMPLE_CONTRACTS).length, 3);

const msa = reviewContract({ sampleId: "saas_msa" });
assert.match(msa.text, /SAMPLE CONTRACT/);
assert.match(msa.disclaimer, /not legal advice/i);
assert.ok(msa.risks.some((risk) => risk.id === "unlimited_liability"));
assert.ok(msa.risks.some((risk) => risk.id === "auto_renewal"));
assert.ok(msa.risks.some((risk) => risk.id === "slow_payment"));
assert.ok(msa.facts.parties.some((party) => /Sample Cloud Vendor LLC/.test(party)));
assert.ok(msa.facts.amounts.includes("USD 48,000"));
assert.ok(msa.facts.dates.includes("March 1, 2026"));
assert.match(msa.memo, /unlimited liability/i);
assert.match(msa.memo, /chenruozhu0614@gmail.com/);

const freelance = reviewContract({ sampleId: "freelance" });
assert.ok(freelance.risks.some((risk) => risk.id === "broad_ip"));
assert.ok(freelance.risks.some((risk) => risk.id === "slow_payment"));
assert.ok(freelance.facts.paymentTerms.some((term) => /60/.test(term)));

const nda = reviewContract({ sampleId: "nda" });
assert.ok(nda.risks.some((risk) => risk.id === "unlimited_liability"));
assert.ok(nda.risks.some((risk) => risk.id === "perpetual_nda"));

const pasted = reviewContract({
  text: "SAMPLE CLAUSE: Invoices are due Net-90. Customer shall indemnify Vendor with unlimited liability.",
  title: "Pasted sample text",
});
assert.equal(pasted.title, "Pasted sample text");
assert.ok(pasted.risks.length >= 2);
assert.deepEqual(extractFacts("Effective Date: May 2, 2026\nFee USD 1,200").dates, ["May 2, 2026"]);

const leads = listLeads(SAMPLE_LEADS);
assert.equal(leads.length, 8);
assert.ok(leads.every((lead) => lead.company.startsWith("Sample ")));
assert.ok(leads.every((lead) => lead.fitScore >= 0 && lead.fitScore <= 100));
assert.ok(leads.every((lead) => lead.scoreBreakdown.length === 5));
const saas = filterLeads(leads, { industry: "SaaS", minScore: 0 });
assert.equal(saas.length, 1);
assert.equal(saas[0].id, "DEMO-LEAD-01");
const high = filterLeads(leads, { minScore: 80 });
assert.ok(high.every((lead) => lead.fitScore >= 80));
const searched = filterLeads(leads, { query: "gorgias" });
assert.equal(searched[0].id, "DEMO-LEAD-08");
const sequence = buildSequence(leads[0], { tone: "warm", angle: "ops" });
assert.equal(sequence.steps.length, 3);
assert.match(sequence.steps[0].body, /fictional sample lead/);
assert.match(sequence.disclaimer, /Not sent/);
const csv = exportLeadsCsv(saas);
assert.match(csv, /DEMO-LEAD-01/);
assert.match(exportSequenceCsv(leads[0], sequence), /Step|step/);

assert.equal(SERVICES.length, 4);
assert.equal(isBookableDate("2026-12-27", "2026-12-01"), false); // Sunday
assert.equal(isBookableDate("2026-12-28", "2026-12-01"), true);
assert.equal(slotsForDate("2026-12-27", "consult", "2026-12-01").length, 0);
const slots = slotsForDate("2026-12-28", "workshop", "2026-12-01");
assert.ok(slots.length >= 3);
assert.ok(!slots.some((slot) => slot.time === "17:00"));
const laterToday = new Date(2026, 11, 28, 10, 45, 0);
const remaining = slotsForDate("2026-12-28", "consult", "2026-12-28", laterToday);
assert.ok(!remaining.some((slot) => slot.time === "09:00" || slot.time === "10:30"));
assert.ok(remaining.some((slot) => slot.time === "12:00"));
const priced = priceBooking("studio", ["intake", "notes"]);
assert.equal(priced.total, 155);
const booking = createBooking({
  serviceId: "consult",
  addonIds: ["reminder"],
  dateKey: "2026-12-28",
  time: "10:30",
  guestName: "Sample guest",
  guestEmail: "demo-guest@example.com",
  todayKey: "2026-12-01",
});
assert.equal(booking.payment, "simulated");
assert.match(booking.disclaimer, /No card details collected/);
assert.match(receiptText(booking), /simulated demo checkout/);
const ics = buildIcs(booking);
assert.match(ics, /BEGIN:VCALENDAR/);
assert.match(ics, /interactive demo booking/);
assert.match(ics, /DTSTART:20261228T103000/);
assert.throws(() => createBooking({
  serviceId: "consult",
  dateKey: "2026-12-28",
  time: "10:30",
  guestEmail: "nope",
  todayKey: "2026-12-01",
}), /sample email/);

console.log("new commercial demo engine checks passed");
