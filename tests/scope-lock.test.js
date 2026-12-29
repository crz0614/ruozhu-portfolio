"use strict";

const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const crypto = require("node:crypto");
const engine = require("../scope-lock/engine.js");

describe("Chinese numerals", () => {
  it("parses the required Chinese numerals", () => {
    assert.equal(engine.parseChineseNumeral("一"), 1);
    assert.equal(engine.parseChineseNumeral("二"), 2);
    assert.equal(engine.parseChineseNumeral("两"), 2);
    assert.equal(engine.parseChineseNumeral("三"), 3);
    assert.equal(engine.parseChineseNumeral("五"), 5);
    assert.equal(engine.parseChineseNumeral("十"), 10);
    assert.equal(engine.parseChineseNumeral("十五"), 15);
    assert.equal(engine.parseChineseNumeral("三十"), 30);
  });

  it("extracts Chinese numeral quantities from scope text", () => {
    const numbers = engine.extractNumbersAndUnits("在十五天内交付两个平台，预算三十美元。");
    const keys = numbers.map((entry) => entry.value + ":" + entry.unit);
    assert.ok(keys.includes("15:day"));
    assert.ok(keys.includes("2:platform"));
    assert.ok(keys.includes("30:USD"));
  });
});

describe("date formats", () => {
  it("extracts named platforms and inclusion terms", () => {
    const platforms = engine.extractPlatforms("Connect Shopify, WordPress, GitHub, Slack, FedEx and UPS.");
    assert.deepEqual(platforms.map((item) => item.name), ["Shopify", "WordPress", "GitHub", "Slack", "FedEx", "UPS"]);
    const terms = engine.extractScopeTerms("The API is included. Amazon import is excluding marketplace ads. 包含导出，不含广告。");
    assert.ok(terms.inclusions.some((item) => /included|包含/.test(item.raw)));
    assert.ok(terms.exclusions.some((item) => /excluding|不含/.test(item.raw)));
  });

  it("reads unseparated dollar amounts and euro/pound currency in full", () => {
    assert.equal(engine.extractNumbersAndUnits("$1000")[0].value, 1000);
    assert.equal(engine.extractNumbersAndUnits("$2500")[0].value, 2500);
    assert.equal(engine.extractNumbersAndUnits("$10000")[0].value, 10000);
    assert.equal(engine.extractNumbersAndUnits("$1,000")[0].value, 1000);
    assert.equal(engine.extractNumbersAndUnits("$1000.50")[0].value, 1000.5);
    assert.deepEqual(
      engine.extractNumbersAndUnits("€2500").map((entry) => entry.value + ":" + entry.unit),
      ["2500:EUR"]
    );
    assert.deepEqual(
      engine.extractNumbersAndUnits("£1800").map((entry) => entry.value + ":" + entry.unit),
      ["1800:GBP"]
    );
    const analysis = engine.analyzeBilingual("1. Budget $1000.", "1. 预算 1000 美元。");
    assert.equal(analysis.flags.filter((item) => item.type === "quantity-mismatch").length, 0);
  });

  it("recognizes common Chinese exclusion wording without treating 包含 as inclusion", () => {
    const terms = engine.extractScopeTerms("培训不包括。数据不在本次范围。广告不在范围。模块不包含。");
    assert.ok(terms.exclusions.some((item) => item.raw === "不包括"));
    assert.ok(terms.exclusions.some((item) => item.raw === "不在本次范围"));
    assert.ok(terms.exclusions.some((item) => item.raw === "不在范围"));
    assert.ok(terms.exclusions.some((item) => item.raw === "不包含"));
    assert.equal(terms.inclusions.length, 0);
    const analysis = engine.analyzeBilingual(
      "3. Training is not included.",
      "3. 培训不包括在内。"
    );
    assert.equal(analysis.flags.filter((item) => item.type === "one-sided-exclusion").length, 0);
  });

  it("marks ambiguous numeric dates for manual review", () => {
    const dates = engine.extractDates("Launch on 01/02/2026.");
    assert.equal(dates[0].ambiguous, true);
    assert.equal(dates[0].format, "numeric-ambiguous");
    const analysis = engine.analyzeEnglish("1. Launch on 01/02/2026.");
    assert.ok(analysis.flags.some((item) => item.type === "ambiguous-date"));
  });

  it("extracts ISO, US, UK and Chinese dates", () => {
    const dates = engine.extractDates(
      "ISO 2026-12-31, US 12/31/2026, UK 31/12/2026, long December 31, 2026 and 31 December 2026, Chinese 2026年12月31日 and 12月31日."
    );
    const raw = dates.map((entry) => entry.raw);
    assert.ok(raw.includes("2026-12-31"));
    assert.ok(raw.includes("12/31/2026"));
    assert.ok(raw.includes("31/12/2026"));
    assert.ok(raw.includes("December 31, 2026"));
    assert.ok(raw.includes("31 December 2026"));
    assert.ok(raw.includes("2026年12月31日"));
    assert.ok(raw.includes("12月31日"));
    assert.equal(dates.find((entry) => entry.raw === "2026-12-31").iso, "2026-12-31");
    assert.equal(dates.find((entry) => entry.raw === "12/31/2026").iso, "2026-12-31");
    assert.equal(dates.find((entry) => entry.raw === "31/12/2026").iso, "2026-12-31");
    assert.equal(dates.find((entry) => entry.raw === "2026年12月31日").iso, "2026-12-31");
    assert.equal(dates.find((entry) => entry.raw === "12月31日").monthDay, "12-31");
  });
});

