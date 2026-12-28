export const SAMPLE_TICKETS = [
  {
    id: "DEMO-1042",
    language: "en",
    customer: "Sample shopper A",
    order: "DEMO-ORDER-1042",
    subject: "Damaged item on arrival",
    body: "The ceramic mug arrived cracked. Photos attached in the sample thread. I need a replacement or refund.",
    vip: false,
  },
  {
    id: "DEMO-1043",
    language: "zh",
    customer: "示例顾客 B",
    order: "DEMO-ORDER-1043",
    subject: "物流延误",
    body: "订单已经晚了五天，物流信息没有更新。请告诉我包裹现在在哪里。",
    vip: false,
  },
  {
    id: "DEMO-1044",
    language: "es",
    customer: "Cliente de muestra C",
    order: "DEMO-ORDER-1044",
    subject: "Solicitud de reembolso",
    body: "Quiero un reembolso porque el pedido llegó tarde y ya no lo necesito.",
    vip: false,
  },
  {
    id: "DEMO-1045",
    language: "en",
    customer: "Sample VIP shopper D",
    order: "DEMO-ORDER-1045",
    subject: "VIP exchange request",
    body: "VIP customer here. The jacket size is wrong and I need an exchange before Friday.",
    vip: true,
  },
];

const INTENT_RULES = [
  { intent: "damaged_item", priority: "high", test: /damag|crack|broken|破损|坏了|roto|dañad/i },
  { intent: "refund", priority: "high", test: /refund|reembolso|退款/i },
  { intent: "exchange", priority: "high", test: /exchange|换货|cambio|talla|size is wrong/i },
  { intent: "shipping_delay", priority: "medium", test: /delay|late|where.*package|物流|延误|晚了|retraso|tarde/i },
];

export function triageTicket(ticket) {
  const text = [ticket.subject, ticket.body].join(" ");
  const matched = INTENT_RULES.find((rule) => rule.test.test(text)) || { intent: "general", priority: "low" };
  const priority = ticket.vip ? "urgent" : matched.priority;
  return {
    ...ticket,
    intent: matched.intent,
    priority,
    queue: ticket.vip ? "vip" : priority === "high" || priority === "urgent" ? "exceptions" : "standard",
  };
}

const DRAFTS = {
  damaged_item: {
    en: "Sorry the item arrived damaged. We can send a replacement or issue a refund for sample order {order}. Reply with the option you prefer.",
    zh: "很抱歉商品送达时已破损。示例订单 {order} 可以补发或退款，请回复您希望的处理方式。",
    es: "Lamentamos que el artículo llegara dañado. Podemos reenviar o reembolsar el pedido de muestra {order}. Indique la opción que prefiere.",
  },
  shipping_delay: {
    en: "Thanks for waiting. Sample order {order} is delayed in transit. We are checking the latest carrier scan and will update you.",
    zh: "感谢等待。示例订单 {order} 物流延误，我们正在核对最新扫描记录，并会尽快回复。",
    es: "Gracias por esperar. El pedido de muestra {order} va retrasado. Estamos revisando el último escaneo del transportista.",
  },
  refund: {
    en: "We received the refund request for sample order {order}. A teammate will confirm eligibility before any refund is marked complete.",
    zh: "已收到示例订单 {order} 的退款申请。完成退款前会先确认是否符合条件。",
    es: "Recibimos la solicitud de reembolso del pedido de muestra {order}. Confirmaremos si aplica antes de marcarlo como completado.",
  },
  exchange: {
    en: "We can start a VIP exchange for sample order {order}. Please confirm the replacement size and we will hold the outbound shipment.",
    zh: "可以为示例订单 {order} 安排换货。请确认更换尺码，我们会暂缓发出。",
    es: "Podemos iniciar un cambio VIP para el pedido de muestra {order}. Confirme la talla de reemplazo.",
  },
  general: {
    en: "Thanks for contacting the sample store about order {order}. A teammate will review this ticket.",
    zh: "感谢联系示例店铺，关于订单 {order} 的问题我们会尽快查看。",
    es: "Gracias por contactar a la tienda de muestra sobre el pedido {order}.",
  },
};

export function draftReply(ticket) {
  const triaged = ticket.intent ? ticket : triageTicket(ticket);
  const pack = DRAFTS[triaged.intent] || DRAFTS.general;
  const template = pack[triaged.language] || pack.en;
  return template.replaceAll("{order}", triaged.order);
}

export function createDesk(tickets = SAMPLE_TICKETS) {
  return {
    tickets: tickets.map(triageTicket),
    audit: [],
  };
}

export function recordAction(state, ticketId, action) {
  const ticket = state.tickets.find((item) => item.id === ticketId);
  if (!ticket) throw new Error("Unknown sample ticket");
  if (!["refund_review", "exchange_hold", "reply_drafted"].includes(action)) {
    throw new Error("Unknown demo action");
  }
  const entry = {
    at: new Date().toISOString(),
    ticketId,
    order: ticket.order,
    action,
    note: action === "refund_review"
      ? "Refund marked for review in the demo audit trail."
      : action === "exchange_hold"
        ? "Exchange hold recorded in the demo audit trail."
        : "Reply draft generated for the sample ticket.",
  };
  return {
    tickets: state.tickets,
    audit: [entry, ...state.audit],
  };
}
