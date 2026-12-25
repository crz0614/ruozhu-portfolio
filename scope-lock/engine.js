/**
 * Scope Lock — deterministic, rule-based scope checker.
 * Runs in the browser or in Node. No network calls. No DOM required.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.ScopeLockEngine = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const SAMPLE_LABEL = "Sample only, not a real client case";

  const SAMPLE_EN = [
    SAMPLE_LABEL,
    "",
    "Project brief: storefront checkout repair",
    "",
    "1. Integrate Stripe checkout for 3 products within 10 days.",
    "2. Connect paid orders to Notion.",
    "3. Launch by December 31, 2026.",
    "4. The storefront should feel fast, seamless and user-friendly.",
    "5. Custom mobile apps are out of scope.",
    "6. Provide a short handoff note after launch.",
  ].join("\n");

  const SAMPLE_ZH = [
    SAMPLE_LABEL,
    "",
    "项目说明：店铺结账修复",
    "",
    "1. 集成 Stripe 结账，覆盖 5 个商品，并在十天内完成。",
    "2. 将已支付订单同步到 Notion。",
    "3. 于 2026年12月15日 上线。",
    "4. 店铺界面应当尽快完成，并且友好、流畅。",
    "5. 上线后提供一份简短交接说明。",
  ].join("\n");

  const EVIDENCE_LEVELS = [
    "Rule-extracted",
    "Human-confirmed",
    "Sample",
    "Real acceptance",
  ];

  const PLATFORMS = [
    "Stripe",
    "Shopify",
    "Notion",
    "WordPress",
    "Amazon",
    "eBay",
    "GitHub",
    "Slack",
    "FedEx",
    "UPS",
    "WooCommerce",
    "PayPal",
    "Zapier",
    "HubSpot",
    "Salesforce",
    "Gmail",
    "Google Sheets",
    "Airtable",
    "Twilio",
    "SendGrid",
    "Taobao",
    "Tmall",
    "Pinduoduo",
    "Douyin",
    "Xiaohongshu",
    "Square",
    "QuickBooks",
    "Xero",
    "Jira",
    "Trello",
    "Asana",
    "Linear",
    "Figma",
    "Vercel",
    "Netlify",
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "Redis",
    "Docker",
    "OpenAI",
    "Discord",
    "Telegram",
    "WhatsApp",
    "WeChat",
    "Alipay",
    "USPS",
    "DHL",
  ];

  const VAGUE_EN = [
    "as soon as possible",
    "user-friendly",
    "user friendly",
    "state of the art",
    "best-in-class",
    "cutting-edge",
    "high quality",
    "easy to use",
    "as needed",
    "and so on",
    "seamless",
    "quickly",
    "intuitive",
    "modern",
    "robust",
    "scalable",
    "flexible",
    "efficient",
    "professional",
    "beautiful",
    "nice",
    "soon",
    "fast",
    "asap",
    "tbd",
    "etc.",
    "etc",
  ];

  const VAGUE_ZH = ["尽快", "友好", "流畅", "相关", "适当", "等等", "尽量", "及时", "左右", "大概"];

  const EXCLUSION_EN = [
    "not included",
    "out of scope",
    "excluding",
    "excluded",
    "exclude",
    "excludes",
  ];

  const INCLUSION_EN = ["including", "included", "includes", "include"];

  const EXCLUSION_ZH = [
    "不在本次范围内",
    "不在本次范围",
    "不在此范围内",
    "不在此范围",
    "不在范围内",
    "不在范围",
    "不包括在内",
    "不包括",
    "不包含",
    "不含",
    "除外",
    "排除在外",
  ];
  const INCLUSION_ZH = ["包含"];
  const AMOUNT_PATTERN = "(?:\\d{1,3}(?:,\\d{3})+(?:\\.\\d+)?|\\d+(?:\\.\\d+)?)";
  const FEATURE_PATTERNS = [
    "mobile apps",
    "mobile app",
    "android apps",
    "android app",
    "ios apps",
    "ios app",
    "admin panels",
    "admin panel",
    "admin dashboards",
    "admin dashboard",
    "customer portals",
    "customer portal",
    "dashboards",
    "dashboard",
    "portals",
    "portal",
    "webhooks",
    "webhook",
    "authentication",
    "notifications",
    "notification",
  ];
  const FEATURE_CANONICAL = {
    "mobile apps": "mobile app",
    "mobile app": "mobile app",
    "android apps": "android app",
    "android app": "android app",
    "ios apps": "ios app",
    "ios app": "ios app",
    "admin panels": "admin panel",
    "admin panel": "admin panel",
    "admin dashboards": "admin dashboard",
    "admin dashboard": "admin dashboard",
    "customer portals": "customer portal",
    "customer portal": "customer portal",
    "dashboards": "dashboard",
    "dashboard": "dashboard",
    "portals": "portal",
    "portal": "portal",
    "webhooks": "webhook",
    "webhook": "webhook",
    "authentication": "authentication",
    "notifications": "notification",
    "notification": "notification",
  };
  const FEATURE_SPECIFIC_COVERS_GENERIC = {
    dashboard: ["admin dashboard"],
    portal: ["customer portal"],
  };

  const STOPWORDS = new Set([
    "a", "an", "the", "and", "or", "to", "of", "for", "in", "on", "by", "with",
    "from", "at", "as", "is", "are", "be", "this", "that", "it", "its", "into",
    "after", "before", "within", "should", "shall", "will", "must", "can",
    "please", "provide", "short", "note", "project", "brief", "sample", "only",
    "real", "client", "case", "not",
  ]);

  const MONTHS = {
    january: 1, jan: 1, february: 2, feb: 2, march: 3, mar: 3, april: 4, apr: 4,
    may: 5, june: 6, jun: 6, july: 7, jul: 7, august: 8, aug: 8, september: 9,
    sep: 9, sept: 9, october: 10, oct: 10, november: 11, nov: 11, december: 12, dec: 12,
  };

  const CN_DIGITS = {
    零: 0, "〇": 0, 一: 1, 二: 2, 两: 2, 兩: 2, 三: 3, 四: 4,
    五: 5, 六: 6, 七: 7, 八: 8, 九: 9,
  };

  const UNIT_ALIASES = {
    day: "day", days: "day", 天: "day", 日: "day", 工作日: "day",
    hour: "hour", hours: "hour", 小时: "hour", 小時: "hour",
    week: "week", weeks: "week", 周: "week", 週: "week",
    month: "month", months: "month", 个月: "month", 個月: "month",
    platform: "platform", platforms: "platform", 平台: "platform",
    product: "product", products: "product", 商品: "product", 产品: "product", 產品: "product",
    item: "item", items: "item", 项: "item", 項: "item",
    page: "page", pages: "page", 页: "page", 頁: "page",
    integration: "integration", integrations: "integration", 集成: "integration",
    user: "user", users: "user", 用户: "user", 用戶: "user",
    usd: "USD", dollar: "USD", dollars: "USD", 美元: "USD",
    cny: "CNY", rmb: "CNY", 人民币: "CNY", 人民幣: "CNY", 元: "CNY",
    eur: "EUR", euro: "EUR", euros: "EUR", 欧元: "EUR",
    gbp: "GBP", pound: "GBP", pounds: "GBP",
    count: "count", 个: "count", 個: "count",
  };

  function escapeRegExp(value) {
    return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function normalizeNewlines(text) {
    return String(text || "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  }

  function splitLines(text) {
    return normalizeNewlines(text).split("\n");
  }

  function parseChineseNumeral(input) {
    const raw = String(input || "").trim();
    if (!raw) return null;
    if (/^\d+(?:\.\d+)?$/.test(raw)) return Number(raw);
    const chars = Array.from(raw);
    if (!chars.every((ch) => CN_DIGITS[ch] !== undefined || ch === "十" || ch === "百" || ch === "千")) {
      return null;
    }
    let total = 0;
    let current = 0;
    for (const ch of chars) {
      if (ch === "千") {
        total += (current || 1) * 1000;
        current = 0;
      } else if (ch === "百") {
        total += (current || 1) * 100;
        current = 0;
      } else if (ch === "十") {
        total += (current || 1) * 10;
        current = 0;
      } else {
        current = CN_DIGITS[ch];
      }
    }
    return total + current;
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function isoDate(year, month, day) {
    if (!year || month < 1 || month > 12 || day < 1 || day > 31) return null;
    return year + "-" + pad2(month) + "-" + pad2(day);
  }

  function monthDayKey(month, day) {
    if (month < 1 || month > 12 || day < 1 || day > 31) return null;
    return pad2(month) + "-" + pad2(day);
  }

  function collectMatches(text, regex) {
    const source = String(text || "");
    const flags = regex.flags.includes("g") ? regex.flags : regex.flags + "g";
    const re = new RegExp(regex.source, flags);
    const matches = [];
    let match;
    while ((match = re.exec(source))) {
      matches.push(match);
      if (match[0] === "") re.lastIndex += 1;
    }
    return matches;
  }

  function maskRanges(text, ranges) {
    const chars = Array.from(String(text || ""));
    ranges.forEach(function (range) {
      for (let i = range.start; i < range.end && i < chars.length; i += 1) {
        chars[i] = " ";
      }
    });
    return chars.join("");
  }

  function extractDates(text) {
    const source = String(text || "");
    const found = [];
    const occupied = [];

    function overlaps(start, end) {
      return occupied.some(function (range) {
        return start < range.end && end > range.start;
      });
    }

    function add(raw, start, info) {
      const end = start + raw.length;
      if (overlaps(start, end)) return;
      occupied.push({ start: start, end: end });
      found.push({
        raw: raw,
        start: start,
        end: end,
        year: info.year || null,
        month: info.month,
        day: info.day,
        iso: info.year ? isoDate(info.year, info.month, info.day) : null,
        monthDay: monthDayKey(info.month, info.day),
        format: info.format,
        ambiguous: Boolean(info.ambiguous),
      });
    }

    collectMatches(source, /\b(\d{4})-(\d{2})-(\d{2})\b/g).forEach(function (match) {
      add(match[0], match.index, {
        year: Number(match[1]),
        month: Number(match[2]),
        day: Number(match[3]),
        format: "iso",
      });
    });

    collectMatches(source, /\b(\d{4})\/(\d{1,2})\/(\d{1,2})\b/g).forEach(function (match) {
      add(match[0], match.index, {
        year: Number(match[1]),
        month: Number(match[2]),
        day: Number(match[3]),
        format: "iso-slash",
      });
    });

    collectMatches(source, /(\d{4})年(\d{1,2})月(\d{1,2})日/g).forEach(function (match) {
      add(match[0], match.index, {
        year: Number(match[1]),
        month: Number(match[2]),
        day: Number(match[3]),
        format: "zh-full",
      });
    });

    collectMatches(source, /(\d{1,2})月(\d{1,2})日/g).forEach(function (match) {
      add(match[0], match.index, {
        year: null,
        month: Number(match[1]),
        day: Number(match[2]),
        format: "zh-month-day",
      });
    });

    const monthName = "(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)";
    collectMatches(source, new RegExp("\\b" + monthName + "\\s+(\\d{1,2})(?:st|nd|rd|th)?,?\\s+(\\d{4})\\b", "gi")).forEach(function (match) {
      add(match[0], match.index, {
        year: Number(match[3]),
        month: MONTHS[match[1].toLowerCase()],
        day: Number(match[2]),
        format: "us-long",
      });
    });

    collectMatches(source, new RegExp("\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+" + monthName + ",?\\s+(\\d{4})\\b", "gi")).forEach(function (match) {
      add(match[0], match.index, {
        year: Number(match[3]),
        month: MONTHS[match[2].toLowerCase()],
        day: Number(match[1]),
        format: "uk-long",
      });
    });

    collectMatches(source, /\b(\d{1,2})\/(\d{1,2})\/(\d{4})\b/g).forEach(function (match) {
      const first = Number(match[1]);
      const second = Number(match[2]);
      const year = Number(match[3]);
      let month;
      let day;
      let format;
      let ambiguous = false;
      if (first > 12 && second <= 12) {
        day = first;
        month = second;
        format = "uk-numeric";
      } else if (second > 12 && first <= 12) {
        month = first;
        day = second;
        format = "us-numeric";
      } else {
        month = first;
        day = second;
        format = "numeric-ambiguous";
        ambiguous = true;
      }
      add(match[0], match.index, { year: year, month: month, day: day, format: format, ambiguous: ambiguous });
    });

    found.sort(function (a, b) { return a.start - b.start; });
    return found;
  }

  function canonicalUnit(unit) {
    if (!unit) return "count";
    const key = String(unit).toLowerCase();
    return UNIT_ALIASES[unit] || UNIT_ALIASES[key] || key;
  }

  function extractNumbersAndUnits(text) {
    const dates = extractDates(text);
    const masked = maskRanges(text, dates);
    const found = [];
    const occupied = [];

    function overlaps(start, end) {
      return occupied.some(function (range) {
        return start < range.end && end > range.start;
      });
    }

    function add(raw, start, value, unit, kind) {
      if (value === null || Number.isNaN(value)) return;
      const end = start + raw.length;
      if (overlaps(start, end)) return;
      occupied.push({ start: start, end: end });
      found.push({
        raw: raw,
        start: start,
        end: end,
        value: value,
        unit: canonicalUnit(unit),
        kind: kind || "quantity",
      });
    }

    collectMatches(masked, new RegExp("\\$\\s*(" + AMOUNT_PATTERN + ")", "g")).forEach(function (match) {
      add(match[0], match.index, Number(match[1].replace(/,/g, "")), "USD", "currency");
    });

    collectMatches(masked, new RegExp("€\\s*(" + AMOUNT_PATTERN + ")", "g")).forEach(function (match) {
      add(match[0], match.index, Number(match[1].replace(/,/g, "")), "EUR", "currency");
    });

    collectMatches(masked, new RegExp("£\\s*(" + AMOUNT_PATTERN + ")", "g")).forEach(function (match) {
      add(match[0], match.index, Number(match[1].replace(/,/g, "")), "GBP", "currency");
    });

    collectMatches(masked, new RegExp("\\b(USD|EUR|GBP|CNY|RMB)\\s*(" + AMOUNT_PATTERN + ")\\b", "gi")).forEach(function (match) {
      add(match[0], match.index, Number(match[2].replace(/,/g, "")), match[1], "currency");
    });

    collectMatches(masked, new RegExp("\\b(" + AMOUNT_PATTERN + ")\\s*(USD|EUR|GBP|CNY|RMB|dollars?|euros?|pounds?)\\b", "gi")).forEach(function (match) {
      add(match[0], match.index, Number(match[1].replace(/,/g, "")), match[2], "currency");
    });

    collectMatches(masked, /(\d+(?:\.\d+)?)\s*(美元|人民币|人民幣|欧元|元)/g).forEach(function (match) {
      add(match[0], match.index, Number(match[1]), match[2], "currency");
    });

    collectMatches(masked, /([零〇一二两兩三四五六七八九十百千]+)\s*(美元|人民币|人民幣|欧元|元)/g).forEach(function (match) {
      add(match[0], match.index, parseChineseNumeral(match[1]), match[2], "currency");
    });

    const unitPattern = "working days?|days?|hours?|weeks?|months?|platforms?|products?|items?|pages?|integrations?|users?|工作日|小时|小時|个月|個月|平台|商品|产品|產品|用户|用戶|天|日|周|週|项|項|页|頁";
    collectMatches(masked, new RegExp("(\\d+(?:\\.\\d+)?)\\s*(?:个|個)?\\s*(" + unitPattern + ")", "gi")).forEach(function (match) {
      add(match[0], match.index, Number(match[1]), match[2], "quantity");
    });

    collectMatches(masked, new RegExp("([零〇一二两兩三四五六七八九十百千]+)\\s*(?:个|個)?\\s*(" + unitPattern + ")", "g")).forEach(function (match) {
      add(match[0], match.index, parseChineseNumeral(match[1]), match[2], "quantity");
    });

    collectMatches(masked, /(\d+(?:\.\d+)?)\s*(个|個)/g).forEach(function (match) {
      add(match[0], match.index, Number(match[1]), "count", "quantity");
    });

    collectMatches(masked, /([零〇一二两兩三四五六七八九十百千]+)\s*(个|個)/g).forEach(function (match) {
      add(match[0], match.index, parseChineseNumeral(match[1]), "count", "quantity");
    });

    collectMatches(masked, /\b(\d+(?:\.\d+)?)\b/g).forEach(function (match) {
      add(match[0], match.index, Number(match[1]), "count", "bare");
    });

    found.sort(function (a, b) { return a.start - b.start; });
    return found;
  }

  function extractPlatforms(text) {
    const source = String(text || "");
    const found = [];
    PLATFORMS.forEach(function (name) {
      const re = new RegExp("\\b" + escapeRegExp(name) + "\\b", "gi");
      collectMatches(source, re).forEach(function (match) {
        found.push({
          name: name,
          raw: match[0],
          start: match.index,
          end: match.index + match[0].length,
        });
      });
    });
    found.sort(function (a, b) { return a.start - b.start; });
    return found;
  }

  function findPhrases(text, phrases, language) {
    const source = String(text || "");
    const found = [];
    const occupied = [];

    function overlaps(start, end) {
      return occupied.some(function (range) {
        return start < range.end && end > range.start;
      });
    }

    phrases
      .slice()
      .sort(function (a, b) { return b.length - a.length; })
      .forEach(function (phrase) {
        if (language === "zh") {
          let from = 0;
          while (from < source.length) {
            const index = source.indexOf(phrase, from);
            if (index === -1) break;
            const end = index + phrase.length;
            if (!overlaps(index, end)) {
              occupied.push({ start: index, end: end });
              found.push({ phrase: phrase, raw: source.slice(index, end), start: index, end: end });
            }
            from = index + phrase.length;
          }
        } else {
          const re = new RegExp("\\b" + escapeRegExp(phrase).replace(/\\\./g, "\\.?") + "\\b", "gi");
          collectMatches(source, re).forEach(function (match) {
            const end = match.index + match[0].length;
            if (!overlaps(match.index, end)) {
              occupied.push({ start: match.index, end: end });
              found.push({ phrase: phrase, raw: match[0], start: match.index, end: end });
            }
          });
        }
      });

    found.sort(function (a, b) { return a.start - b.start; });
    return found;
  }

  function extractScopeTerms(text) {
    const source = String(text || "");
    const exclusions = findPhrases(source, EXCLUSION_EN, "en").concat(findPhrases(source, EXCLUSION_ZH, "zh"));
    const exclusionRanges = exclusions.map(function (item) {
      return { start: item.start, end: item.end };
    });
    const masked = maskRanges(source, exclusionRanges);
    const inclusions = findPhrases(masked, INCLUSION_EN, "en").concat(findPhrases(masked, INCLUSION_ZH, "zh"));
    exclusions.sort(function (a, b) { return a.start - b.start; });
    inclusions.sort(function (a, b) { return a.start - b.start; });
    return { inclusions: inclusions, exclusions: exclusions };
  }

  function extractVagueTerms(text) {
    return findPhrases(text, VAGUE_EN, "en").concat(findPhrases(text, VAGUE_ZH, "zh")).sort(function (a, b) {
      return a.start - b.start;
    });
  }

  function lineNumberAt(text, index) {
    return splitLines(String(text || "").slice(0, index)).length;
  }

  function sourceLineAt(text, index) {
    const lines = splitLines(text);
    const lineNo = lineNumberAt(text, index);
    return { lineNumber: lineNo, sourceLine: lines[lineNo - 1] || "" };
  }

  function isIgnorableLine(line) {
    const trimmed = String(line || "").trim();
    if (!trimmed) return true;
    if (trimmed === SAMPLE_LABEL) return true;
    if (/^(project brief|scope|requirements?)\b/i.test(trimmed)) return true;
    if (/^(项目说明|范围|需求)([：:\s]|$)/.test(trimmed)) return true;
    return false;
  }

  function parseItemHeader(line) {
    const numbered = String(line).match(/^\s*(?:(?:item|requirement|req)\s*)?(\d+)\s*[\.\)、．:：]\s*(.*)$/i);
    if (numbered) {
      return { number: Number(numbered[1]), text: numbered[2], explicit: true };
    }
    const chinese = String(line).match(/^\s*([一二三四五六七八九十]+)\s*[、.．]\s*(.*)$/);
    if (chinese) {
      return { number: parseChineseNumeral(chinese[1]), text: chinese[2], explicit: true };
    }
    const bullet = String(line).match(/^\s*[-*•]\s+(.*)$/);
    if (bullet) {
      return { number: null, text: bullet[1], explicit: false };
    }
    return null;
  }

  function splitItems(text) {
    const lines = splitLines(text);
    const items = [];
    let current = null;
    let sawExplicit = false;

    function pushCurrent() {
      if (!current) return;
      current.text = current.text.trim();
      if (current.text) items.push(current);
      current = null;
    }

    lines.forEach(function (line, index) {
      const header = parseItemHeader(line);
      if (header) {
        pushCurrent();
        if (header.explicit) sawExplicit = true;
        current = {
          number: header.number,
          explicitNumber: header.explicit,
          text: header.text,
          sourceLines: [line],
          startLine: index + 1,
        };
        return;
      }
      if (current && String(line).trim()) {
        current.text += " " + String(line).trim();
        current.sourceLines.push(line);
        return;
      }
      if (!current && !isIgnorableLine(line)) {
        current = {
          number: null,
          explicitNumber: false,
          text: String(line).trim(),
          sourceLines: [line],
          startLine: index + 1,
        };
        pushCurrent();
      }
    });
    pushCurrent();

    items.forEach(function (item, index) {
      if (item.number == null) item.number = index + 1;
      item.index = index;
    });

    return { items: items, sawExplicit: sawExplicit };
  }

  function unique(values) {
    return Array.from(new Set(values));
  }

  function quantityKey(entry) {
    return String(entry.value) + ":" + entry.unit;
  }

  function dateKey(entry) {
    if (entry.iso) return entry.iso;
    if (entry.monthDay) return "md:" + entry.monthDay;
    return "raw:" + entry.raw;
  }

  function analyzeItem(item, fullText) {
    const text = item.text;
    const dates = extractDates(text);
    const numbers = extractNumbersAndUnits(text);
    const platforms = extractPlatforms(text);
    const terms = extractScopeTerms(text);
    const vague = extractVagueTerms(text);
    const measurable = numbers.some(function (entry) { return entry.kind !== "bare"; }) || dates.length > 0;
    return {
      number: item.number,
      explicitNumber: item.explicitNumber,
      text: item.text,
      sourceLines: item.sourceLines.slice(),
      startLine: item.startLine,
      dates: dates,
      numbers: numbers,
      platforms: platforms,
      inclusions: terms.inclusions,
      exclusions: terms.exclusions,
      vague: vague,
      missingMeasurable: !measurable,
      fullText: fullText,
    };
  }

  function flag(type, message, sourceLines, extra) {
    return Object.assign({
      type: type,
      message: message,
      sourceLines: sourceLines || [],
    }, extra || {});
  }

  function analyzeDocument(text) {
    const source = normalizeNewlines(text);
    const split = splitItems(source);
    const items = split.items.map(function (item) { return analyzeItem(item, source); });
    const flags = [];

    items.forEach(function (item) {
      item.vague.forEach(function (term) {
        flags.push(flag(
          "vague",
          "Vague or untestable wording: \"" + term.raw + "\"",
          item.sourceLines,
          { itemNumber: item.number, term: term.raw }
        ));
      });
      if (item.missingMeasurable) {
        flags.push(flag(
          "missing-measurable",
          "Item " + item.number + " has no extracted number, unit, or date.",
          item.sourceLines,
          { itemNumber: item.number }
        ));
      }
      item.exclusions.forEach(function (term) {
        flags.push(flag(
          "exclusion",
          "Explicit exclusion: \"" + term.raw + "\"",
          item.sourceLines,
          { itemNumber: item.number, term: term.raw }
        ));
      });
      item.dates.filter(function (entry) { return entry.ambiguous; }).forEach(function (entry) {
        flags.push(flag(
          "ambiguous-date",
          "Ambiguous numeric date \"" + entry.raw + "\" — review US/UK day-month order manually.",
          item.sourceLines,
          { itemNumber: item.number, term: entry.raw }
        ));
      });
    });

    return {
      text: source,
      items: items,
      flags: flags,
      dates: extractDates(source),
      numbers: extractNumbersAndUnits(source),
      platforms: extractPlatforms(source),
      terms: extractScopeTerms(source),
      vague: extractVagueTerms(source),
      sawExplicit: split.sawExplicit,
    };
  }

  function itemMap(items) {
    const map = new Map();
    items.forEach(function (item) {
      if (!map.has(item.number)) map.set(item.number, item);
    });
    return map;
  }

  function alignItems(enItems, zhItems, enExplicit, zhExplicit) {
    const canAlignByNumber = enExplicit && zhExplicit &&
      enItems.every(function (item) { return item.explicitNumber; }) &&
      zhItems.every(function (item) { return item.explicitNumber; });

    if (canAlignByNumber) {
      const zhByNumber = itemMap(zhItems);
      const used = new Set();
      const pairs = enItems.map(function (enItem) {
        const zhItem = zhByNumber.get(enItem.number) || null;
        if (zhItem) used.add(zhItem.number);
        return {
          number: enItem.number,
          en: enItem,
          zh: zhItem,
          alignment: "explicit-number",
          unverified: false,
        };
      });
      zhItems.forEach(function (zhItem) {
        if (!used.has(zhItem.number)) {
          pairs.push({
            number: zhItem.number,
            en: null,
            zh: zhItem,
            alignment: "explicit-number",
            unverified: false,
          });
        }
      });
      return { pairs: pairs, method: "explicit-number", unverified: false };
    }

    const length = Math.max(enItems.length, zhItems.length);
    const pairs = [];
    for (let i = 0; i < length; i += 1) {
      pairs.push({
        number: i + 1,
        en: enItems[i] || null,
        zh: zhItems[i] || null,
        alignment: "order",
        unverified: true,
      });
    }
    return { pairs: pairs, method: "order", unverified: true };
  }

  function comparePair(pair) {
    const flags = [];
    const sourceLines = []
      .concat(pair.en ? pair.en.sourceLines : [])
      .concat(pair.zh ? pair.zh.sourceLines : []);

    if (pair.unverified) {
      flags.push(flag(
        "alignment-unverified",
        "Alignment unverified — review manually",
        sourceLines,
        { itemNumber: pair.number }
      ));
    }

    if (!pair.en || !pair.zh) {
      flags.push(flag(
        "one-sided-item",
        "Item " + pair.number + " appears in only one language.",
        sourceLines,
        { itemNumber: pair.number }
      ));
      return flags;
    }

    const enQty = unique(pair.en.numbers.filter(function (n) { return n.kind !== "bare"; }).map(quantityKey));
    const zhQty = unique(pair.zh.numbers.filter(function (n) { return n.kind !== "bare"; }).map(quantityKey));
    enQty.forEach(function (key) {
      if (zhQty.indexOf(key) === -1) {
        flags.push(flag(
          "quantity-mismatch",
          "Number/unit " + key.replace(":", " ") + " appears in English item " + pair.number + " but not in the aligned Chinese item.",
          sourceLines,
          { itemNumber: pair.number, key: key }
        ));
      }
    });
    zhQty.forEach(function (key) {
      if (enQty.indexOf(key) === -1) {
        flags.push(flag(
          "quantity-mismatch",
          "Number/unit " + key.replace(":", " ") + " appears in Chinese item " + pair.number + " but not in the aligned English item.",
          sourceLines,
          { itemNumber: pair.number, key: key }
        ));
      }
    });

    const enDates = unique(pair.en.dates.map(dateKey));
    const zhDates = unique(pair.zh.dates.map(dateKey));
    enDates.forEach(function (key) {
      const matched = zhDates.indexOf(key) !== -1 || pair.zh.dates.some(function (date) {
        return key.indexOf("md:") !== 0 && date.monthDay && key.slice(5) === date.monthDay;
      });
      if (!matched && zhDates.every(function (zhKey) { return zhKey !== key && !(key.length === 10 && zhKey === "md:" + key.slice(5)); })) {
        flags.push(flag(
          "date-mismatch",
          "Date " + key + " appears in English item " + pair.number + " but not in the aligned Chinese item.",
          sourceLines,
          { itemNumber: pair.number, key: key }
        ));
      }
    });
    zhDates.forEach(function (key) {
      const matched = enDates.indexOf(key) !== -1 || pair.en.dates.some(function (date) {
        return date.iso && key === "md:" + date.iso.slice(5);
      }) || pair.en.dates.some(function (date) {
        return key.length === 10 && date.monthDay === key.slice(5);
      });
      if (!matched) {
        flags.push(flag(
          "date-mismatch",
          "Date " + key + " appears in Chinese item " + pair.number + " but not in the aligned English item.",
          sourceLines,
          { itemNumber: pair.number, key: key }
        ));
      }
    });

    const enEx = pair.en.exclusions.length > 0;
    const zhEx = pair.zh.exclusions.length > 0;
    if (enEx !== zhEx) {
      flags.push(flag(
        "one-sided-exclusion",
        "Exclusion wording appears in only one language for item " + pair.number + ".",
        sourceLines,
        { itemNumber: pair.number }
      ));
    }

    return flags;
  }

  function analyzeEnglish(text) {
    const document = analyzeDocument(text);
    return {
      mode: "en",
      english: document,
      flags: document.flags,
      items: document.items,
    };
  }

  function analyzeBilingual(enText, zhText) {
    const english = analyzeDocument(enText);
    const chinese = analyzeDocument(zhText);
    const alignment = alignItems(english.items, chinese.items, english.sawExplicit, chinese.sawExplicit);
    const flags = english.flags.concat(chinese.flags);

    if (english.items.length !== chinese.items.length) {
      flags.push(flag(
        "item-count-mismatch",
        "Item count mismatch: English has " + english.items.length + " items, Chinese has " + chinese.items.length + ".",
        splitLines(enText).concat(splitLines(zhText)).filter(function (line) { return String(line).trim(); }),
        { englishCount: english.items.length, chineseCount: chinese.items.length }
      ));
    }

    if (alignment.unverified) {
      flags.push(flag(
        "alignment-unverified",
        "Alignment unverified — review manually",
        ["English and Chinese items were aligned by order because explicit numbers were missing."],
        {}
      ));
    }

    alignment.pairs.forEach(function (pair) {
      comparePair(pair).forEach(function (itemFlag) {
        if (itemFlag.type === "alignment-unverified" && alignment.unverified) return;
        flags.push(itemFlag);
      });
    });

    return {
      mode: "bilingual",
      english: english,
      chinese: chinese,
      alignment: alignment,
      flags: flags,
      items: english.items,
    };
  }

  function rightRotate(value, amount) {
    return (value >>> amount) | (value << (32 - amount));
  }

  function sha256(text) {
    const bytes = unescape(encodeURIComponent(String(text || "")));
    const words = [];
    for (let i = 0; i < bytes.length; i += 1) {
      words[i >> 2] |= bytes.charCodeAt(i) << (24 - (i % 4) * 8);
    }
    const bitLength = bytes.length * 8;
    words[bitLength >> 5] |= 0x80 << (24 - (bitLength % 32));
    words[(((bitLength + 64) >> 9) << 4) + 15] = bitLength;

    const k = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
    ];

    let h0 = 0x6a09e667, h1 = 0xbb67ae85, h2 = 0x3c6ef372, h3 = 0xa54ff53a;
    let h4 = 0x510e527f, h5 = 0x9b05688c, h6 = 0x1f83d9ab, h7 = 0x5be0cd19;

    for (let i = 0; i < words.length; i += 16) {
      const w = new Array(64);
      for (let t = 0; t < 16; t += 1) w[t] = words[i + t] | 0;
      for (let t = 16; t < 64; t += 1) {
        const s0 = rightRotate(w[t - 15], 7) ^ rightRotate(w[t - 15], 18) ^ (w[t - 15] >>> 3);
        const s1 = rightRotate(w[t - 2], 17) ^ rightRotate(w[t - 2], 19) ^ (w[t - 2] >>> 10);
        w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
      }

      let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
      for (let t = 0; t < 64; t += 1) {
        const S1 = rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25);
        const ch = (e & f) ^ (~e & g);
        const temp1 = (h + S1 + ch + k[t] + w[t]) | 0;
        const S0 = rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + temp1) | 0;
        d = c; c = b; b = a; a = (temp1 + temp2) | 0;
      }
      h0 = (h0 + a) | 0; h1 = (h1 + b) | 0; h2 = (h2 + c) | 0; h3 = (h3 + d) | 0;
      h4 = (h4 + e) | 0; h5 = (h5 + f) | 0; h6 = (h6 + g) | 0; h7 = (h7 + h) | 0;
    }

    return [h0, h1, h2, h3, h4, h5, h6, h7].map(function (value) {
      return (value >>> 0).toString(16).padStart(8, "0");
    }).join("");
  }

  function canonicalBaselineText(mode, enText, zhText) {
    const english = normalizeNewlines(enText).trim();
    if (mode === "bilingual") {
      return english + "\n---\n" + normalizeNewlines(zhText).trim();
    }
    return english;
  }

  function fingerprint(mode, enText, zhText) {
    return sha256(canonicalBaselineText(mode, enText, zhText));
  }

  function lockBaseline(options) {
    const mode = options.mode === "bilingual" ? "bilingual" : "en";
    const enText = normalizeNewlines(options.enText || "");
    const zhText = normalizeNewlines(options.zhText || "");
    const lockedAt = options.lockedAt || new Date().toISOString();
    const analysis = mode === "bilingual" ? analyzeBilingual(enText, zhText) : analyzeEnglish(enText);
    return {
      mode: mode,
      enText: enText,
      zhText: mode === "bilingual" ? zhText : "",
      fingerprint: fingerprint(mode, enText, zhText),
      lockedAt: lockedAt,
      analysis: analysis,
    };
  }

  function detectBaselineDrift(baseline, current) {
    if (!baseline) {
      return { locked: false, drifted: false, message: "" };
    }
    const mode = current.mode === "bilingual" ? "bilingual" : "en";
    const currentFingerprint = fingerprint(mode, current.enText || "", current.zhText || "");
    const drifted = currentFingerprint !== baseline.fingerprint || mode !== baseline.mode;
    return {
      locked: true,
      drifted: drifted,
      currentFingerprint: currentFingerprint,
      baselineFingerprint: baseline.fingerprint,
      message: drifted ? "Modified after baseline lock" : "Baseline locked",
    };
  }

  function tokenizeKeywords(text) {
    const platforms = extractPlatforms(text).map(function (item) { return item.name.toLowerCase(); });
    const words = String(text || "")
      .toLowerCase()
      .replace(/[^a-z0-9\u4e00-\u9fff]+/g, " ")
      .split(/\s+/)
      .filter(function (word) {
        return word && word.length >= 4 && !STOPWORDS.has(word) && !/^\d+$/.test(word);
      });
    return unique(platforms.concat(words));
  }

  function splitChangeLines(text) {
    return splitLines(text)
      .map(function (line) { return line.trim(); })
      .filter(Boolean)
      .reduce(function (acc, line) {
        const parts = line.split(/(?<=[.!?。！？])\s+/).map(function (part) { return part.trim(); }).filter(Boolean);
        return acc.concat(parts.length ? parts : [line]);
      }, []);
  }

  function referencedItemNumbers(line) {
    const numbers = [];
    collectMatches(line, /\b(?:item|requirement|req|#)\s*(\d+)\b/gi).forEach(function (match) {
      numbers.push(Number(match[1]));
    });
    collectMatches(line, /第\s*(\d+)\s*项/g).forEach(function (match) {
      numbers.push(Number(match[1]));
    });
    collectMatches(line, /^\s*(\d+)\s*[\.\)、．:]/g).forEach(function (match) {
      numbers.push(Number(match[1]));
    });
    return unique(numbers);
  }

  function extractFeatureMentions(text) {
    const source = String(text || "");
    const found = [];
    FEATURE_PATTERNS.slice()
      .sort(function (a, b) { return b.length - a.length; })
      .forEach(function (feature) {
        const re = new RegExp("\\b" + escapeRegExp(feature) + "\\b", "gi");
        collectMatches(source, re).forEach(function (match) {
          const already = found.some(function (item) {
            return match.index >= item.start && match.index < item.end;
          });
          if (!already) {
            found.push({
              name: feature,
              raw: match[0],
              start: match.index,
              end: match.index + match[0].length,
            });
          }
        });
      });
    return found;
  }

  function hasAdditionIntent(line) {
    return /\b(?:add|adding|include|including|introduce|support)\b/i.test(line) ||
      /(?:增加|新增|添加|加上)/.test(line);
  }

  function canonicalFeature(name) {
    const key = String(name || "").toLowerCase();
    return FEATURE_CANONICAL[key] || key;
  }

  function featureCoveredBy(requested, available) {
    const canonical = canonicalFeature(requested);
    if (available.has(canonical)) return true;
    const specific = FEATURE_SPECIFIC_COVERS_GENERIC[canonical] || [];
    return specific.some(function (name) { return available.has(name); });
  }

  function splitFeatureSentences(text) {
    return String(text || "")
      .split(/(?<=[.!?。！？;；])\s+/)
      .map(function (part) { return part.trim(); })
      .filter(Boolean);
  }

  function collectBaselineFeatureState(baseline) {
    const included = new Set();
    const excluded = new Set();
    const items = baseline.analysis.mode === "bilingual"
      ? baseline.analysis.english.items.concat(baseline.analysis.chinese.items)
      : baseline.analysis.items;
    items.forEach(function (item) {
      splitFeatureSentences(item.text).forEach(function (sentence) {
        const mentions = extractFeatureMentions(sentence);
        if (!mentions.length) return;
        const target = extractScopeTerms(sentence).exclusions.length ? excluded : included;
        mentions.forEach(function (mention) {
          target.add(canonicalFeature(mention.name));
        });
      });
    });
    return { included: included, excluded: excluded };
  }

  function classifyChangeRequests(changeText, baseline) {
    if (!baseline) {
      throw new Error("Lock a baseline before checking change requests.");
    }
    const analysis = baseline.analysis;
    const baselineText = baseline.mode === "bilingual"
      ? baseline.enText + "\n" + baseline.zhText
      : baseline.enText;
    const baselineItems = analysis.mode === "bilingual"
      ? analysis.english.items.concat(analysis.chinese.items)
      : analysis.items;
    const baselineNumbers = new Set(baselineItems.map(function (item) { return item.number; }));
    const baselinePlatforms = new Set(extractPlatforms(baselineText).map(function (item) { return item.name.toLowerCase(); }));
    const baselineQuantities = new Set(
      extractNumbersAndUnits(baselineText)
        .filter(function (entry) { return entry.kind !== "bare"; })
        .map(quantityKey)
    );
    const baselineKeywords = tokenizeKeywords(baselineText);
    const baselineFeatures = collectBaselineFeatureState(baseline);

    const results = splitChangeLines(changeText).map(function (line) {
      const evidence = [];
      const itemRefs = referencedItemNumbers(line).filter(function (number) { return baselineNumbers.has(number); });
      const platforms = extractPlatforms(line);
      const quantities = extractNumbersAndUnits(line).filter(function (entry) { return entry.kind !== "bare"; });
      const newPlatforms = platforms.filter(function (item) { return !baselinePlatforms.has(item.name.toLowerCase()); });
      const newQuantities = quantities.filter(function (entry) { return !baselineQuantities.has(quantityKey(entry)); });
      const requestedFeatures = hasAdditionIntent(line) ? extractFeatureMentions(line) : [];
      const newFeatures = requestedFeatures.filter(function (item) {
        return !featureCoveredBy(item.name, baselineFeatures.included);
      });
      const excludedFeatures = newFeatures.filter(function (item) {
        return featureCoveredBy(item.name, baselineFeatures.excluded);
      });
      const absentFeatures = newFeatures.filter(function (item) {
        return !featureCoveredBy(item.name, baselineFeatures.excluded);
      });
      const keywords = tokenizeKeywords(line).filter(function (word) { return baselineKeywords.indexOf(word) !== -1; });

      if (itemRefs.length) {
        evidence.push("References baseline item " + itemRefs.join(", "));
      }
      if (keywords.length) {
        evidence.push("Overlaps baseline keywords: " + keywords.join(", "));
      }
      if (newPlatforms.length) {
        evidence.push("Introduces platform/integration absent from baseline: " + unique(newPlatforms.map(function (item) { return item.name; })).join(", "));
      }
      if (newQuantities.length) {
        evidence.push("Introduces numeric quantity absent from baseline: " + newQuantities.map(function (entry) { return entry.raw; }).join(", "));
      }
      if (absentFeatures.length) {
        evidence.push("Introduces feature absent from baseline: " + unique(absentFeatures.map(function (item) { return item.raw; })).join(", "));
      }
      if (excludedFeatures.length) {
        evidence.push("Baseline mentions this feature only as an exclusion: " + unique(excludedFeatures.map(function (item) { return item.raw; })).join(", "));
      }

      let classification = "Needs human review";
      let rule = "No item-number reference, keyword overlap, or new platform/feature/quantity was detected.";
      if (newPlatforms.length || newQuantities.length || newFeatures.length) {
        classification = "Likely scope change";
        rule = newPlatforms.length
          ? "New platform or integration absent from the locked baseline."
          : excludedFeatures.length && !absentFeatures.length
            ? "Requested feature is excluded from the locked baseline."
            : newFeatures.length
              ? "New feature absent from the locked baseline."
              : "New numeric quantity absent from the locked baseline.";
      } else if (itemRefs.length || keywords.length) {
        classification = "Possibly in scope";
        rule = itemRefs.length
          ? "References an existing baseline item number."
          : "Overlaps keywords from the locked baseline.";
      }

      if (!evidence.length) {
        evidence.push("No matching baseline item number, keyword, platform, or quantity.");
      }

      return {
        line: line,
        classification: classification,
        rule: rule,
        evidence: evidence,
      };
    });

    return {
      results: results,
      disclaimer: "This tool does not decide pricing or legal obligations.",
    };
  }

  function formatList(values) {
    return values.length ? values.join("; ") : "—";
  }

  function itemSummary(item) {
    if (!item) return { numbers: "—", dates: "—", platforms: "—", flags: "—" };
    const numbers = item.numbers.filter(function (entry) { return entry.kind !== "bare"; }).map(function (entry) {
      return entry.raw;
    });
    return {
      numbers: formatList(numbers),
      dates: formatList(item.dates.map(function (entry) { return entry.raw; })),
      platforms: formatList(unique(item.platforms.map(function (entry) { return entry.name; }))),
      flags: formatList(unique(
        item.vague.map(function (entry) { return "vague:" + entry.raw; })
          .concat(item.exclusions.map(function (entry) { return "exclusion:" + entry.raw; }))
          .concat(item.missingMeasurable ? ["missing measurable criteria"] : [])
      )),
    };
  }

  function buildAcceptanceMatrix(analysis, options) {
    const opts = options || {};
    const bilingual = analysis.mode === "bilingual";
    const sample = Boolean(opts.sample);
    const evidenceLevel = sample ? "Sample" : "Rule-extracted";
    const rows = [];

    if (bilingual) {
      analysis.alignment.pairs.forEach(function (pair) {
        const enSummary = itemSummary(pair.en);
        const zhSummary = itemSummary(pair.zh);
        rows.push({
          item: pair.number,
          requirementEn: pair.en ? pair.en.text : "",
          requirementZh: pair.zh ? pair.zh.text : "",
          status: "Unverified",
          evidenceLevel: evidenceLevel,
          numbersEn: enSummary.numbers,
          numbersZh: zhSummary.numbers,
          datesEn: enSummary.dates,
          datesZh: zhSummary.dates,
          platforms: formatList(unique(
            (pair.en ? pair.en.platforms : []).concat(pair.zh ? pair.zh.platforms : []).map(function (entry) { return entry.name; })
          )),
          flags: formatList(unique(
            analysis.flags
              .filter(function (itemFlag) { return itemFlag.itemNumber === pair.number; })
              .map(function (itemFlag) { return itemFlag.message; })
          )),
          alignment: pair.unverified ? "Alignment unverified — review manually" : pair.alignment,
        });
      });
    } else {
      analysis.items.forEach(function (item) {
        const summary = itemSummary(item);
        rows.push({
          item: item.number,
          requirementEn: item.text,
          requirementZh: "",
          status: "Unverified",
          evidenceLevel: evidenceLevel,
          numbersEn: summary.numbers,
          numbersZh: "",
          datesEn: summary.dates,
          datesZh: "",
          platforms: summary.platforms,
          flags: summary.flags,
          alignment: "",
        });
      });
    }

    return {
      mode: analysis.mode,
      bilingual: bilingual,
      statusDefault: "Unverified",
      evidenceLevels: EVIDENCE_LEVELS.slice(),
      evidenceLevel: evidenceLevel,
      rows: rows,
      honesty: "Deterministic rule-based extraction only. Not legal advice and not a translation-quality grade. Default status is Unverified.",
    };
  }

  function csvEscape(value) {
    let text = String(value == null ? "" : value);
    const formulaLike = /^[=+\-@]/.test(text);
    if (formulaLike) text = "'" + text;
    if (formulaLike || /[",\n]/.test(text)) return '"' + text.replace(/"/g, '""') + '"';
    return text;
  }

  function mdEscape(value) {
    return String(value == null ? "" : value).replace(/\|/g, "\\|").replace(/\n/g, " ");
  }

  function exportMarkdown(matrix) {
    const lines = [
      "# Scope Lock acceptance matrix",
      "",
      matrix.honesty,
      "",
      "Evidence levels: " + matrix.evidenceLevels.join(" · "),
      "Default status: " + matrix.statusDefault,
      "Default evidence level: " + matrix.evidenceLevel,
      "",
    ];
    if (matrix.bilingual) {
      lines.push("| Item | Requirement (EN) | 需求 (ZH) | Status | Evidence level | Numbers EN | Numbers ZH | Dates EN | Dates ZH | Platforms | Flags | Alignment |");
      lines.push("|---|---|---|---|---|---|---|---|---|---|---|---|");
      matrix.rows.forEach(function (row) {
        lines.push("| " + [
          row.item, row.requirementEn, row.requirementZh, row.status, row.evidenceLevel,
          row.numbersEn, row.numbersZh, row.datesEn, row.datesZh, row.platforms, row.flags, row.alignment,
        ].map(mdEscape).join(" | ") + " |");
      });
    } else {
      lines.push("| Item | Requirement | Status | Evidence level | Numbers | Dates | Platforms | Flags |");
      lines.push("|---|---|---|---|---|---|---|---|");
      matrix.rows.forEach(function (row) {
        lines.push("| " + [
          row.item, row.requirementEn, row.status, row.evidenceLevel,
          row.numbersEn, row.datesEn, row.platforms, row.flags,
        ].map(mdEscape).join(" | ") + " |");
      });
    }
    lines.push("");
    return lines.join("\n");
  }

  function exportCsv(matrix) {
    const rows = [];
    if (matrix.bilingual) {
      rows.push([
        "Item", "Requirement EN", "Requirement ZH", "Status", "Evidence level",
        "Numbers EN", "Numbers ZH", "Dates EN", "Dates ZH", "Platforms", "Flags", "Alignment",
      ]);
      matrix.rows.forEach(function (row) {
        rows.push([
          row.item, row.requirementEn, row.requirementZh, row.status, row.evidenceLevel,
          row.numbersEn, row.numbersZh, row.datesEn, row.datesZh, row.platforms, row.flags, row.alignment,
        ]);
      });
    } else {
      rows.push(["Item", "Requirement", "Status", "Evidence level", "Numbers", "Dates", "Platforms", "Flags"]);
      matrix.rows.forEach(function (row) {
        rows.push([
          row.item, row.requirementEn, row.status, row.evidenceLevel,
          row.numbersEn, row.datesEn, row.platforms, row.flags,
        ]);
      });
    }
    return rows.map(function (row) { return row.map(csvEscape).join(","); }).join("\n") + "\n";
  }

  return {
    SAMPLE_LABEL: SAMPLE_LABEL,
    SAMPLE_EN: SAMPLE_EN,
    SAMPLE_ZH: SAMPLE_ZH,
    EVIDENCE_LEVELS: EVIDENCE_LEVELS,
    PLATFORMS: PLATFORMS,
    parseChineseNumeral: parseChineseNumeral,
    extractDates: extractDates,
    extractNumbersAndUnits: extractNumbersAndUnits,
    extractPlatforms: extractPlatforms,
    extractScopeTerms: extractScopeTerms,
    extractVagueTerms: extractVagueTerms,
    splitItems: splitItems,
    analyzeEnglish: analyzeEnglish,
    analyzeBilingual: analyzeBilingual,
    sha256: sha256,
    fingerprint: fingerprint,
    lockBaseline: lockBaseline,
    detectBaselineDrift: detectBaselineDrift,
    classifyChangeRequests: classifyChangeRequests,
    buildAcceptanceMatrix: buildAcceptanceMatrix,
    exportMarkdown: exportMarkdown,
    exportCsv: exportCsv,
    sourceLineAt: sourceLineAt,
  };
});