describe("English-only mode", () => {
  const brief = [
    "1. Integrate Stripe checkout for 3 products within 10 days.",
    "2. Launch by 2026-12-31.",
    "3. The dashboard should be fast and user-friendly.",
    "4. Custom mobile apps are out of scope.",
  ].join("\n");

  it("extracts numbers, dates, platforms, exclusions and vague terms", () => {
    const analysis = engine.analyzeEnglish(brief);
    assert.equal(analysis.mode, "en");
    assert.equal(analysis.items.length, 4);
    assert.ok(analysis.english.platforms.some((item) => item.name === "Stripe"));
    assert.ok(analysis.english.numbers.some((item) => item.value === 3 && item.unit === "product"));
    assert.ok(analysis.english.dates.some((item) => item.iso === "2026-12-31"));
    assert.ok(analysis.flags.some((item) => item.type === "vague" && /fast/i.test(item.term)));
    assert.ok(analysis.flags.some((item) => item.type === "exclusion"));
    assert.ok(analysis.flags.some((item) => item.type === "missing-measurable" && item.itemNumber === 3));
    analysis.flags.forEach((item) => {
      assert.ok(Array.isArray(item.sourceLines));
      assert.ok(item.sourceLines.length > 0);
    });
  });

  it("loads the labeled fictional English sample", () => {
    assert.match(engine.SAMPLE_EN, /Sample only, not a real client case/);
    const analysis = engine.analyzeEnglish(engine.SAMPLE_EN);
    assert.ok(analysis.flags.some((item) => item.type === "vague"));
    assert.ok(analysis.items.length >= 5);
  });
});

describe("EN/ZH bilingual mode", () => {
  it("aligns by explicit number and flags quantity, date and exclusion mismatches", () => {
    const analysis = engine.analyzeBilingual(engine.SAMPLE_EN, engine.SAMPLE_ZH);
    assert.equal(analysis.mode, "bilingual");
    assert.equal(analysis.alignment.method, "explicit-number");
    assert.ok(analysis.flags.some((item) => item.type === "item-count-mismatch"));
    assert.ok(analysis.flags.some((item) => item.type === "quantity-mismatch"));
    assert.ok(analysis.flags.some((item) => item.type === "date-mismatch"));
    assert.equal(analysis.flags.filter((item) => item.type === "one-sided-exclusion").length, 1);
    assert.ok(analysis.flags.some((item) => item.type === "vague"));
    const quantityFlag = analysis.flags.find((item) => item.type === "quantity-mismatch");
    assert.ok(quantityFlag.sourceLines.some((line) => /3 products|5 个商品/.test(line)));
  });

  it("falls back to order alignment with an unverified flag", () => {
    const analysis = engine.analyzeBilingual(
      "Integrate Stripe checkout.\nConnect Notion.",
      "集成 Stripe 结账。\n同步到 Notion。"
    );
    assert.equal(analysis.alignment.method, "order");
    assert.equal(analysis.alignment.unverified, true);
    assert.ok(analysis.flags.some((item) => item.message === "Alignment unverified — review manually"));
  });

  it("flags a one-sided exclusion even when item counts match", () => {
    const analysis = engine.analyzeBilingual(
      "1. Deliver the API.\n2. Training is not included.",
      "1. 交付 API。\n2. 提供培训。"
    );
    assert.ok(analysis.flags.some((item) => item.type === "one-sided-exclusion"));
  });
});

