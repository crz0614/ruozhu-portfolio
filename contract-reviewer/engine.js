export const SAMPLE_CONTRACTS = {
  saas_msa: {
    id: "saas_msa",
    title: "Sample SaaS Master Services Agreement",
    audience: "B2B software buyer",
    text: `SAMPLE CONTRACT — INTERACTIVE DEMO DATA ONLY
Not a real client agreement. Parties and figures are fictional.

MASTER SERVICES AGREEMENT
Effective Date: March 1, 2026
This Master Services Agreement is between Sample Cloud Vendor LLC ("Vendor") and Demo Harbor Analytics Inc. ("Customer").

1. Services. Vendor will provide the Sample Analytics Cloud described in Order Form DEMO-OF-1042.

2. Fees and payment. Customer shall pay USD 48,000 per year. Invoices are due Net-90 from the invoice date.

3. Term and auto-renewal. The Initial Term is twelve (12) months and will automatically renew for successive twelve (12) month periods unless Customer gives written notice at least ninety (90) days before the renewal date.

4. Intellectual property. Customer retains ownership of Customer Data. Vendor retains the Sample Analytics Cloud.

5. Indemnity and liability. Customer shall indemnify, defend and hold harmless Vendor from any claim arising out of Customer's use of the Services, with unlimited liability and without limitation as to amount.

6. Governing law. This sample agreement is governed by the laws of Delaware.

Key commercial terms: annual fee USD 48,000; payment Net-90; renewal notice 90 days.`,
  },
  freelance: {
    id: "freelance",
    title: "Sample Freelance Development Agreement",
    audience: "Agency or independent developer",
    text: `SAMPLE CONTRACT — INTERACTIVE DEMO DATA ONLY
Not a real client agreement. Parties and figures are fictional.

FREELANCE DEVELOPMENT AGREEMENT
Effective Date: April 15, 2026
This Agreement is between Demo Northline Studio ("Developer") and Sample Retail Ops Co. ("Client").

1. Project. Developer will design and build a sample inventory dashboard described in Statement of Work DEMO-SOW-22.

2. Fees. Client will pay a fixed fee of USD 18,500. Invoices are payable Net-60 after receipt.

3. Intellectual property. Developer hereby assigns to Client all right, title and interest in every work product, including pre-existing tools, libraries and know-how used on the project.

4. Delivery. Target delivery date: July 31, 2026.

5. Liability. Developer's aggregate liability is limited to fees paid under this sample agreement.

6. Independent contractor. Developer is an independent contractor, not an employee of Client.`,
  },
  nda: {
    id: "nda",
    title: "Sample Vendor Non-Disclosure Agreement",
    audience: "Operations or procurement team",
    text: `SAMPLE CONTRACT — INTERACTIVE DEMO DATA ONLY
Not a real client agreement. Parties and figures are fictional.

MUTUAL NON-DISCLOSURE AGREEMENT
Effective Date: January 8, 2026
This NDA is between Sample Harbor Logistics LLC ("Discloser") and Demo Field Services Inc. ("Recipient").

1. Purpose. The parties will evaluate a sample warehouse integration.

2. Confidentiality term. Confidentiality obligations continue in perpetuity, including after this sample NDA ends.

3. Residuals. Recipient may freely use residual knowledge retained in unaided memory, including information derived from Discloser's materials.

4. Indemnity. Recipient shall indemnify and hold harmless Discloser against all losses arising from any disclosure, with unlimited liability.

5. Term. This sample NDA remains in effect for two (2) years from the Effective Date, unless ended earlier by written notice.

6. No license. Nothing in this sample NDA grants a license to patents or trademarks.`,
  },
};

const RISK_RULES = [
  {
    id: "unlimited_liability",
    label: "Unlimited liability / indemnity",
    severity: "high",
    test: /unlimited liability|indemnif(?:y|ies)|hold harmless|without limitation as to amount/i,
    why: "Uncapped indemnity can exceed the contract value and shift ordinary operating risk onto one party.",
    suggestion: "Cap aggregate liability at fees paid in the prior 12 months, and limit indemnity to third-party claims caused by the indemnifying party's negligence or willful misconduct.",
  },
  {
    id: "auto_renewal",
    label: "Auto-renewal trap",
    severity: "high",
    test: /automatically renew|auto-renew|successive (?:twelve|12)|unless .{0,80}written notice/i,
    why: "Long notice windows plus automatic renewal can lock a buyer into another full term.",
    suggestion: "Require affirmative renewal, or shorten the non-renewal notice to 30 days and send a reminder 45 days before the deadline.",
  },
  {
    id: "broad_ip",
    label: "Broad IP assignment",
    severity: "high",
    test: /all right, title and interest|including pre-existing|work made for hire/i,
    why: "Assigning pre-existing tools and know-how can transfer a vendor's reusable IP with the project deliverable.",
    suggestion: "Assign only newly created project deliverables. Keep a license to pre-existing tools, and list any third-party components.",
  },
  {
    id: "slow_payment",
    label: "Net-60/90 payment terms",
    severity: "medium",
    test: /net[-\s]?(60|90)|payable net[-\s]?(60|90)|due net[-\s]?(60|90)/i,
    why: "Net-60 or Net-90 terms delay cash collection well beyond a typical Net-15 or Net-30 cycle.",
    suggestion: "Change payment to Net-30, add a late fee, and pause services if an undisputed invoice is more than 15 days overdue.",
  },
  {
    id: "perpetual_nda",
    label: "Perpetual confidentiality",
    severity: "medium",
    test: /in perpetuity|perpetual(?:ly)?/i,
    why: "Perpetual confidentiality is hard to administer and can outlive the commercial relationship.",
    suggestion: "Limit ordinary confidential information to 3 years, and keep trade secrets protected for as long as they remain secret.",
  },
];

