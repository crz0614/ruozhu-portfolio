(function () {
  const plan = document.getElementById("plan");
  const result = document.getElementById("result");
  function render(report) {
    const rows = report.items.filter(function (item) { return item.kind !== "note"; }).map(function (item) {
      return "<tr><td>" + item.index + "</td><td>" + item.kind + "</td><td>" + escapeHtml(item.line) + "</td></tr>";
    }).join("");
    const flags = report.flags.map(function (flag) {
      return '<div class="flag ' + flag.severity + '"><b>' + flag.code + "</b> · " + escapeHtml(flag.text) + "</div>";
    }).join("") || '<p class="ok">Every item is a named invitation with a role and an owner.</p>';
    result.hidden = false;
    result.innerHTML = "<h2>" + (report.ready ? "Plan is specific enough to start access" : "Plan is not ready") + "</h2>" +
      flags +
      "<table><thead><tr><th>Line</th><th>Reading</th><th>Text</th></tr></thead><tbody>" + rows + "</tbody></table>";
  }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char];
    });
  }
  document.getElementById("sample").onclick = function () {
    plan.value = AccessOffer.SAMPLE;
    document.getElementById("run").click();
  };
  document.getElementById("run").onclick = function () {
    const report = AccessOffer.analyze(plan.value);
    if (plan.value.split(/\r?\n/).some(function (line) { return AccessOffer.looksLikeSecret(line); })) {
      plan.value = plan.value.split(/\r?\n/).map(function (line) {
        return AccessOffer.looksLikeSecret(line) ? "[redacted secret-looking text]" : line;
      }).join("\n");
    }
    render(report);
  };
})();