describe("baseline lock and drift", () => {
  it("creates a SHA-256 fingerprint and timestamp", () => {
    const lockedAt = "2026-12-25T10:00:00.000Z";
    const baseline = engine.lockBaseline({
      mode: "en",
      enText: engine.SAMPLE_EN,
      lockedAt,
    });
    const expected = crypto.createHash("sha256").update(engine.SAMPLE_EN.trim(), "utf8").digest("hex");
    assert.equal(baseline.fingerprint, expected);
    assert.equal(baseline.fingerprint, engine.sha256(engine.SAMPLE_EN.trim()));
    assert.equal(baseline.lockedAt, lockedAt);
    assert.match(baseline.fingerprint, /^[a-f0-9]{64}$/);
  });

  it("detects edits after the baseline is locked", () => {
    const baseline = engine.lockBaseline({ mode: "en", enText: "1. Integrate Stripe." });
    const same = engine.detectBaselineDrift(baseline, { mode: "en", enText: "1. Integrate Stripe." });
    const changed = engine.detectBaselineDrift(baseline, { mode: "en", enText: "1. Integrate Stripe and PayPal." });
    assert.equal(same.drifted, false);
    assert.equal(changed.drifted, true);
    assert.equal(changed.message, "Modified after baseline lock");
  });
});

describe("change-request classification", () => {
  const baseline = engine.lockBaseline({
    mode: "en",
    enText: [
      "1. Integrate Stripe checkout for 3 products within 10 days.",
      "2. Connect paid orders to Notion.",
    ].join("\n"),
  });

  it("classifies in-scope, scope-change and review lines with evidence", () => {
    const report = engine.classifyChangeRequests(
      [
        "Please confirm item 1 Stripe checkout for 3 products.",
        "Also add PayPal as a second payment provider.",
        "Can we talk next week?",
      ].join("\n"),
      baseline
    );
    assert.equal(report.results[0].classification, "Possibly in scope");
    assert.ok(report.results[0].evidence.some((line) => /item 1/i.test(line)));
    assert.equal(report.results[1].classification, "Likely scope change");
    assert.ok(report.results[1].evidence.some((line) => /PayPal/.test(line)));
    assert.equal(report.results[2].classification, "Needs human review");
    assert.equal(report.disclaimer, "This tool does not decide pricing or legal obligations.");
  });

  it("treats a new numeric quantity as a likely scope change", () => {
    const report = engine.classifyChangeRequests("Please support 8 products instead.", baseline);
    assert.equal(report.results[0].classification, "Likely scope change");
    assert.ok(report.results[0].evidence.some((line) => /8 products/.test(line)));
  });

  it("treats an added feature absent from the baseline as a likely scope change", () => {
    const report = engine.classifyChangeRequests("Please also add a mobile app.", baseline);
    assert.equal(report.results[0].classification, "Likely scope change");
    assert.ok(report.results[0].evidence.some((line) => /mobile app/i.test(line)));
    const review = engine.classifyChangeRequests("Can we talk next week?", baseline);
    assert.equal(review.results[0].classification, "Needs human review");
  });

  it("treats singular and plural feature mentions as the same baseline feature", () => {
    const pluralBaseline = engine.lockBaseline({
      mode: "en",
      enText: "1. Deliver a mobile app for iOS and Android.",
    });
    const pluralRequest = engine.classifyChangeRequests("Please also add mobile apps.", pluralBaseline);
    assert.notEqual(pluralRequest.results[0].classification, "Likely scope change");
    assert.ok(!pluralRequest.results[0].evidence.some((line) => /absent from baseline/i.test(line)));

    const singularBaseline = engine.lockBaseline({
      mode: "en",
      enText: "1. Deliver mobile apps.",
    });
    const singularRequest = engine.classifyChangeRequests("Please add a mobile app.", singularBaseline);
    assert.notEqual(singularRequest.results[0].classification, "Likely scope change");
    assert.ok(!singularRequest.results[0].evidence.some((line) => /absent from baseline/i.test(line)));
  });

  it("treats a generic feature as present when the baseline names the specific listed feature", () => {
    const dashboardBaseline = engine.lockBaseline({
      mode: "en",
      enText: "1. Include an admin dashboard.",
    });
    const dashboardRequest = engine.classifyChangeRequests("Please add a dashboard.", dashboardBaseline);
    assert.notEqual(dashboardRequest.results[0].classification, "Likely scope change");
    assert.ok(!dashboardRequest.results[0].evidence.some((line) => /absent from baseline/i.test(line)));

    const portalBaseline = engine.lockBaseline({
      mode: "en",
      enText: "1. Build a customer portal.",
    });
    const portalRequest = engine.classifyChangeRequests("Please add a portal.", portalBaseline);
    assert.notEqual(portalRequest.results[0].classification, "Likely scope change");

    const genericBaseline = engine.lockBaseline({
      mode: "en",
      enText: "1. Deliver a dashboard.",
    });
    const specificRequest = engine.classifyChangeRequests("Please add an admin dashboard.", genericBaseline);
    assert.equal(specificRequest.results[0].classification, "Likely scope change");
  });

  it("keeps an excluded baseline feature as a scope change without calling it absent", () => {
    const excludedBaseline = engine.lockBaseline({
      mode: "en",
      enText: "1. Custom mobile apps are out of scope.",
    });
    const report = engine.classifyChangeRequests("Please also add a mobile app.", excludedBaseline);
    assert.equal(report.results[0].classification, "Likely scope change");
    assert.ok(report.results[0].evidence.some((line) => /exclusion/i.test(line)));
    assert.ok(!report.results[0].evidence.some((line) => /absent from baseline/i.test(line)));
  });
});