function unique(values) {
  return [...new Set(values.filter(Boolean))];
}

export function extractFacts(text) {
  const source = String(text || "");
  const parties = unique([
    ...[...source.matchAll(/between\s+([^("\n]+?)\s+\("[^"]+"\)\s+and\s+([^("\n]+?)\s+\("/gi)].flatMap((match) => [match[1].trim(), match[2].trim()]),
    ...[...source.matchAll(/"([^"]+)"\s+\("(?:Vendor|Customer|Developer|Client|Discloser|Recipient)"\)/g)].map((match) => match[1].trim()),
  ]);
  const dates = unique([
    ...[...source.matchAll(/\b(?:Effective Date|Target delivery date|renewal date)[:\s]+([A-Z][a-z]+ \d{1,2}, \d{4}|\d{4}-\d{2}-\d{2})/gi)].map((match) => match[1]),
    ...[...source.matchAll(/\b(?:January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{1,2},\s+\d{4}\b/g)].map((match) => match[0]),
  ]);
  const amounts = unique([
    ...[...source.matchAll(/\bUSD\s?[\d,]+(?:\.\d{2})?\b/g)].map((match) => match[0]),
    ...[...source.matchAll(/\$[\d,]+(?:\.\d{2})?\b/g)].map((match) => match[0]),
  ]);
  const paymentTerms = unique([...source.matchAll(/\bNet[-\s]?\d+\b/gi)].map((match) => match[0].replace(/\s+/g, "-")));
  return { parties, dates, amounts, paymentTerms };
}

function splitClauses(text) {
  return String(text || "")
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);
}

export function findRisks(text) {
  const clauses = splitClauses(text);
  const risks = [];
  for (const clause of clauses) {
    for (const rule of RISK_RULES) {
      if (rule.test.test(clause)) {
        risks.push({
          id: rule.id,
          label: rule.label,
          severity: rule.severity,
          excerpt: clause,
          why: rule.why,
          suggestion: rule.suggestion,
        });
      }
    }
  }
  return risks;
}

export function highlightContract(text) {
  const source = String(text || "");
  const risks = findRisks(source);
  return { source, risks };
}

export function buildReviewMemo(review) {
  const facts = review.facts;
  const lines = [
    "# Contract review memo",
    "",
    "Interactive demo review only. This is not legal advice and not a real client file.",
    "",
    "- Document: " + (review.title || "Pasted sample text"),
    "- Risk flags: " + review.risks.length,
    "- Parties: " + (facts.parties.join("; ") || "not extracted"),
    "- Dates: " + (facts.dates.join("; ") || "not extracted"),
    "- Amounts: " + (facts.amounts.join("; ") || "not extracted"),
    "- Payment terms: " + (facts.paymentTerms.join("; ") || "not extracted"),
    "",
    "## Flagged clauses",
  ];
  if (!review.risks.length) {
    lines.push("- No demo risk patterns matched this text.");
  } else {
    for (const risk of review.risks) {
      lines.push("### " + risk.label + " (" + risk.severity + ")");
      lines.push("- Why it matters: " + risk.why);
      lines.push("- Original: " + risk.excerpt.replace(/\n/g, " "));
      lines.push("- Suggested redline: " + risk.suggestion);
      lines.push("");
    }
  }
  lines.push("Contact: chenruozhu0614@gmail.com");
  return lines.join("\n");
}

export function reviewContract(input = {}) {
  const sample = SAMPLE_CONTRACTS[input.sampleId];
  const text = String(input.text != null ? input.text : sample ? sample.text : "").trim();
  const title = input.title || (sample ? sample.title : "Pasted sample text");
  const facts = extractFacts(text);
  const risks = findRisks(text);
  const review = {
    title,
    text,
    facts,
    risks,
    highlighted: highlightContract(text),
    disclaimer: "Interactive demo review only. Not legal advice.",
  };
  review.memo = buildReviewMemo(review);
  return review;
}

export { RISK_RULES };
