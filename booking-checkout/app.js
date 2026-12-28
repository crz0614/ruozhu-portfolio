import {
  ADDONS,
  SERVICES,
  buildIcs,
  createBooking,
  isBookableDate,
  monthGrid,
  priceBooking,
  receiptText,
  slotsForDate,
  toDateKey,
} from "./engine.js";

const $ = (id) => document.getElementById(id);
const today = new Date();
const todayKey = toDateKey(today);
const state = {
  step: 1,
  serviceId: "consult",
  year: today.getFullYear(),
  month: today.getMonth(),
  dateKey: "",
  time: "",
  addons: new Set(),
  booking: null,
};

function money(amount) {
  return "USD " + Number(amount).toLocaleString("en-US");
}

function download(filename, text) {
  const blob = new Blob([text], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function setStep(step) {
  state.step = step;
  document.querySelectorAll("[data-step]").forEach((panel) => {
    panel.hidden = Number(panel.dataset.step) !== step;
  });
  document.querySelectorAll("[data-step-label]").forEach((label) => {
    if (Number(label.dataset.stepLabel) === step) label.setAttribute("aria-current", "step");
    else label.removeAttribute("aria-current");
  });
}

function renderServices() {
  $("serviceList").innerHTML = SERVICES.map((service) => (
    `<button type="button" class="item" data-service="${service.id}" aria-pressed="${state.serviceId === service.id}">
      <header><b>${service.name}</b><span class="tag">${money(service.price)}</span></header>
      <span class="muted">${service.durationMin} min · ${service.audience} · sample price</span>
    </button>`
  )).join("");
}

function renderCalendar() {
  const label = new Date(state.year, state.month, 1).toLocaleString("en-US", { month: "long", year: "numeric" });
  $("monthLabel").textContent = label;
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => `<span class="dow">${day}</span>`).join("");
  const cells = monthGrid(state.year, state.month).map((dateKey) => {
    if (!dateKey) return `<span></span>`;
    const enabled = isBookableDate(dateKey, todayKey);
    return `<button type="button" class="choice" data-date="${dateKey}" aria-pressed="${state.dateKey === dateKey}" ${enabled ? "" : "disabled"}>${Number(dateKey.slice(-2))}</button>`;
  }).join("");
  $("calendar").innerHTML = days + cells;
  const slots = state.dateKey ? slotsForDate(state.dateKey, state.serviceId, todayKey, new Date()) : [];
  $("slotList").innerHTML = slots.length
    ? slots.map((slot) => `<button type="button" class="choice slot" data-time="${slot.time}" aria-pressed="${state.time === slot.time}">${slot.time}</button>`).join("")
    : `<p class="muted">Pick a sample weekday or Saturday to see time slots.</p>`;
}

function renderAddons() {
  $("addonList").innerHTML = ADDONS.map((addon) => (
    `<label class="check"><input type="checkbox" data-addon="${addon.id}" ${state.addons.has(addon.id) ? "checked" : ""}> ${addon.name} · ${money(addon.price)}</label>`
  )).join("");
}

function renderCheckout() {
  const priced = priceBooking(state.serviceId, [...state.addons]);
  $("checkoutSummary").innerHTML = [
    `<div class="item"><header><b>${priced.service.name}</b><span class="tag">${priced.service.durationMin} min</span></header><span class="muted">${state.dateKey} ${state.time} · ${money(priced.service.price)}</span></div>`,
    ...priced.addons.map((addon) => `<div class="item"><header><b>${addon.name}</b><span>${money(addon.price)}</span></header></div>`),
    `<div class="item"><header><b>Sample total</b><span>${money(priced.total)}</span></header><span class="muted">Simulated demo amount. No payment will be collected.</span></div>`,
  ].join("");
}

$("serviceList").addEventListener("click", (event) => {
  const button = event.target.closest("[data-service]");
  if (!button) return;
  state.serviceId = button.dataset.service;
  state.time = "";
  renderServices();
});

$("toCalendar").addEventListener("click", () => {
  setStep(2);
  renderCalendar();
  $("status").textContent = "Choose a sample date and time slot.";
});

$("prevMonth").addEventListener("click", () => {
  const date = new Date(state.year, state.month - 1, 1);
  state.year = date.getFullYear();
  state.month = date.getMonth();
  renderCalendar();
});

$("nextMonth").addEventListener("click", () => {
  const date = new Date(state.year, state.month + 1, 1);
  state.year = date.getFullYear();
  state.month = date.getMonth();
  renderCalendar();
});

$("calendar").addEventListener("click", (event) => {
  const button = event.target.closest("[data-date]");
  if (!button || button.disabled) return;
  state.dateKey = button.dataset.date;
  state.time = "";
  renderCalendar();
});

$("slotList").addEventListener("click", (event) => {
  const button = event.target.closest("[data-time]");
  if (!button) return;
  state.time = button.dataset.time;
  renderCalendar();
});

$("backService").addEventListener("click", () => setStep(1));
$("toAddons").addEventListener("click", () => {
  if (!state.dateKey || !state.time) {
    $("status").textContent = "Choose a sample date and time before continuing.";
    $("status").dataset.bad = "true";
    return;
  }
  $("status").dataset.bad = "false";
  renderAddons();
  setStep(3);
});
$("backCalendar").addEventListener("click", () => setStep(2));
$("addonList").addEventListener("change", (event) => {
  const input = event.target.closest("[data-addon]");
  if (!input) return;
  if (input.checked) state.addons.add(input.dataset.addon);
  else state.addons.delete(input.dataset.addon);
});
$("toCheckout").addEventListener("click", () => {
  renderCheckout();
  setStep(4);
  $("status").textContent = "Review the simulated checkout. No card details are collected.";
});
$("backAddons").addEventListener("click", () => setStep(3));
$("confirmBooking").addEventListener("click", () => {
  try {
    state.booking = createBooking({
      serviceId: state.serviceId,
      addonIds: [...state.addons],
      dateKey: state.dateKey,
      time: state.time,
      guestName: $("guestName").value,
      guestEmail: $("guestEmail").value,
      todayKey,
      now: new Date(),
    });
    $("receipt").textContent = receiptText(state.booking);
    setStep(5);
    $("status").textContent = "Simulated booking confirmed. Download the sample calendar invite.";
    $("status").dataset.bad = "false";
  } catch (error) {
    $("status").textContent = error.message;
    $("status").dataset.bad = "true";
  }
});
$("downloadIcs").addEventListener("click", () => {
  if (!state.booking) return;
  download(state.booking.id + ".ics", buildIcs(state.booking));
  $("status").textContent = "Sample calendar invite downloaded.";
});
$("restartFlow").addEventListener("click", () => {
  state.booking = null;
  state.dateKey = "";
  state.time = "";
  state.addons = new Set();
  setStep(1);
  renderServices();
  $("status").textContent = "Select a sample service to start the booking flow.";
});

renderServices();