describe("acceptance matrix export", () => {
  it("exports English Markdown and CSV with unverified rule-extracted rows", () => {
    const analysis = engine.analyzeEnglish(engine.SAMPLE_EN);
    const matrix = engine.buildAcceptanceMatrix(analysis, { sample: true });
    assert.equal(matrix.rows[0].status, "Unverified");
    assert.equal(matrix.rows[0].evidenceLevel, "Sample");
    assert.deepEqual(matrix.evidenceLevels, [
      "Rule-extracted",
      "Human-confirmed",
      "Sample",
      "Real acceptance",
    ]);
    const markdown = engine.exportMarkdown(matrix);
    const csv = engine.exportCsv(matrix);
    assert.match(markdown, /Scope Lock acceptance matrix/);
    assert.match(markdown, /Unverified/);
    assert.match(markdown, /Rule-extracted · Human-confirmed · Sample · Real acceptance/);
    assert.match(csv, /^Item,Requirement,Status,Evidence level/);
    assert.match(csv, /Unverified,Sample/);
    assert.equal(matrix.rows.length, analysis.items.length);
  });

  it("exports bilingual Markdown and CSV", () => {
    const analysis = engine.analyzeBilingual(engine.SAMPLE_EN, engine.SAMPLE_ZH);
    const matrix = engine.buildAcceptanceMatrix(analysis, { sample: true });
    const markdown = engine.exportMarkdown(matrix);
    const csv = engine.exportCsv(matrix);
    assert.match(markdown, /Requirement \(EN\)/);
    assert.match(markdown, /需求 \(ZH\)/);
    assert.match(csv, /Requirement EN,Requirement ZH/);
    assert.ok(matrix.rows.some((row) => row.requirementZh.includes("Stripe") || row.requirementZh.includes("商品")));
  });

  it("neutralizes spreadsheet formulas in CSV without changing Markdown readability", () => {
    const analysis = engine.analyzeEnglish('1. =HYPERLINK("http://example.test")\n2. +cmd\n3. -2+3\n4. @SUM(A1)');
    const matrix = engine.buildAcceptanceMatrix(analysis);
    const csv = engine.exportCsv(matrix);
    const markdown = engine.exportMarkdown(matrix);
    assert.match(csv, /"'=HYPERLINK\(""http:\/\/example\.test""\)"/);
    assert.match(csv, /"'\+cmd"/);
    assert.match(csv, /"'-2\+3"/);
    assert.match(csv, /"'@SUM\(A1\)"/);
    assert.match(markdown, /=HYPERLINK\("http:\/\/example\.test"\)/);
    assert.doesNotMatch(markdown, /'=HYPERLINK/);
  });
});
