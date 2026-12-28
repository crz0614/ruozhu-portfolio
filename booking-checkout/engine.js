export const SERVICES = [
  { id: "consult", name: "Initial consult", durationMin: 45, price: 90, audience: "Clinic or consultant" },
  { id: "followup", name: "Follow-up visit", durationMin: 30, price: 60, audience: "Clinic" },
  { id: "studio", name: "Studio session", durationMin: 60, price: 120, audience: "Studio" },
  { id: "workshop", name: "Strategy workshop", durationMin: 90, price: 180, audience: "Consultant" },
];

export const ADDONS = [
  { id: "intake", name: "Sample intake packet", price: 15 },
  { id: "reminder", name: "Sample reminder pack", price: 8 },
  { id: "notes", name: "Sample session notes", price: 20 },
];

export const SLOT_HOURS = ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00"];

function pad(value) {
  return String(value).padStart(2, "0");
}

export function toDateKey(date) {
  return date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate());
}

export function parseDateKey(key) {
  const [year, month, day] = String(key).split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function monthGrid(year, monthIndex) {
  const first = new Date(year, monthIndex, 1);
  const startPad = first.getDay();
  const days = new Date(year, monthIndex + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < startPad; i += 1) cells.push(null);
  for (let day = 1; day <= days; day += 1) cells.push(toDateKey(new Date(year, monthIndex, day)));
  while (cells.length % 7) cells.push(null);
  return cells;
}

export function isBookableDate(dateKey, todayKey) {
  const date = parseDateKey(dateKey);
  if (Number.isNaN(date.getTime())) return false;
  if (dateKey < todayKey) return false;
  const weekday = date.getDay();
  return weekday !== 0;
}

export function slotsForDate(dateKey, serviceId, todayKey, now = new Date()) {
  if (!isBookableDate(dateKey, todayKey)) return [];
  const service = SERVICES.find((item) => item.id === serviceId) || SERVICES[0];
  const date = parseDateKey(dateKey);
  const weekend = date.getDay() === 6;
  return SLOT_HOURS.filter((slot) => {
    if (weekend && (slot === "09:00" || slot === "17:00")) return false;
    if (service.durationMin >= 90 && slot === "17:00") return false;
    if (dateKey === todayKey) {
      const [hour, minute] = slot.split(":").map(Number);
      const slotStart = parseDateKey(dateKey);
      slotStart.setHours(hour, minute, 0, 0);
      if (slotStart <= now) return false;
    }
    return true;
  }).map((slot) => ({
    id: dateKey + "T" + slot,
    dateKey,
    time: slot,
    durationMin: service.durationMin,
  }));
}

export function priceBooking(serviceId, addonIds = []) {
  const service = SERVICES.find((item) => item.id === serviceId) || SERVICES[0];
  const addons = ADDONS.filter((item) => addonIds.includes(item.id));
  const total = service.price + addons.reduce((sum, item) => sum + item.price, 0);
  return { service, addons, total, currency: "USD", demo: true };
}

export function createBooking(input = {}) {
  const todayKey = input.todayKey || toDateKey(new Date());
  const priced = priceBooking(input.serviceId, input.addonIds || []);
  const slots = slotsForDate(input.dateKey, priced.service.id, todayKey, input.now || new Date());
  const slot = slots.find((item) => item.time === input.time);
  if (!slot) throw new Error("Choose an available sample time slot");
  const guest = String(input.guestName || "Sample guest").trim() || "Sample guest";
  const email = String(input.guestEmail || "demo-guest@example.com").trim() || "demo-guest@example.com";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Enter a sample email address");
  return {
    id: "DEMO-BOOK-" + slot.id.replaceAll(/[-:]/g, ""),
    guestName: guest,
    guestEmail: email,
    service: priced.service,
    addons: priced.addons,
    total: priced.total,
    currency: priced.currency,
    dateKey: slot.dateKey,
    time: slot.time,
    durationMin: priced.service.durationMin,
    payment: "simulated",
    disclaimer: "Simulated demo checkout. No card details collected and no real payment processed.",
  };
}

function icsStamp(dateKey, time, durationMin) {
  const start = parseDateKey(dateKey);
  const [hour, minute] = time.split(":").map(Number);
  start.setHours(hour, minute, 0, 0);
  const end = new Date(start.getTime() + durationMin * 60000);
  const fmt = (date) => (
    date.getFullYear()
    + pad(date.getMonth() + 1)
    + pad(date.getDate())
    + "T"
    + pad(date.getHours())
    + pad(date.getMinutes())
    + "00"
  );
  return { start: fmt(start), end: fmt(end) };
}

export function buildIcs(booking) {
  const stamp = icsStamp(booking.dateKey, booking.time, booking.durationMin);
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//River studio//Booking Demo//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    "UID:" + booking.id + "@ruozhu-portfolio-demo",
    "DTSTAMP:" + stamp.start,
    "DTSTART:" + stamp.start,
    "DTEND:" + stamp.end,
    "SUMMARY:" + booking.service.name + " · interactive demo booking",
    "DESCRIPTION:Simulated demo booking. Not a real appointment and no payment was collected.",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}

export function receiptText(booking) {
  return [
    "Interactive demo booking receipt",
    booking.disclaimer,
    "",
    "Receipt: " + booking.id,
    "Guest: " + booking.guestName,
    "Service: " + booking.service.name + " · " + booking.durationMin + " min",
    "When: " + booking.dateKey + " " + booking.time,
    "Add-ons: " + (booking.addons.map((item) => item.name).join(", ") || "none"),
    "Sample total: USD " + booking.total,
    "Payment: simulated demo checkout, no card collected",
  ].join("\n");
}
