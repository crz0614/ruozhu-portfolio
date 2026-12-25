(function () {
  const $ = function (id) { return document.getElementById(id); };
  function fillSample() {
    const sample = WhoseCalendar.SAMPLE;
    $("startDate").value = sample.startDate;
    $("days").value = String(sample.days);
    $("dayType").value = sample.dayType;
    $("countStart").value = sample.countStart ? "yes" : "no";
    $("studioCalendar").value = sample.studioCalendar;
    $("clientCalendar").value = sample.clientCalendar;
    $("namedCalendar").value = sample.namedCalendar;
  }
  function render(result) {
    const box = $("result");
    const flags = result.flags.map(function (flag) {
      return '<div class="flag ' + flag.severity + '"><b>' + flag.code + "</b> · " + flag.text + "</div>";
    }).join("") || '<p class="ok">No blocking disagreement under the selected rule.</p>';
    box.hidden = false;
    box.innerHTML =
      "<h2>Due dates</h2>" +
      "<table><thead><tr><th>Reading</th><th>Due date</th></tr></thead><tbody>" +
      "<tr><td>Studio calendar</td><td>" + result.studioDue + "</td></tr>" +
      "<tr><td>Client calendar</td><td>" + result.clientDue + "</td></tr>" +
      "<tr><td>Both sides open</td><td>" + result.bothOpenDue + "</td></tr>" +
      "<tr><td>Named agreement rule</td><td>" + (result.agreedDue || "None named") + "</td></tr>" +
      "</tbody></table>" +
      "<p>Calendar-day gap between the two party due dates: <b>" + result.gapDays + "</b></p>" +
      flags +
      "<h3>Skipped on the studio calendar</h3>" +
      skippedTable(result.studioSkipped) +
      "<h3>Skipped on the client calendar</h3>" +
      skippedTable(result.clientSkipped);
  }
  function skippedTable(rows) {
    if (!rows.length) return "<p>No skipped dates.</p>";
    return "<table><thead><tr><th>Date</th><th>Reason</th></tr></thead><tbody>" +
      rows.map(function (row) { return "<tr><td>" + row.date + "</td><td>" + row.reason + "</td></tr>"; }).join("") +
      "</tbody></table>";
  }
  $("sample").onclick = function () { fillSample(); $("run").click(); };
  $("run").onclick = function () {
    try {
      render(WhoseCalendar.analyze({
        startDate: $("startDate").value,
        days: Number($("days").value),
        dayType: $("dayType").value,
        countStart: $("countStart").value === "yes",
        studioCalendar: $("studioCalendar").value,
        clientCalendar: $("clientCalendar").value,
        namedCalendar: $("namedCalendar").value
      }));
    } catch (error) {
      $("result").hidden = false;
      $("result").innerHTML = '<div class="flag block">' + error.message + "</div>";
    }
  };
  fillSample();
})();
