(function () {
  "use strict";

  const engine = window.ScopeLockEngine;
  const state = {
    mode: "en",
    sampleLoaded: false,
    analysis: null,
    baseline: null,
    matrix: null,
  };

  const $ = (selector) => document.querySelector(selector);
  const enInput = $("#scopeEn");
  const zhInput = $("#scopeZh");
  const zhPanel = $("#zhPanel");
  const grid = $("#scopeGrid");
  const flagsEl = $("#flags");
  const extractedEl = $("#extracted");
  const matrixEl = $("#matrix");
  const crResults = $("#crResults");
  const banner = $("#baselineBanner");
  const fingerprintEl = $("#fingerprint");

  function currentTexts() {
    return {
      mode: state.mode,
      enText: enInput.value,
      zhText: state.mode === "bilingual" ? zhInput.value : "",
    };
  }

  function setMode(mode) {
    state.mode = mode === "bilingual" ? "bilingual" : "en";
    const bilingual = state.mode === "bilingual";
    grid.classList.toggle("bilingual", bilingual);
    zhPanel.classList.toggle("hidden", !bilingual);
    $("#modeEn").setAttribute("aria-pressed", bilingual ? "false" : "true");
    $("#modeBilingual").setAttribute("aria-pressed", bilingual ? "true" : "false");
    $("#modeEn").classList.toggle("secondary", bilingual);
    $("#modeBilingual").classList.toggle("secondary", !bilingual);
    $("#modeHelp").textContent = bilingual
      ? "Bilingual mode compares English and Simplified Chinese by explicit item number, or by order with an alignment warning."
      : "English Scope Lock is the default. Paste a project brief, extract commitments, and lock a baseline.";
    refreshDrift();
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (ch) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch];
    });
  }

  function renderSourceLines(lines) {
    return (lines || []).map(function (line) {
      return "<pre class=\"source\">" + escapeHtml(line) + "</pre>";
    }).join("");
  }

  function analyze() {
    const texts = currentTexts();
    if (!texts.enText.trim() && !(texts.mode === "bilingual" && texts.zhText.trim())) {
      flagsEl.innerHTML = "<p class=\"muted\">Paste a scope brief or load the fictional sample first.</p>";
      return;
    }
    state.analysis = texts.mode === "bilingual"
      ? engine.analyzeBilingual(texts.enText, texts.zhText)
      : engine.analyzeEnglish(texts.enText);
    state.matrix = engine.buildAcceptanceMatrix(state.analysis, { sample: state.sampleLoaded });
    renderAnalysis();
    refreshDrift();
  }

  function renderExtracted(analysis) {
    const docs = analysis.mode === "bilingual"
      ? [["English", analysis.english], ["Chinese", analysis.chinese]]
      : [["English", analysis.english]];
    extractedEl.innerHTML = docs.map(function (pair) {
      const label = pair[0];
      const doc = pair[1];
      const numbers = doc.numbers.filter(function (item) { return item.kind !== "bare"; }).map(function (item) { return item.raw; });
      const dates = doc.dates.map(function (item) { return item.raw; });
      const platforms = Array.from(new Set(doc.platforms.map(function (item) { return item.name; })));
      const exclusions = doc.terms.exclusions.map(function (item) { return item.raw; });
      return (
        "<article class=\"result-card\"><b>" + escapeHtml(label) + " commitments</b>" +
        "<div class=\"muted\">Items: " + doc.items.length + "</div>" +
        "<div>Numbers/units: " + escapeHtml(numbers.join("; ") || "—") + "</div>" +
        "<div>Dates: " + escapeHtml(dates.join("; ") || "—") + "</div>" +
        "<div>Platforms: " + escapeHtml(platforms.join("; ") || "—") + "</div>" +
        "<div>Exclusions: " + escapeHtml(exclusions.join("; ") || "—") + "</div>" +
        "</article>"
      );
    }).join("");
  }

  function renderFlags(flags) {
    if (!flags.length) {
      flagsEl.innerHTML = "<p class=\"muted\">No rule flags were raised. Human review is still required.</p>";
      return;
    }
    flagsEl.innerHTML = flags.map(function (item) {
      return (
        "<article class=\"flag " + escapeHtml(item.type) + "\">" +
        "<b>" + escapeHtml(item.message) + "</b>" +
        "<div class=\"muted\">Exact source lines for human review</div>" +
        renderSourceLines(item.sourceLines) +
        "</article>"
      );
    }).join("");
  }

  function renderMatrix(matrix) {
    if (!matrix) {
      matrixEl.innerHTML = "";
      return;
    }
    const header = matrix.bilingual
      ? "<tr><th>Item</th><th>Requirement (EN)</th><th>需求 (ZH)</th><th>Status</th><th>Evidence level</th><th>Flags</th></tr>"
      : "<tr><th>Item</th><th>Requirement</th><th>Status</th><th>Evidence level</th><th>Flags</th></tr>";
    const rows = matrix.rows.map(function (row) {
      if (matrix.bilingual) {
        return "<tr><td>" + escapeHtml(row.item) + "</td><td>" + escapeHtml(row.requirementEn) + "</td><td>" +
          escapeHtml(row.requirementZh) + "</td><td>" + escapeHtml(row.status) + "</td><td>" +
          escapeHtml(row.evidenceLevel) + "</td><td>" + escapeHtml(row.flags) + "</td></tr>";
      }
      return "<tr><td>" + escapeHtml(row.item) + "</td><td>" + escapeHtml(row.requirementEn) + "</td><td>" +
        escapeHtml(row.status) + "</td><td>" + escapeHtml(row.evidenceLevel) + "</td><td>" +
        escapeHtml(row.flags) + "</td></tr>";
    }).join("");
    const cards = matrix.rows.map(function (row) {
      return (
        "<article class=\"matrix-card\">" +
        "<b>Item " + escapeHtml(row.item) + " · " + escapeHtml(row.status) + "</b>" +
        "<div>EN: " + escapeHtml(row.requirementEn || "—") + "</div>" +
        (matrix.bilingual ? "<div>ZH: " + escapeHtml(row.requirementZh || "—") + "</div>" : "") +
        "<div class=\"muted\">Evidence: " + escapeHtml(row.evidenceLevel) + "</div>" +
        "<div class=\"muted\">Flags: " + escapeHtml(row.flags) + "</div>" +
        "</article>"
      );
    }).join("");
    matrixEl.innerHTML =
      "<p class=\"muted\">Default status is Unverified. Evidence levels: " +
      escapeHtml(matrix.evidenceLevels.join(" · ")) +
      ". Current rows use " + escapeHtml(matrix.evidenceLevel) + ".</p>" +
      "<div class=\"matrix-wrap desktop-matrix\"><table><thead>" + header + "</thead><tbody>" + rows + "</tbody></table></div>" +
      "<div class=\"matrix-cards\">" + cards + "</div>";
  }

  function renderAnalysis() {
    renderExtracted(state.analysis);
    renderFlags(state.analysis.flags);
    renderMatrix(state.matrix);
    $("#results").classList.remove("hidden");
  }

  function refreshDrift() {
    if (!state.baseline) {
      banner.className = "status-banner";
      banner.textContent = "";
      fingerprintEl.textContent = "";
      $("#checkChanges").disabled = true;
      return;
    }
    const drift = engine.detectBaselineDrift(state.baseline, currentTexts());
    banner.className = "status-banner show " + (drift.drifted ? "drift" : "locked");
    banner.textContent = drift.drifted
      ? "Modified after baseline lock"
      : "Baseline locked at " + state.baseline.lockedAt;
    fingerprintEl.textContent = "SHA-256: " + state.baseline.fingerprint;
    $("#checkChanges").disabled = false;
  }

  function lockBaseline() {
    const texts = currentTexts();
    if (!texts.enText.trim()) {
      banner.className = "status-banner show drift";
      banner.textContent = "Paste English scope text before locking a baseline.";
      return;
    }
    if (!state.analysis) analyze();
    state.baseline = engine.lockBaseline(texts);
    refreshDrift();
  }

  function classifyChanges() {
    if (!state.baseline) return;
    const report = engine.classifyChangeRequests($("#changeRequests").value, state.baseline);
    if (!report.results.length) {
      crResults.innerHTML = "<p class=\"muted\">Paste one or more change-request lines.</p>";
      return;
    }
    crResults.innerHTML = "<p class=\"honesty\"><strong>Boundary:</strong> " + escapeHtml(report.disclaimer) + "</p>" +
      report.results.map(function (item) {
        const badge = item.classification === "Likely scope change" ? "change"
          : item.classification === "Possibly in scope" ? "scope" : "review";
        return (
          "<article class=\"result-card\">" +
          "<span class=\"badge " + badge + "\">" + escapeHtml(item.classification) + "</span>" +
          "<pre class=\"source\">" + escapeHtml(item.line) + "</pre>" +
          "<div><b>Matched rule:</b> " + escapeHtml(item.rule) + "</div>" +
          "<div class=\"muted\">Evidence: " + escapeHtml(item.evidence.join(" · ")) + "</div>" +
          "</article>"
        );
      }).join("");
  }

  function download(filename, content, type) {
    const blob = new Blob([content], { type: type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  }

  function exportMatrix(kind) {
    if (!state.analysis) analyze();
    if (!state.matrix) return;
    if (kind === "md") {
      download("scope-lock-acceptance-matrix.md", engine.exportMarkdown(state.matrix), "text/markdown;charset=utf-8");
    } else {
      download("scope-lock-acceptance-matrix.csv", "\uFEFF" + engine.exportCsv(state.matrix), "text/csv;charset=utf-8");
    }
  }

  function loadSample() {
    enInput.value = engine.SAMPLE_EN;
    zhInput.value = engine.SAMPLE_ZH;
    state.sampleLoaded = true;
    analyze();
  }

  function markEdited() {
    state.sampleLoaded = enInput.value.indexOf(engine.SAMPLE_LABEL) !== -1 ||
      (state.mode === "bilingual" && zhInput.value.indexOf(engine.SAMPLE_LABEL) !== -1);
    refreshDrift();
  }

  $("#modeEn").addEventListener("click", function () { setMode("en"); });
  $("#modeBilingual").addEventListener("click", function () { setMode("bilingual"); });
  $("#loadSample").addEventListener("click", loadSample);
  $("#analyze").addEventListener("click", analyze);
  $("#lockBaseline").addEventListener("click", lockBaseline);
  $("#checkChanges").addEventListener("click", classifyChanges);
  $("#exportMd").addEventListener("click", function () { exportMatrix("md"); });
  $("#exportCsv").addEventListener("click", function () { exportMatrix("csv"); });
  enInput.addEventListener("input", markEdited);
  zhInput.addEventListener("input", markEdited);

  setMode("en");
})();
