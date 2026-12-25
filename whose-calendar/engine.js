(function (root, factory) {
  const api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.WhoseCalendar = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  const CALENDARS = {
    CN: {
      id: "CN",
      label: "China State Council holidays",
      closed: [
        "2026-01-01", "2026-01-02", "2026-01-03",
        "2026-02-15", "2026-02-16", "2026-02-17", "2026-02-18", "2026-02-19", "2026-02-20", "2026-02-21", "2026-02-22", "2026-02-23",
        "2026-04-04", "2026-04-05", "2026-04-06",
        "2026-05-01", "2026-05-02", "2026-05-03", "2026-05-04", "2026-05-05",
        "2026-06-19", "2026-06-20", "2026-06-21",
        "2026-09-25", "2026-09-26", "2026-09-27",
        "2026-10-01", "2026-10-02", "2026-10-03", "2026-10-04", "2026-10-05", "2026-10-06", "2026-10-07",
        "2027-01-01", "2027-01-02", "2027-01-03",
        "2027-02-05", "2027-02-06", "2027-02-07", "2027-02-08", "2027-02-09", "2027-02-10", "2027-02-11", "2027-02-12", "2027-02-13",
        "2027-04-03", "2027-04-04", "2027-04-05",
        "2027-05-01", "2027-05-02", "2027-05-03", "2027-05-04", "2027-05-05",
        "2027-06-09",
        "2027-09-15",
        "2027-10-01", "2027-10-02", "2027-10-03", "2027-10-04", "2027-10-05", "2027-10-06", "2027-10-07"
      ],
      makeupWorkdays: [
        "2026-01-04", "2026-02-14", "2026-02-28", "2026-05-09", "2026-09-20", "2026-10-10",
        "2027-01-31", "2027-02-14", "2027-05-08", "2027-09-26", "2027-10-09"
      ]
    },
    US: {
      id: "US",
      label: "United States federal holidays",
      closed: [
        "2026-01-01", "2026-01-19", "2026-02-16", "2026-05-25", "2026-06-19", "2026-07-03",
        "2026-09-07", "2026-10-12", "2026-11-11", "2026-11-26", "2026-12-25",
        "2027-01-01", "2027-01-18", "2027-02-15", "2027-05-31", "2027-06-18", "2027-07-05",
        "2027-09-06", "2027-10-11", "2027-11-11", "2027-11-25", "2027-12-24"
      ],
      makeupWorkdays: []
    },
    GB: {
      id: "GB",
      label: "England and Wales bank holidays",
      closed: [
        "2026-01-01", "2026-04-03", "2026-04-06", "2026-05-04", "2026-05-25", "2026-08-31", "2026-12-25", "2026-12-28",
        "2027-01-01", "2027-03-26", "2027-03-29", "2027-05-03", "2027-05-31", "2027-08-30", "2027-12-27", "2027-12-28"
      ],
      makeupWorkdays: []
    }
  };

  const SAMPLE = {
    label: "Fictional sample: review notice on the first day of China's 2026 Mid-Autumn holiday",
    startDate: "2026-09-25",
    days: 5,
    dayType: "business",
    countStart: false,
    studioCalendar: "CN",
    clientCalendar: "US",
    namedCalendar: "unnamed"
  };

  function parseDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value || "")) return null;
    const [year, month, day] = value.split("-").map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return null;
    return date;
  }

  function formatDate(date) {
    return date.toISOString().slice(0, 10);
  }

  function addDays(date, amount) {
    const next = new Date(date.getTime());
    next.setUTCDate(next.getUTCDate() + amount);
    return next;
  }

  function weekday(date) {
    return date.getUTCDay();
  }

  function calendarById(id) {
    const calendar = CALENDARS[id];
    if (!calendar) throw new Error("unknown_calendar");
    return calendar;
  }

  function dayStatus(calendarId, iso) {
    const calendar = calendarById(calendarId);
    const date = parseDate(iso);
    if (!date) return { open: false, reason: "invalid" };
    if (calendar.makeupWorkdays.includes(iso)) return { open: true, reason: "makeup_workday" };
    if (calendar.closed.includes(iso)) return { open: false, reason: "holiday" };
    const day = weekday(date);
    if (day === 0 || day === 6) return { open: false, reason: "weekend" };
    return { open: true, reason: "weekday" };
  }

  function bothOpen(studioId, clientId, iso) {
    return dayStatus(studioId, iso).open && dayStatus(clientId, iso).open;
  }

  function countForward(startIso, days, options) {
    const start = parseDate(startIso);
    if (!start) throw new Error("invalid_date");
    if (start.getUTCFullYear() < 2026 || start.getUTCFullYear() > 2027) throw new Error("outside_supported_years");
    if (!Number.isInteger(days) || days < 1 || days > 60) throw new Error("invalid_days");
    const skipped = [];
    let cursor = options.countStart ? start : addDays(start, 1);
    let counted = 0;
    let guard = 0;
    while (counted < days) {
      guard += 1;
      if (guard > 400) throw new Error("calendar_exhausted");
      const iso = formatDate(cursor);
      const year = cursor.getUTCFullYear();
      if (year < 2026 || year > 2027) throw new Error("outside_supported_years");
      let open;
      let reason;
      if (options.dayType === "calendar") {
        open = true;
        reason = "calendar_day";
      } else if (options.mode === "both") {
        open = bothOpen(options.studioCalendar, options.clientCalendar, iso);
        reason = open ? "both_open" : "closed_on_one_side";
      } else {
        const status = dayStatus(options.calendarId, iso);
        open = status.open;
        reason = status.reason;
      }
      if (open) counted += 1;
      else skipped.push({ date: iso, reason: reason });
      if (counted < days) cursor = addDays(cursor, 1);
    }
    return { dueDate: formatDate(cursor), skipped: skipped, counted: counted };
  }

  function calendarGap(leftIso, rightIso) {
    const left = parseDate(leftIso);
    const right = parseDate(rightIso);
    return Math.round((right.getTime() - left.getTime()) / 86400000);
  }

  function analyze(input) {
    const startDate = String(input.startDate || "").trim();
    const days = Number(input.days);
    const dayType = input.dayType === "calendar" ? "calendar" : "business";
    const countStart = Boolean(input.countStart);
    const studioCalendar = input.studioCalendar;
    const clientCalendar = input.clientCalendar;
    const namedCalendar = input.namedCalendar || "unnamed";
    calendarById(studioCalendar);
    calendarById(clientCalendar);

    const studio = countForward(startDate, days, {
      dayType: dayType,
      countStart: countStart,
      calendarId: studioCalendar,
      mode: "party"
    });
    const client = countForward(startDate, days, {
      dayType: dayType,
      countStart: countStart,
      calendarId: clientCalendar,
      mode: "party"
    });
    const both = countForward(startDate, days, {
      dayType: dayType,
      countStart: countStart,
      studioCalendar: studioCalendar,
      clientCalendar: clientCalendar,
      mode: "both"
    });

    const flags = [];
    if (dayType === "business" && namedCalendar === "unnamed") {
      flags.push({
        code: "UNNAMED_CALENDAR",
        severity: "block",
        text: "The agreement says business days but does not name whose calendar counts them."
      });
    }
    if (studio.dueDate !== client.dueDate) {
      flags.push({
        code: "CALENDARS_DISAGREE",
        severity: "block",
        text: "The studio calendar and the client calendar produce different due dates."
      });
    }
    const makeupHits = [];
    [studio, client, both].forEach(function (result) {
      result.skipped.forEach(function () {});
    });
    const windowStart = parseDate(startDate);
    const windowEnd = parseDate(both.dueDate);
    for (let cursor = windowStart; cursor <= windowEnd; cursor = addDays(cursor, 1)) {
      const iso = formatDate(cursor);
      const studioStatus = dayStatus(studioCalendar, iso);
      const clientStatus = dayStatus(clientCalendar, iso);
      if (studioStatus.reason === "makeup_workday" || clientStatus.reason === "makeup_workday") {
        makeupHits.push(iso);
      }
    }
    if (makeupHits.length) {
      flags.push({
        code: "MAKEUP_WORKDAY",
        severity: "warn",
        text: "A China adjusted working weekend falls in this window: " + makeupHits.join(", ") + ". The other calendar may still treat that date as closed."
      });
    }
    const startStudio = dayStatus(studioCalendar, startDate);
    const startClient = dayStatus(clientCalendar, startDate);
    if (dayType === "business" && (!startStudio.open || !startClient.open)) {
      flags.push({
        code: "START_ON_CLOSED_DAY",
        severity: "warn",
        text: "The notice date is closed on at least one calendar. Counting still follows the chosen start rule."
      });
    }

    let agreedDue = null;
    if (namedCalendar === "studio") agreedDue = studio.dueDate;
    else if (namedCalendar === "client") agreedDue = client.dueDate;
    else if (namedCalendar === "both") agreedDue = both.dueDate;

    return {
      startDate: startDate,
      days: days,
      dayType: dayType,
      countStart: countStart,
      studioCalendar: studioCalendar,
      clientCalendar: clientCalendar,
      namedCalendar: namedCalendar,
      studioDue: studio.dueDate,
      clientDue: client.dueDate,
      bothOpenDue: both.dueDate,
      agreedDue: agreedDue,
      gapDays: Math.abs(calendarGap(studio.dueDate, client.dueDate)),
      studioSkipped: studio.skipped,
      clientSkipped: client.skipped,
      bothSkipped: both.skipped,
      flags: flags,
      ready: flags.every(function (flag) { return flag.severity !== "block"; })
    };
  }

  return {
    CALENDARS: CALENDARS,
    SAMPLE: SAMPLE,
    dayStatus: dayStatus,
    analyze: analyze
  };
});
