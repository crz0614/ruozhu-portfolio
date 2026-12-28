import assert from "node:assert/strict";
import { buildQuote } from "../ai-quote-portal/engine.js";
import { SAMPLE_TICKETS, createDesk, draftReply, recordAction, triageTicket } from "../ai-support-desk/engine.js";
import { addChangeRequest, createPortal, invoiceRows, setCurrency, setDeliverableStatus, setPhaseStatus } from "../client-portal/engine.js";

const quote = buildQuote({
  projectType: "mvp",
  description: "A booking page with deposits",
  integrations: ["payments", "email"],
  rush: false,
});
assert.equal(quote.type.label, "1-Week MVP");
assert.match(quote.disclaimer, /not a binding quote/);
assert.ok(quote.min < quote.max);
assert.match(quote.brief, /A booking page with deposits/);
assert.match(quote.brief, /Payments/);
assert.equal(quote.milestones.length, 3);

const rush = buildQuote({ projectType: "bugfix", integrations: [], rush: true });
assert.ok(rush.min > buildQuote({ projectType: "bugfix", integrations: [], rush: false }).min);

assert.equal(SAMPLE_TICKETS.length, 4);
const damaged = triageTicket(SAMPLE_TICKETS[0]);
assert.equal(damaged.intent, "damaged_item");
assert.equal(damaged.priority, "high");
const delay = triageTicket(SAMPLE_TICKETS[1]);
assert.equal(delay.intent, "shipping_delay");
assert.match(draftReply(SAMPLE_TICKETS[1]), /物流|延误|DEMO-ORDER-1043/);
const refund = triageTicket(SAMPLE_TICKETS[2]);
assert.equal(refund.intent, "refund");
const vip = triageTicket(SAMPLE_TICKETS[3]);
assert.equal(vip.intent, "exchange");
assert.equal(vip.priority, "urgent");
assert.match(draftReply(SAMPLE_TICKETS[3]), /VIP exchange/);

let desk = createDesk();
desk = recordAction(desk, "DEMO-1044", "refund_review");
assert.equal(desk.audit[0].action, "refund_review");
desk = recordAction(desk, "DEMO-1045", "exchange_hold");
assert.equal(desk.audit[0].ticketId, "DEMO-1045");

let portal = createPortal();
assert.equal(portal.project.clientLabel, "Sample client workspace");
portal = setPhaseStatus(portal, "review", "active");
assert.equal(portal.phases.find((phase) => phase.id === "review").status, "active");
portal = setDeliverableStatus(portal, "workflow", "approved");
assert.equal(portal.deliverables.find((item) => item.id === "workflow").status, "approved");
portal = addChangeRequest(portal, "Add invoice PDF download");
assert.equal(portal.changes[0].title, "Add invoice PDF download");
portal = setCurrency(portal, "eur");
assert.equal(invoiceRows(portal)[0].currency, "EUR");
assert.equal(invoiceRows(portal)[0].amount, 1100);

console.log("commercial demo engine checks passed");
