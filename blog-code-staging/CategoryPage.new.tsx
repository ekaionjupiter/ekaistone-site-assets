// CategoryPage for ekaistone.blog, 2026-12-10 (Zeus): Morning theme rebuild. This file is a compact build (comments and types stripped by esbuild) of the readable
// source in Seven_Star_Build/blog/framer_2026-12-10/CategoryPage.tsx (edit that, then rebuild). Restore copy of the version before
// this change: Seven_Star_Build/blog/restore_2026-12-10/CategoryPage.tsx.
import {
  createElement as h,
  useEffect,
  useMemo,
  useRef,
  useState,
  startTransition
} from "react";
import { addPropertyControls, ControlType, useIsStaticRenderer } from "framer";
import { useReducedMotion } from "framer-motion";
import { ARTICLES } from "https://framer.com/m/ArticlesData-osuHlL.js";
const MORNING = true;
const SITE_URL = "https://ekaistone.blog";
const MAIN_URL = "https://ekaistone.com";
const AUTHOR = "Ekai Stone";
const TAGLINE = "Where online business owners learn how to scale with structure, discipline and long-term stability, using AI agents, design systems and IP they own.";
const SIGN_OFF = "Keep building. Ekai";
const WPM = 230;
const COLORS = {
  night: "#F5F0E6",
  night2: "#FFFFFF",
  surface: "#FFFFFF",
  ink: "#0D1626",
  soft: "#3E4A5C",
  muted: "#55606F",
  lime: "#1553D6",
  blue: "#6A4FD8",
  sky: "#1553D6",
  orange: "#C2551A"
};
const FONT_IMPORT = "@import url(https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Geist:wght@300;400;500;600&family=Geist+Mono:wght@400;500&display=swap);";
const RETIREMENT_FLAGSHIP = "so-whats-your-retirement-plan";
const RETIREMENT_DISCLAIMER = "Educational content, not financial, tax, legal or investment advice. Talk to a licensed professional about your situation.";
const CATEGORIES = [
  {
    id: "revenue-architecture",
    name: "Revenue Architecture",
    short: "Revenue",
    path: "/revenue-architecture",
    accent: "#C2551A",
    accentName: "orange",
    motif: "orbit",
    intro: "How offers, funnels, ads and follow up fit together into one system that compounds instead of leaking.",
    cta: {
      kicker: "The next step",
      title: "Want the whole system built for you?",
      body: "The AI-First Migration builds your offer, funnel, ads and agents as one connected system. Built in a day, tested for three, live inside 7 days.",
      primary: {
        label: "Explore the AI-First Migration",
        href: MAIN_URL + "/seven-star"
      },
      secondary: {
        label: "Or have it run for you every month",
        href: MAIN_URL + "/coaches"
      }
    }
  },
  {
    id: "telehealth",
    name: "Telehealth",
    short: "Telehealth",
    path: "/telehealth",
    accent: "#0B7FB0",
    accentName: "sky",
    motif: "pleiades",
    intro: "Growth, tracking and compliance for telehealth brands that want to scale without getting burned.",
    cta: {
      kicker: "For telehealth operators",
      title: "Scaling a telehealth brand?",
      body: "See how I build telehealth growth systems: pages, tracking, Meta ads and intake, designed with compliance in mind from day one.",
      primary: {
        label: "See the telehealth system",
        href: MAIN_URL + "/telehealth"
      }
    }
  },
  {
    id: "meta-ads",
    name: "Meta Ads and Tracking",
    short: "Meta Ads",
    path: "/meta-ads",
    accent: "#1553D6",
    accentName: "blue",
    motif: "jupiter",
    intro: "Campaigns, creative, tracking and signal, written down from more than a decade of running Meta ads.",
    cta: {
      kicker: "Start here",
      title: "Get your first ads ready.",
      body: "Jupiter Launchpad gives you your buyer, your message and your first ads. 7 tools, one intake. It costs $97.",
      primary: {
        label: "Get Jupiter Launchpad, $97",
        href: MAIN_URL + "/launchpad"
      },
      secondary: {
        label: "Or have the full system built",
        href: MAIN_URL + "/seven-star"
      }
    }
  },
  {
    id: "ai",
    name: "AI and Agents",
    short: "AI",
    path: "/ai",
    accent: "#6A4FD8",
    accentName: "lime",
    motif: "glass-ring",
    intro: "AI agents, design systems and the org chart of a company that runs lean on purpose.",
    cta: {
      kicker: "Put an agent to work",
      title: "Let an agent answer your inbox.",
      body: "The Instagram Sales Agent answers every comment and DM in seconds, then qualifies the lead and books the call, so nothing waits on you.",
      primary: {
        label: "Meet the Instagram Sales Agent",
        href: MAIN_URL + "/ig-sales-agent"
      },
      secondary: {
        label: "Or start with the HOPS Team, $37",
        href: MAIN_URL + "/hops"
      }
    }
  },
  {
    id: "faith-and-sobriety",
    name: "Faith and Sobriety",
    short: "Faith",
    column: "The HONEY column",
    path: "/faith-and-sobriety",
    accent: "#8A6A00",
    accentName: "honey",
    motif: "aurora",
    intro: "The HONEY column. Recovery, faith and the person behind the business, told honestly.",
    cta: {
      kicker: "The HONEY column",
      title: "If this one hit home, write to me.",
      body: "No pitch and no funnel. If you are in the middle of it right now, or you came out the other side, send me a note.",
      primary: { label: "Write to Ekai", href: MAIN_URL + "/contact" },
      soft: true
    }
  },
  {
    id: "money-investing-retirement",
    name: "Money + Investing + Retirement",
    short: "Money",
    column: "The long game",
    path: "/money-investing-retirement",
    accent: "#0E7C93",
    accentName: "jade",
    motif: "nebula",
    motifs: ["nebula", "orbit", "aurora", "jupiter"],
    coverAccents: ["lime", "blue"],
    intro: "Planning for the long game, not just fast money. Money habits, investing literacy and retirement, the things that keep an owner free.",
    cta: {
      kicker: "The long game",
      title: "So what's your retirement plan?",
      body: "No pitch here. Start with the section that grew out of one question from my grandmother, or read the story behind it.",
      primary: {
        label: "Explore Money + Investing + Retirement",
        href: "/money-investing-retirement"
      },
      secondary: {
        label: "Read the story",
        href: "/" + RETIREMENT_FLAGSHIP
      },
      soft: true
    },
    story: {
      kicker: "Why this section exists",
      title: "So what's your retirement plan?",
      paragraphs: [
        "I started in business at 19. By 21 I was making $10k a month. Nobody handed me a money manual. I taught myself financial literacy the hard way, through my own failures in my early 20s.",
        "A few rules stuck. I never once took out a loan for my business. I never put a business expense on a credit card. I have always been liquid.",
        "Retirement was another story. I did not think about it for years. I dabbled in putting money away between 2015 and 2017, and that little bit carried me through a move and a relocation. That was the whole plan.",
        "Then I got on a call with my grandmother Chris. Gramma. It was a big year, around half a million, and I told her all about it."
      ],
      quote: {
        lines: [
          "That all sounds great Ekai, I'm proud of you.",
          "So what's your retirement plan?"
        ],
        cite: "Gramma"
      },
      after: [
        "I was floored. She had a point. So I called my friend Lauren, who works at Northwestern Mutual. Most of my family works with her now.",
        "That question is why this section exists. Fast money is fun. The long game is what keeps you free."
      ],
      link: {
        label: "Read the full story",
        href: "/" + RETIREMENT_FLAGSHIP
      }
    },
    disclaimer: {
      line: RETIREMENT_DISCLAIMER,
      test: /not financial,?\s+tax,?\s+legal,?\s+or\s+investment\s+advice/i
    }
  }
];
const CATEGORY_ALIASES = {
  "investing-and-retirement": "money-investing-retirement"
};
function canonicalCategory(id) {
  let k = String(id || "").trim().toLowerCase().replace(/^\/+|\/+$/g, "");
  if (CATEGORY_ALIASES[k]) k = CATEGORY_ALIASES[k];
  const c = CATEGORIES.find(
    (x) => x.id === k || x.name.toLowerCase() === k || x.path === "/" + k
  );
  return c ? c.id : "";
}
function getCategory(id) {
  const k = canonicalCategory(id);
  return CATEGORIES.find((c) => c.id === k) || CATEGORIES[0];
}
function isCategory(id) {
  return CATEGORIES.some((c) => c.id === id);
}
function currentSectionPath(path) {
  const m = /^\/([a-z0-9-]+)$/.exec(String(path || ""));
  if (m && CATEGORY_ALIASES[m[1]])
    return getCategory(CATEGORY_ALIASES[m[1]]).path;
  return path;
}
const MOTIFS = [
  "jupiter",
  "pleiades",
  "nebula",
  "orbit",
  "glass-ring",
  "aurora"
];
const ACCENTS = ["orange", "lime", "blue"];
function hashStr(s) {
  let h2 = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h2 ^= s.charCodeAt(i);
    h2 = Math.imul(h2, 16777619) >>> 0;
  }
  return h2 >>> 0;
}
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = a + 1831565813 >>> 0;
    let t = a;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function slugify(s) {
  return String(s || "").toLowerCase().replace(/[’']/g, "").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "section";
}
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec"
];
const MONTHS_LONG = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
function isoDay(d) {
  if (!d) return "";
  if (typeof d === "string") {
    const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(d.trim());
    if (m) return m[1] + "-" + m[2] + "-" + m[3];
  }
  const t = new Date(d);
  if (isNaN(t.getTime())) return "";
  return t.toISOString().slice(0, 10);
}
const BLOG_LIVE_DAY = "2026-10-10";
const LEGACY_SLUGS = /* @__PURE__ */ new Set([
  "part-1-why-the-easy-money-is-gone",
  "part-2-stop-chasing-someone-elses-number",
  "how-scaling-exposed-a-national-telhealth-business-in-18days",
  "telehealth-part-2-details-of-the-system-and-the-crash",
  "telehealth-part-3-the-exit-and-the-data",
  "part-1-the-physics-of-profit",
  "part-2-the-physics-of-profit",
  "telehealth-cant-scale-without-ai",
  "glp1-consult-calls-for-11-and-50-show-rate",
  "talented-impactful-alcoholic",
  "talented-impactful-alcoholic-2",
  "the-ghost-in-the-machine-why-sincere-prospects-try-to-build-it-themselves",
  "the-meta-ads-phishing-problem-nobody-is-fixing",
  "telehealth-pixel-compliance-hims-hers-ftc-case"
]);
function shownDay(slug, d) {
  const day = isoDay(d);
  if (!day || LEGACY_SLUGS.has(String(slug || ""))) return day;
  return day < BLOG_LIVE_DAY ? BLOG_LIVE_DAY : day;
}
function formatDate(d, long) {
  const s = isoDay(d);
  if (!s) return "";
  const [y, m, day] = s.split("-").map((x) => parseInt(x, 10));
  return (long ? MONTHS_LONG : MONTHS)[m - 1] + " " + day + ", " + y;
}
function todayIso() {
  return (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
}
function parseJSON(s, fallback) {
  if (s == null || s === "") return fallback;
  if (typeof s !== "string") return s;
  try {
    return JSON.parse(s);
  } catch (e) {
    return fallback;
  }
}
function safeHref(href) {
  const h2 = String(href || "").trim();
  if (!h2) return "#";
  if (/^(javascript|data|vbscript):/i.test(h2)) return "#";
  return h2;
}
function isExternal(href) {
  return /^https?:\/\//i.test(href) && !/^https?:\/\/(www\.)?ekaistone\.(com|blog)(\/|$)/i.test(href);
}
function isMainSite(href) {
  return /^https?:\/\/(www\.)?ekaistone\.com(\/|$)/i.test(href);
}
function blogHref(href, pattern) {
  const h2 = safeHref(href);
  const m = /^(?:https?:\/\/(?:www\.)?ekaistone\.blog)?(\/[^?#]*)([?#].*)?$/i.exec(
    h2
  );
  if (!m || h2.startsWith("//")) return h2;
  const path = currentSectionPath(m[1].replace(/\/+$/, "") || "/");
  const tail = m[2] || "";
  if (path === "/" || path === "/features" || path === "/search" || CATEGORIES.some((c) => c.path === path))
    return path + tail;
  const segs = path.split("/").filter(Boolean);
  if (segs.length !== 1 || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(segs[0]))
    return h2;
  return articlePath(segs[0], "", pattern) + tail;
}
const DIRECTIVES = [
  "tldr",
  "callout",
  "stat",
  "steps",
  "compare",
  "quote",
  "cta-inline",
  "chart",
  "diagram",
  "video"
];
const ROW_BLOCKS = ["compare", "chart", "diagram"];
function parseAttrs(s) {
  const out = {};
  const src = String(s || "").replace(/^\{|\}$/g, "");
  const re = /([\w-]+)\s*=\s*(?:"([^"]*)"|“([^”]*)”|'([^']*)'|([^\s}]+))/g;
  let m;
  while (m = re.exec(src)) out[m[1]] = m[2] ?? m[3] ?? m[4] ?? m[5] ?? "";
  return out;
}
function findClose(s, i, tok) {
  let j = s.indexOf(tok, i);
  while (j > 0 && s[j - 1] === "\\") j = s.indexOf(tok, j + 1);
  return j;
}
function parseInline(src) {
  const s = String(src || "");
  const out = [];
  let buf = "";
  const flush = () => {
    if (buf) out.push({ t: "text", v: buf });
    buf = "";
  };
  let i = 0;
  while (i < s.length) {
    const ch = s[i];
    const rest = s.slice(i);
    if (ch === "\\" && i + 1 < s.length && /[\\`*_{}\[\]()#+\-.!=|>~^]/.test(s[i + 1])) {
      buf += s[i + 1];
      i += 2;
      continue;
    }
    if (ch === "`") {
      const j = s.indexOf("`", i + 1);
      if (j > i) {
        flush();
        out.push({ t: "code", v: s.slice(i + 1, j) });
        i = j + 1;
        continue;
      }
    }
    if (ch === "[") {
      const fn = /^\[\^([\w-]+)\]/.exec(rest);
      if (fn) {
        flush();
        out.push({ t: "fn", id: fn[1] });
        i += fn[0].length;
        continue;
      }
      let depth = 0;
      let k = i;
      for (; k < s.length; k++) {
        if (s[k] === "\\") {
          k++;
          continue;
        }
        if (s[k] === "[") depth++;
        else if (s[k] === "]") {
          depth--;
          if (depth === 0) break;
        }
      }
      if (k < s.length && s[k + 1] === "(") {
        const m = /^\(\s*<?([^\s)>]+)>?(?:\s+"[^"]*")?\s*\)/.exec(
          s.slice(k + 1)
        );
        if (m) {
          flush();
          out.push({
            t: "a",
            href: safeHref(m[1]),
            c: parseInline(s.slice(i + 1, k))
          });
          i = k + 1 + m[0].length;
          continue;
        }
      }
    }
    if (ch === "!" && s[i + 1] === "[") {
      const m = /^!\[([^\]]*)\]\(([^)\s]+)[^)]*\)/.exec(rest);
      if (m) {
        buf += m[1];
        i += m[0].length;
        continue;
      }
    }
    if (rest.startsWith("**") || rest.startsWith("__")) {
      const tok = rest.slice(0, 2);
      const j = findClose(s, i + 2, tok);
      if (j > i + 2) {
        flush();
        out.push({ t: "b", c: parseInline(s.slice(i + 2, j)) });
        i = j + 2;
        continue;
      }
    }
    if (rest.startsWith("==")) {
      const j = findClose(s, i + 2, "==");
      if (j > i + 2) {
        flush();
        out.push({ t: "mark", c: parseInline(s.slice(i + 2, j)) });
        i = j + 2;
        continue;
      }
    }
    if (ch === "*" || ch === "_" && (i === 0 || /[\s(\["'“]/.test(s[i - 1]))) {
      let j = i + 1;
      while (true) {
        j = findClose(s, j, ch);
        if (j < 0) break;
        if (ch === "*" && s[j + 1] === "*") {
          j += 2;
          continue;
        }
        if (ch === "_" && j + 1 < s.length && /\w/.test(s[j + 1])) {
          j += 1;
          continue;
        }
        break;
      }
      if (j > i + 1 && !/\s/.test(s[i + 1])) {
        flush();
        out.push({ t: "i", c: parseInline(s.slice(i + 1, j)) });
        i = j + 1;
        continue;
      }
    }
    if (rest.startsWith("<br>") || rest.startsWith("<br/>") || rest.startsWith("<br />")) {
      flush();
      out.push({ t: "br" });
      i += rest.indexOf(">") + 1;
      continue;
    }
    buf += ch;
    i++;
  }
  flush();
  return out;
}
const RE_DIR_OPEN = /^\s*:{3,}\s*([a-zA-Z][\w-]*)\s*(\{[^}]*\})?\s*(.*)$/;
const RE_DIR_CLOSE = /^\s*:{3,}\s*$/;
const RE_HEAD = /^(#{1,6})\s+(.*?)\s*#*\s*$/;
const RE_HR = /^\s*(?:-\s*){3,}$|^\s*(?:\*\s*){3,}$|^\s*(?:_\s*){3,}$/;
const RE_UL = /^(\s*)[-*+]\s+(.*)$/;
const RE_OL = /^(\s*)(\d+)[.)]\s+(.*)$/;
const RE_IMG = /^\s*!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)\s*$/;
const RE_TSEP = /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/;
function splitRow(line) {
  let l = line.trim();
  if (l.startsWith("|")) l = l.slice(1);
  if (l.endsWith("|") && !l.endsWith("\\|")) l = l.slice(0, -1);
  const cells = [];
  let cur = "";
  for (let i = 0; i < l.length; i++) {
    if (l[i] === "\\" && l[i + 1] === "|") {
      cur += "|";
      i++;
    } else if (l[i] === "|") {
      cells.push(cur.trim());
      cur = "";
    } else cur += l[i];
  }
  cells.push(cur.trim());
  return cells;
}
function isBlockStart(line, next) {
  return RE_DIR_OPEN.test(line) || RE_HEAD.test(line) || RE_HR.test(line) || RE_UL.test(line) || RE_OL.test(line) || /^\s*>/.test(line) || /^\s*```/.test(line) || RE_IMG.test(line) || line.includes("|") && next !== void 0 && RE_TSEP.test(next);
}
function stripFrontmatter(md) {
  const s = String(md || "").replace(/^\uFEFF/, "");
  if (!/^---\s*\r?\n/.test(s)) return s;
  const end = s.indexOf("\n---", 4);
  if (end < 0) return s;
  const after = s.indexOf("\n", end + 4);
  return after < 0 ? "" : s.slice(after + 1);
}
function parseBlocks(md, ids) {
  const used = ids || {};
  const lines = String(md || "").replace(/\r\n?/g, "\n").replace(/<!--[\s\S]*?-->/g, "").replace(/\t/g, "    ").split("\n");
  const out = [];
  const uid = (text) => {
    const base = slugify(text);
    const n2 = used[base] = (used[base] || 0) + 1;
    return n2 > 1 ? base + "-" + n2 : base;
  };
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    const dm = RE_DIR_OPEN.exec(line);
    if (dm) {
      const name = dm[1].toLowerCase();
      const attrs = parseAttrs(dm[2] || "");
      let tail = (dm[3] || "").trim();
      const inner = [];
      let selfClosed = false;
      if (/:{3,}\s*$/.test(tail)) {
        tail = tail.replace(/\s*:{3,}\s*$/, "");
        selfClosed = true;
      }
      if (tail) inner.push(tail);
      i++;
      if (!selfClosed) {
        let depth = 1;
        while (i < lines.length) {
          const l = lines[i];
          if (RE_DIR_CLOSE.test(l)) {
            depth--;
            if (depth === 0) {
              i++;
              break;
            }
          } else if (RE_DIR_OPEN.test(l) && !/:{3,}\s*$/.test((RE_DIR_OPEN.exec(l) || [])[3] || ""))
            depth++;
          inner.push(l);
          i++;
        }
      }
      out.push({
        t: "dir",
        name,
        attrs,
        lines: inner,
        children: ROW_BLOCKS.indexOf(name) >= 0 ? [] : parseBlocks(inner.join("\n"), used)
      });
      continue;
    }
    const fm = /^\s*```\s*([\w-]*)/.exec(line);
    if (fm) {
      const buf2 = [];
      i++;
      while (i < lines.length && !/^\s*```/.test(lines[i]))
        buf2.push(lines[i++]);
      i++;
      out.push({ t: "code", lang: fm[1] || "", v: buf2.join("\n") });
      continue;
    }
    const hm = RE_HEAD.exec(line);
    if (hm) {
      const level = Math.max(2, Math.min(4, hm[1].length));
      const c = parseInline(hm[2]);
      const text = plainText(c);
      out.push({
        t: "h" + level,
        id: uid(text),
        text,
        c
      });
      i++;
      continue;
    }
    if (RE_HR.test(line)) {
      out.push({ t: "hr" });
      i++;
      continue;
    }
    const im = RE_IMG.exec(line);
    if (im) {
      out.push({
        t: "img",
        alt: im[1],
        src: safeHref(im[2]),
        title: im[3] || ""
      });
      i++;
      continue;
    }
    if (/^\s*>/.test(line)) {
      const buf2 = [];
      while (i < lines.length && /^\s*>/.test(lines[i]))
        buf2.push(lines[i++].replace(/^\s*>\s?/, ""));
      out.push({ t: "bq", children: parseBlocks(buf2.join("\n"), used) });
      continue;
    }
    if (line.includes("|") && i + 1 < lines.length && RE_TSEP.test(lines[i + 1])) {
      const head = splitRow(line);
      const align = splitRow(lines[i + 1]).map(
        (c) => /^:-+:$/.test(c) ? "center" : /-:$/.test(c) ? "right" : "left"
      );
      i += 2;
      const rows = [];
      while (i < lines.length && lines[i].trim() && lines[i].includes("|"))
        rows.push(splitRow(lines[i++]).map(parseInline));
      out.push({ t: "table", head: head.map(parseInline), rows, align });
      continue;
    }
    const ul = RE_UL.exec(line);
    const ol = RE_OL.exec(line);
    if (ul || ol) {
      const ordered = !!ol;
      const start = ol ? parseInt(ol[2], 10) || 1 : 1;
      const items = [];
      while (i < lines.length) {
        const l = lines[i];
        const mu = RE_UL.exec(l);
        const mo = RE_OL.exec(l);
        if (mu || mo) {
          items.push((mu ? mu[2] : mo[3]).trim());
          i++;
        } else if (l.trim() && /^\s{2,}/.test(l) && items.length) {
          items[items.length - 1] += " " + l.trim();
          i++;
        } else if (!l.trim()) {
          const n2 = lines[i + 1];
          if (n2 !== void 0 && (ordered ? RE_OL.test(n2) : RE_UL.test(n2))) {
            i++;
            continue;
          }
          break;
        } else break;
      }
      out.push({
        t: ordered ? "ol" : "ul",
        items: items.map(parseInline),
        start
      });
      continue;
    }
    const buf = [line.trim()];
    i++;
    while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i], lines[i + 1]))
      buf.push(lines[i++].trim());
    const joined = buf.join("\n").replace(/ {2,}\n/g, "<br>").replace(/\n/g, " ");
    out.push({ t: "p", c: parseInline(joined) });
  }
  return out;
}
function rowsOf(lines) {
  const out = [];
  for (const raw of lines || []) {
    const l = String(raw || "").trim();
    if (!l) continue;
    const s = l.replace(/^[-*+]\s+/, "");
    let k = -1;
    for (let i = 0; i < s.length; i++) {
      if (s[i] === "\\" && s[i + 1] === "|") {
        i++;
        continue;
      }
      if (s[i] === "|") {
        k = i;
        break;
      }
    }
    const unesc = (x) => x.replace(/\\\|/g, "|").trim();
    out.push(
      k < 0 ? [unesc(s), ""] : [unesc(s.slice(0, k)), unesc(s.slice(k + 1))]
    );
  }
  return out;
}
function parseNumber(raw) {
  const s = String(raw || "").trim().replace(/[$€£,%\s]/g, "");
  const m = /^(-?\d+(?:\.\d+)?)([kmb])?$/i.exec(s);
  if (!m) return NaN;
  const mult = { k: 1e3, m: 1e6, b: 1e9 };
  return parseFloat(m[1]) * (m[2] ? mult[m[2].toLowerCase()] : 1);
}
function formatValue(v, unit) {
  const u = String(unit || "").trim();
  const abs = Math.abs(v);
  const num = abs >= 1e9 ? +(v / 1e9).toFixed(2) + "B" : abs >= 1e6 ? +(v / 1e6).toFixed(2) + "M" : abs >= 1e4 ? Math.round(v).toLocaleString("en-US") : (+v.toFixed(2)).toLocaleString("en-US");
  if (!u) return num;
  if (u === "$" || u === "\u20AC" || u === "\xA3")
    return (v < 0 ? "-" : "") + u + num.replace(/^-/, "");
  if (u === "%" || u === "x") return num + u;
  return num + " " + u;
}
function chartData(b) {
  const a = b.attrs || {};
  const t = String(a.type || "bar").toLowerCase();
  return {
    type: t === "line" ? "line" : "bar",
    title: a.title || "",
    unit: a.unit || "",
    source: a.source || "",
    example: /^(true|yes|1)$/i.test(String(a.example || "")),
    caption: a.caption || "",
    points: rowsOf(b.lines).map(([label, raw]) => ({
      label,
      raw,
      value: parseNumber(raw)
    }))
  };
}
function diagramData(b) {
  const a = b.attrs || {};
  return {
    type: String(a.type || "flow").toLowerCase(),
    title: a.title || "",
    steps: rowsOf(b.lines).map(([label, note]) => ({ label, note }))
  };
}
function youtubeId(url) {
  const s = String(url || "").trim();
  let m = /^https:\/\/(?:www\.|m\.)?youtube\.com\/watch\?(?:[^#]*&)?v=([\w-]{11})(?:[&#]|$)/i.exec(
    s
  );
  if (!m) m = /^https:\/\/youtu\.be\/([\w-]{11})(?:[?#]|$)/i.exec(s);
  if (!m)
    m = /^https:\/\/(?:www\.|m\.)?youtube(?:-nocookie)?\.com\/(?:shorts|embed|live)\/([\w-]{11})(?:[?#/]|$)/i.exec(
      s
    );
  return m ? m[1] : "";
}
function isYoutubeWatchUrl(url) {
  return /^https:\/\/(?:www\.)?youtube\.com\/watch\?(?:[^#]*&)?v=[\w-]{11}(?:[&#]|$)/i.test(
    String(url || "").trim()
  );
}
function parseTimestamp(ts) {
  const m = /^(?:(\d{1,2}):)?(\d{1,3}):([0-5]\d)$/.exec(
    String(ts || "").trim()
  );
  if (!m) return NaN;
  return (m[1] ? parseInt(m[1], 10) * 3600 : 0) + parseInt(m[2], 10) * 60 + parseInt(m[3], 10);
}
function youtubeWatchUrl(id, seconds) {
  return "https://www.youtube.com/watch?v=" + id + (seconds && seconds > 0 ? "&t=" + Math.floor(seconds) + "s" : "");
}
function isVideoSource(s) {
  return !!s && (String(s.type || "").toLowerCase() === "video" || !!youtubeId(String(s.url || "")));
}
function sourceChannel(s) {
  if (!s) return "";
  if (s.channel) return String(s.channel);
  const p = String(s.publisher || "");
  return /^youtube$/i.test(p.trim()) ? "" : p;
}
function videoData(b) {
  const a = b.attrs || {};
  const url = String(a.url || "").trim();
  const t = parseTimestamp(a.start || a.timestamp || "");
  return {
    url,
    id: youtubeId(url),
    title: a.title || "",
    channel: a.channel || "",
    date: isoDay(a.date || ""),
    start: isFinite(t) ? t : 0
  };
}
function parseMarkdown(md) {
  return parseBlocks(stripFrontmatter(md), {});
}
function plainText(c) {
  if (!c) return "";
  let s = "";
  for (const n2 of c) {
    if (n2.t === "text" || n2.t === "code") s += n2.v;
    else if (n2.t === "br") s += " ";
    else if (n2.t === "fn") continue;
    else s += plainText(n2.c);
  }
  return s;
}
function walkBlocks(blocks, fn) {
  for (const b of blocks) {
    fn(b);
    if (b.t === "bq" || b.t === "dir") walkBlocks(b.children, fn);
  }
}
function walkInlines(blocks, fn) {
  const visit = (arr) => {
    for (const n2 of arr) {
      fn(n2);
      if (n2.t === "b" || n2.t === "i" || n2.t === "mark" || n2.t === "a")
        visit(n2.c);
    }
  };
  walkBlocks(blocks, (b) => {
    if (b.t === "p" || b.t === "h2" || b.t === "h3" || b.t === "h4")
      visit(b.c);
    else if (b.t === "ul" || b.t === "ol") b.items.forEach(visit);
    else if (b.t === "table") {
      b.head.forEach(visit);
      b.rows.forEach((r) => r.forEach(visit));
    } else if (b.t === "dir" && b.name === "compare")
      b.lines.forEach((l) => visit(parseInline(l)));
    else if (b.t === "dir" && (b.name === "chart" || b.name === "diagram"))
      rowsOf(b.lines).forEach(
        ([l, r]) => (visit(parseInline(l)), visit(parseInline(r)))
      );
  });
}
function countWords(blocks) {
  let n2 = 0;
  const add = (s) => {
    const m = String(s || "").match(/[A-Za-z0-9$€£%][\w'’$%.,/-]*/g);
    n2 += m ? m.length : 0;
  };
  walkBlocks(blocks, (b) => {
    if (b.t === "p" || b.t === "h2" || b.t === "h3" || b.t === "h4")
      add(plainText(b.c));
    else if (b.t === "ul" || b.t === "ol")
      b.items.forEach((it) => add(plainText(it)));
    else if (b.t === "table") {
      b.head.forEach((c) => add(plainText(c)));
      b.rows.forEach((r) => r.forEach((c) => add(plainText(c))));
    } else if (b.t === "dir") {
      const a = b.attrs;
      if (b.name !== "video")
        add(
          [a.title, a.label, a.value, a.left, a.right, a.cite].filter(Boolean).join(" ")
        );
      if (b.name === "compare")
        b.lines.forEach(
          (l) => add(
            plainText(
              parseInline(
                l.replace(/^\s*[-*]\s*/, "").replace(/\|/g, " ")
              )
            )
          )
        );
      else if (b.name === "chart")
        rowsOf(b.lines).forEach(([l]) => add(plainText(parseInline(l))));
      else if (b.name === "diagram")
        rowsOf(b.lines).forEach(
          ([l, r]) => add(plainText(parseInline(l + " " + r)))
        );
    }
  });
  return n2;
}
function readMinutesFor(words) {
  return Math.max(1, Math.round(words / WPM));
}
function tocFrom(blocks) {
  const out = [];
  walkBlocks(blocks, (b) => {
    if (b.t === "h2") out.push({ id: b.id, text: b.text, level: 2 });
    else if (b.t === "h3") out.push({ id: b.id, text: b.text, level: 3 });
  });
  return out;
}
function normalizeSummary(x) {
  if (!x || typeof x !== "object") return null;
  const slug = x.slug ?? x.s;
  const title = x.title ?? x.t;
  if (!slug || !title) return null;
  const cover = x.cover || { motif: x.m, accent: x.a, headline: x.h };
  return {
    slug: String(slug),
    title: String(title),
    dek: String(x.dek ?? x.d ?? ""),
    category: canonicalCategory(String(x.category ?? x.c ?? "")) || "revenue-architecture",
    publishDate: isoDay(x.publishDate ?? x.p ?? ""),
    updatedDate: isoDay(x.updatedDate ?? x.u ?? ""),
    readMinutes: Number(x.readMinutes ?? x.r ?? 0) || 0,
    featured: !!(x.featured ?? x.f),
    series: String(x.series ?? x.se ?? ""),
    seriesPart: Number(x.seriesPart ?? x.sp ?? 0) || 0,
    tags: Array.isArray(x.tags ?? x.g) ? (x.tags ?? x.g).map(String) : [],
    cover: {
      motif: cover.motif || "",
      accent: cover.accent || "",
      headline: cover.headline || ""
    },
    url: x.url ? String(x.url) : ""
  };
}
function parseArticles(json) {
  let raw = parseJSON(json, []);
  if (raw && !Array.isArray(raw)) raw = raw.articles || raw.items || [];
  if (!Array.isArray(raw)) return [];
  const out = [];
  for (const r of raw) {
    const s = normalizeSummary(r);
    if (s) out.push(s);
  }
  return out.sort(
    (a, b) => a.publishDate < b.publishDate ? 1 : a.publishDate > b.publishDate ? -1 : a.title.localeCompare(b.title)
  );
}
function published(list, asOf) {
  const t = asOf || todayIso();
  return list.filter((a) => !a.publishDate || a.publishDate <= t);
}
function articlePath(slug, category, pattern) {
  const p = pattern || "/:slug";
  return p.replace(":category", getCategory(category).path.slice(1)).replace(":slug", slug);
}
function articleHref(a, pattern, base) {
  if (a.url) return a.url;
  return (base || "") + articlePath(a.slug, a.category, pattern);
}
function jsonLd(a) {
  const site = (a.siteUrl || SITE_URL).replace(/\/$/, "");
  const cat = getCategory(a.category);
  const url = site + articlePath(a.slug, a.category, a.urlPattern);
  const image = a.image || coverPhotoURL(a.slug, "og") || "https://framerusercontent.com/images/dDBSWPamPvhTZz0IaXU48TIgvhI.png";
  const person = { "@type": "Person", name: AUTHOR, url: MAIN_URL };
  const out = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: a.seoTitle || a.title,
      name: a.title,
      description: a.dek,
      image: [image],
      datePublished: shownDay(a.slug, a.publishDate) || void 0,
      dateModified: [
        shownDay(a.slug, a.updatedDate),
        shownDay(a.slug, a.publishDate)
      ].sort().pop() || void 0,
      author: person,
      publisher: { "@type": "Person", name: AUTHOR, url: MAIN_URL },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      url,
      isPartOf: { "@type": "Blog", name: AUTHOR, url: site },
      articleSection: cat.name,
      keywords: (a.tags || []).join(", ") || void 0,
      wordCount: a.wordCount || void 0,
      inLanguage: "en-US"
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: site + "/"
        },
        {
          "@type": "ListItem",
          position: 2,
          name: cat.name,
          item: site + cat.path
        },
        { "@type": "ListItem", position: 3, name: a.title, item: url }
      ]
    }
  ];
  const faq = (a.faq || []).filter((f) => f && f.q && f.a);
  if (faq.length)
    out.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a }
      }))
    });
  return out;
}
function ldString(o) {
  return JSON.stringify(o).replace(/</g, "\\u003c").replace(/>/g, "\\u003e").replace(/&/g, "\\u0026");
}
const SIZES = {
  card: [800, 500],
  hero: [1600, 800],
  og: [1200, 630],
  square: [800, 800],
  banner: [1600, 560]
};
const PALS = {
  orange: {
    a: "#E2732E",
    l: "#FFC390",
    d: "#3A1406",
    c: "#01ADEB",
    c2: "#A6DAFF"
  },
  lime: {
    a: "#8B6CFF",
    l: "#D9CFFF",
    d: "#160E3A",
    c: "#01ADEB",
    c2: "#A6DAFF"
  },
  blue: {
    a: "#01ADEB",
    l: "#A6DAFF",
    d: "#03243A",
    c: "#E2732E",
    c2: "#FFC390"
  }
};
const n = (v) => (Math.round(v * 10) / 10).toString();
const esc = (s) => String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const CV_M45 = [
  ["Alcyone", 0.388, 0.45, 2.87, true],
  ["Atlas", 5e-3, 0.502, 3.62, true],
  ["Electra", 0.984, 0.442, 3.7, true],
  ["Maia", 0.766, 0.187, 3.87, true],
  ["Merope", 0.652, 0.607, 4.18, true],
  ["Taygeta", 0.908, 0.088, 4.29, true],
  ["Celaeno", 1, 0.265, 5.44, true],
  ["Pleione", 0, 0.352, 5.05, false],
  ["Asterope", 0.748, 0, 5.76, false]
];
const CV_EDGES = [
  [1, 0],
  [0, 3],
  [0, 4],
  [4, 2],
  [3, 2],
  [3, 5],
  [5, 6],
  [6, 2]
];
function pickMotif(o, r) {
  const m = String(o.motif || "").toLowerCase();
  if (MOTIFS.indexOf(m) >= 0) return m;
  if (o.category) return getCategory(o.category).motif;
  return MOTIFS[Math.floor(r() * MOTIFS.length)];
}
function pickAccent(o, r) {
  const a = String(o.accent || "").toLowerCase();
  if (ACCENTS.indexOf(a) >= 0) return a;
  return ACCENTS[Math.floor(r() * ACCENTS.length)];
}
function sparkle(x, y, len, w, P, op) {
  return `<g transform="translate(${n(x)} ${n(y)})" opacity="${op.toFixed(2)}"><rect x="${n(-len)}" y="${n(-w / 2)}" width="${n(len * 2)}" height="${n(w)}" fill="url(#${P}-spk)"/><rect x="${n(-len)}" y="${n(-w / 2)}" width="${n(len * 2)}" height="${n(w)}" fill="url(#${P}-spk)" transform="rotate(90)"/></g>`;
}
function starfield(r, W, H, u, count, pal, P) {
  let s = "";
  for (let i = 0; i < count; i++) {
    const k = r();
    const c = k < 0.07 ? pal.a : k < 0.12 ? pal.l : k < 0.38 ? "#A6DAFF" : "#E8ECF1";
    const rad = (0.35 + Math.pow(r(), 3) * 1.6) * u;
    const op = 0.18 + r() * 0.62;
    const tw = r() < 0.22 ? ` class="cv-tw" style="animation-delay:${(-r() * 6).toFixed(2)}s;animation-duration:${(3 + r() * 4).toFixed(2)}s"` : "";
    s += `<circle${tw} cx="${n(r() * W)}" cy="${n(r() * H)}" r="${n(rad)}" fill="${c}" opacity="${op.toFixed(2)}"/>`;
  }
  const bright = 2 + Math.floor(r() * 3);
  for (let i = 0; i < bright; i++) {
    const x = r() * W;
    const y = r() * H * 0.8;
    s += `<circle cx="${n(x)}" cy="${n(y)}" r="${n(9 * u)}" fill="url(#${P}-glow)" opacity=".7"/>`;
    s += `<circle cx="${n(x)}" cy="${n(y)}" r="${n(1.6 * u)}" fill="#F4F8FC"/>`;
    s += sparkle(x, y, (12 + r() * 16) * u, 0.9 * u, P, 0.8);
  }
  return s;
}
function defsCommon(P, pal, W, H, u, r) {
  const gx = W * (0.55 + r() * 0.3);
  const gy = H * (0.15 + r() * 0.45);
  const cx = W * (0.04 + r() * 0.26);
  const cy = H * (0.82 + r() * 0.3);
  return `<radialGradient id="${P}-g1" gradientUnits="userSpaceOnUse" cx="${n(gx)}" cy="${n(gy)}" r="${n(W * 0.72)}"><stop offset="0" stop-color="${pal.a}" stop-opacity=".34"/><stop offset=".45" stop-color="${pal.d}" stop-opacity=".22"/><stop offset="1" stop-color="${pal.d}" stop-opacity="0"/></radialGradient><radialGradient id="${P}-g2" gradientUnits="userSpaceOnUse" cx="${n(cx)}" cy="${n(cy)}" r="${n(W * 0.6)}"><stop offset="0" stop-color="${pal.c}" stop-opacity=".16"/><stop offset="1" stop-color="${pal.c}" stop-opacity="0"/></radialGradient><linearGradient id="${P}-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070B13"/><stop offset="1" stop-color="#04070D"/></linearGradient><linearGradient id="${P}-sheen" x1="0" y1="0" x2="1" y2="1"><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".055"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="${P}-glow"><stop offset="0" stop-color="#F4F8FC" stop-opacity=".9"/><stop offset=".25" stop-color="#A6DAFF" stop-opacity=".35"/><stop offset="1" stop-color="#A6DAFF" stop-opacity="0"/></radialGradient><linearGradient id="${P}-spk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="${P}-vig" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#04070D" stop-opacity="0"/><stop offset="1" stop-color="#04070D" stop-opacity=".78"/></radialGradient><filter id="${P}-bs" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${n(2.2 * u)}"/></filter><filter id="${P}-bm" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${n(14 * u)}"/></filter><filter id="${P}-bl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${n(46 * u)}"/></filter>`;
}
function jupiter(r, W, H, u, pal, P, sq) {
  const R = sq ? W * 0.36 : H * (0.46 + r() * 0.12);
  const cx = sq ? W * 0.56 : W * (0.62 + r() * 0.12);
  const cy = sq ? H * 0.5 : H * (0.5 + r() * 0.14);
  const tilt = -(5 + r() * 10);
  const t = tilt * Math.PI / 180;
  let d = `<clipPath id="${P}-jc"><circle cx="${n(cx)}" cy="${n(cy)}" r="${n(R)}"/></clipPath><radialGradient id="${P}-jsh" gradientUnits="userSpaceOnUse" cx="${n(cx - R * 0.38)}" cy="${n(cy - R * 0.42)}" r="${n(R * 1.55)}"><stop offset="0" stop-color="#04070D" stop-opacity="0"/><stop offset=".5" stop-color="#04070D" stop-opacity=".12"/><stop offset=".78" stop-color="#04070D" stop-opacity=".66"/><stop offset="1" stop-color="#04070D" stop-opacity=".96"/></radialGradient><radialGradient id="${P}-jhalo" gradientUnits="userSpaceOnUse" cx="${n(cx)}" cy="${n(cy)}" r="${n(R * 1.5)}"><stop offset=".6" stop-color="${pal.a}" stop-opacity=".22"/><stop offset="1" stop-color="${pal.a}" stop-opacity="0"/></radialGradient>`;
  let s = `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(R * 1.5)}" fill="url(#${P}-jhalo)"/>`;
  s += `<g clip-path="url(#${P}-jc)"><g transform="rotate(${n(tilt)} ${n(cx)} ${n(cy)})">`;
  s += `<rect x="${n(cx - R * 1.3)}" y="${n(cy - R * 1.3)}" width="${n(R * 2.6)}" height="${n(R * 2.6)}" fill="#B98058"/>`;
  const zone = ["#F3E6D2", "#EEDCC2", "#E9D2B2", "#F6EBDC"];
  const belt = ["#B4683D", "#9A5532", "#C27A4C", "#8C4A2A"];
  const pole = ["#8B7766", "#7D6A5C", "#96806C"];
  let y = cy - R * 1.05;
  while (y < cy + R * 1.05) {
    const lat = (y - cy) / R;
    const a = Math.abs(lat);
    const hh = R * (0.035 + r() * 0.08);
    const pal2 = a < 0.08 ? zone : a < 0.32 ? r() < 0.75 ? belt : zone : a < 0.48 ? r() < 0.7 ? zone : belt : a < 0.66 ? r() < 0.55 ? belt : zone : pole;
    const col = pal2[Math.floor(r() * pal2.length)];
    const amp = R * (4e-3 + r() * 0.012);
    const f = 3 + Math.floor(r() * 6);
    const x0 = cx - R * 1.3;
    const x1 = cx + R * 1.3;
    let p = `M${n(x0)} ${n(y)} L${n(x1)} ${n(y)} L${n(x1)} ${n(y + hh)}`;
    const steps = 24;
    for (let k = steps; k >= 0; k--) {
      const xx = x0 + (x1 - x0) * k / steps;
      p += ` L${n(xx)} ${n(y + hh + Math.sin(k / steps * Math.PI * f + y) * amp)}`;
    }
    s += `<path d="${p}Z" fill="${col}" opacity="${(0.82 + r() * 0.18).toFixed(2)}"/>`;
    y += hh;
  }
  let st = "";
  for (let i = 0; i < 22; i++) {
    const lat = (r() * 2 - 1) * 0.7;
    st += `<ellipse cx="${n(cx + (r() * 2 - 1) * R)}" cy="${n(cy + lat * R)}" rx="${n(R * (0.05 + r() * 0.2))}" ry="${n(R * (6e-3 + r() * 0.012))}" fill="${r() < 0.5 ? "#FBF3E6" : "#6E3A22"}" opacity="${(0.2 + r() * 0.35).toFixed(2)}"/>`;
  }
  s += `<g filter="url(#${P}-bs)">${st}</g>`;
  const gx = cx + R * (-0.25 + r() * 0.45);
  const gy = cy + R * 0.34;
  s += `<ellipse cx="${n(gx)}" cy="${n(gy)}" rx="${n(R * 0.15)}" ry="${n(R * 0.085)}" fill="#E8B58C" opacity=".55" filter="url(#${P}-bs)"/>`;
  s += `<ellipse cx="${n(gx)}" cy="${n(gy)}" rx="${n(R * 0.12)}" ry="${n(R * 0.064)}" fill="#B4462A" opacity=".9"/>`;
  s += `<ellipse cx="${n(gx - R * 0.02)}" cy="${n(gy - R * 0.01)}" rx="${n(R * 0.06)}" ry="${n(R * 0.03)}" fill="#D06A43" opacity=".7"/>`;
  s += `</g>`;
  s += `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(R)}" fill="${pal.a}" opacity=".16" style="mix-blend-mode:soft-light"/>`;
  s += `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(R)}" fill="url(#${P}-jsh)"/></g>`;
  s += `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(R)}" fill="none" stroke="${pal.l}" stroke-opacity=".45" stroke-width="${n(5 * u)}" filter="url(#${P}-bs)"/>`;
  s += `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(R)}" fill="none" stroke="#FFE9D2" stroke-opacity=".22" stroke-width="${n(1 * u)}"/>`;
  const moons = 3 + Math.floor(r() * 2);
  for (let i = 0; i < moons; i++) {
    const dist = R * (1.22 + i * 0.32 + r() * 0.18) * (r() < 0.8 ? -1 : 1);
    const mx = cx + dist * Math.cos(t);
    const my = cy + dist * Math.sin(t);
    const mr = (2 + r() * 2.6) * u;
    s += `<circle cx="${n(mx)}" cy="${n(my)}" r="${n(mr * 4)}" fill="url(#${P}-glow)" opacity=".35"/>`;
    s += `<circle cx="${n(mx)}" cy="${n(my)}" r="${n(mr)}" fill="#EDE6DA"/>`;
  }
  return { defs: d, body: s };
}
function pleiades(r, W, H, u, pal, P, sq) {
  const wC = sq ? W * 0.8 : Math.min(W * 0.64, H * 1.4);
  const ox = sq ? W * 0.1 : Math.min(W * (0.27 + r() * 0.05), W * 0.95 - wC);
  const oy = sq ? H * 0.3 : H * (0.16 + r() * 0.06);
  const k = wC / 760;
  const pts = CV_M45.map(([name, x, y, m, fig]) => ({
    name,
    X: ox + x * wC,
    Y: oy + y * wC,
    m,
    fig
  }));
  let s = "";
  let haze = "";
  for (const p of pts) {
    if (p.m > 4.5) continue;
    haze += `<ellipse cx="${n(p.X + (r() - 0.5) * 40 * k)}" cy="${n(p.Y + (r() - 0.5) * 30 * k)}" rx="${n((110 + r() * 90) * k)}" ry="${n((70 + r() * 60) * k)}" fill="${r() < 0.8 ? "#2F7FD0" : pal.a}" opacity="${(0.16 + r() * 0.12).toFixed(2)}"/>`;
  }
  s += `<g filter="url(#${P}-bl)">${haze}</g>`;
  let str = "";
  for (let i = 0; i < 26; i++) {
    const p = pts[[4, 3, 0, 4, 2, 5][i % 6]];
    const ang = -34 + r() * 8;
    str += `<ellipse cx="${n(p.X + (r() - 0.5) * 140 * k)}" cy="${n(p.Y + (r() - 0.5) * 100 * k)}" rx="${n((60 + r() * 110) * k)}" ry="${n((1.5 + r() * 4) * k)}" fill="#A6DAFF" opacity="${(0.05 + r() * 0.09).toFixed(2)}" transform="rotate(${n(ang)} ${n(p.X)} ${n(p.Y)})"/>`;
  }
  s += `<g filter="url(#${P}-bs)">${str}</g>`;
  for (const [a, b] of CV_EDGES)
    s += `<line x1="${n(pts[a].X)}" y1="${n(pts[a].Y)}" x2="${n(pts[b].X)}" y2="${n(pts[b].Y)}" stroke="#A6DAFF" stroke-opacity=".32" stroke-width="${n(1.5 * u)}"/>`;
  pts.forEach((p, i) => {
    const rad = Math.max(1.4, (6.4 - p.m) * 2.1) * u * Math.max(1, k);
    s += `<circle cx="${n(p.X)}" cy="${n(p.Y)}" r="${n(rad * 8)}" fill="url(#${P}-glow)" opacity="${p.fig ? ".95" : ".5"}"/>`;
    if (i === 0)
      s += `<circle cx="${n(p.X)}" cy="${n(p.Y)}" r="${n(rad * 3.4)}" fill="none" stroke="#8B6CFF" stroke-opacity=".55" stroke-width="${n(1.2 * u)}" class="cv-pulse" style="transform-origin:${n(p.X)}px ${n(p.Y)}px"/>`;
    s += `<circle cx="${n(p.X)}" cy="${n(p.Y)}" r="${n(rad)}" fill="${i === 0 ? "#F2FFD6" : "#F4F8FC"}"/>`;
    if (p.m < 4.4)
      s += sparkle(
        p.X,
        p.Y,
        rad * (8 + (4.4 - p.m) * 6),
        Math.max(1, rad * 0.34),
        P,
        0.9
      );
  });
  return { defs: "", body: s };
}
function nebula(r, W, H, u, pal, P, seed, lite) {
  const cx = W * (0.52 + r() * 0.22);
  const cy = H * (0.38 + r() * 0.18);
  const f = (36e-4 / u).toFixed(5);
  const d = `<filter id="${P}-neb" x="-40%" y="-40%" width="180%" height="180%">` + (lite ? "" : `<feTurbulence type="fractalNoise" baseFrequency="${f}" numOctaves="5" seed="${seed % 997}" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="${n(W * 0.2)}" xChannelSelector="R" yChannelSelector="G"/>`) + `<feGaussianBlur stdDeviation="${n(W * 0.028)}"/></filter><filter id="${P}-fil" x="-40%" y="-40%" width="180%" height="180%">` + (lite ? "" : `<feTurbulence type="turbulence" baseFrequency="${(0.011 / u).toFixed(5)}" numOctaves="3" seed="${(seed >> 3) % 997}" result="t"/><feDisplacementMap in="SourceGraphic" in2="t" scale="${n(W * 0.09)}" xChannelSelector="R" yChannelSelector="B"/>`) + `<feGaussianBlur stdDeviation="${n(W * 4e-3)}"/></filter>`;
  const cols = [pal.a, pal.l, pal.a, pal.c2, "#4B3A86", pal.d];
  let s = `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(W * 0.42)}" ry="${n(H * 0.36)}" fill="${pal.a}" opacity=".2" filter="url(#${P}-bl)"/>`;
  let blobs = "";
  for (let i = 0; i < 12; i++) {
    const c = cols[Math.floor(r() * cols.length)];
    blobs += `<ellipse cx="${n(cx + (r() - 0.5) * W * 0.6)}" cy="${n(cy + (r() - 0.5) * H * 0.55)}" rx="${n(W * (0.06 + r() * 0.16))}" ry="${n(H * (0.05 + r() * 0.14))}" fill="${c}" opacity="${(0.14 + r() * 0.26).toFixed(2)}" transform="rotate(${n(r() * 180)} ${n(cx)} ${n(cy)})"/>`;
  }
  s += `<g class="cv-drift" filter="url(#${P}-neb)">${blobs}</g>`;
  let fil = "";
  for (let i = 0; i < 7; i++) {
    fil += `<ellipse cx="${n(cx + (r() - 0.5) * W * 0.45)}" cy="${n(cy + (r() - 0.5) * H * 0.4)}" rx="${n(W * (0.08 + r() * 0.14))}" ry="${n(H * (0.01 + r() * 0.02))}" fill="${r() < 0.5 ? pal.l : "#E8ECF1"}" opacity="${(0.12 + r() * 0.2).toFixed(2)}" transform="rotate(${n(-30 + r() * 60)} ${n(cx)} ${n(cy)})"/>`;
  }
  s += `<g filter="url(#${P}-fil)">${fil}</g>`;
  s += `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(W * 0.09)}" ry="${n(H * 0.08)}" fill="${pal.l}" opacity=".3" filter="url(#${P}-bl)"/>`;
  for (let i = 0; i < 4; i++) {
    const x = cx + (r() - 0.5) * W * 0.5;
    const y = cy + (r() - 0.5) * H * 0.5;
    s += `<circle cx="${n(x)}" cy="${n(y)}" r="${n(12 * u)}" fill="url(#${P}-glow)"/>` + sparkle(x, y, (12 + r() * 24) * u, 1 * u, P, 0.85);
  }
  return { defs: d, body: s };
}
function orbit(r, W, H, u, pal, P, sq) {
  const cx = sq ? W * 0.5 : W * (0.6 + r() * 0.12);
  const cy = sq ? H * 0.5 : H * (0.48 + r() * 0.1);
  const tilt = -(10 + r() * 12);
  const d = `<radialGradient id="${P}-sun"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".35" stop-color="${pal.l}"/><stop offset="1" stop-color="${pal.a}"/></radialGradient><linearGradient id="${P}-sig" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${pal.a}" stop-opacity="0"/><stop offset=".5" stop-color="${pal.l}" stop-opacity=".85"/><stop offset="1" stop-color="${pal.a}" stop-opacity="0"/></linearGradient>`;
  let s = `<g transform="rotate(${n(tilt)} ${n(cx)} ${n(cy)})">`;
  const rings = 6;
  const sig = 1 + Math.floor(r() * 3);
  const planets = [];
  for (let k = 0; k < rings; k++) {
    const rx = (sq ? W * 0.1 : W * 0.085) + k * (sq ? W * 0.075 : W * 0.1);
    const ry = rx * 0.3;
    const dash = [
      "",
      `${n(1.5 * u)} ${n(7 * u)}`,
      `${n(6 * u)} ${n(10 * u)}`
    ][k % 3];
    s += `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="none" stroke="${k === sig ? `url(#${P}-sig)` : "#E8ECF1"}" stroke-opacity="${k === sig ? 1 : (0.2 + r() * 0.16).toFixed(2)}" stroke-width="${n((k === sig ? 1.6 : 1) * u)}"${dash ? ` stroke-dasharray="${dash}"` : ""}/>`;
    const th = r() * Math.PI * 2;
    const px = cx + rx * Math.cos(th);
    const py = cy + ry * Math.sin(th);
    const pr = (3 + r() * 7) * u;
    const col = k === sig ? "#8B6CFF" : [pal.c2, "#E8ECF1", pal.l, "#C98B5A"][Math.floor(r() * 4)];
    let p = `<circle cx="${n(px)}" cy="${n(py)}" r="${n(pr * 4)}" fill="url(#${P}-glow)" opacity=".4"/><circle cx="${n(px)}" cy="${n(py)}" r="${n(pr)}" fill="${col}"/>`;
    if (k === sig)
      p += `<circle class="cv-pulse" cx="${n(px)}" cy="${n(py)}" r="${n(pr * 3)}" fill="none" stroke="#8B6CFF" stroke-opacity=".5" stroke-width="${n(1 * u)}" style="transform-origin:${n(px)}px ${n(py)}px"/>`;
    else if (r() < 0.35)
      p += `<ellipse cx="${n(px)}" cy="${n(py)}" rx="${n(pr * 2.2)}" ry="${n(pr * 0.55)}" fill="none" stroke="#E8ECF1" stroke-opacity=".5" stroke-width="${n(0.8 * u)}"/>`;
    planets.push(p);
  }
  s += planets.join("") + `</g>`;
  const R0 = H * 0.07;
  s += `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(R0 * 7)}" fill="${pal.a}" opacity=".18" filter="url(#${P}-bl)"/>`;
  s += `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(R0 * 2.4)}" fill="url(#${P}-glow)"/>`;
  s += `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(R0)}" fill="url(#${P}-sun)"/>`;
  s += sparkle(cx, cy, R0 * 4, 1.4 * u, P, 0.7);
  return { defs: d, body: s };
}
function glassRing(r, W, H, u, pal, P, sq) {
  const cx = sq ? W * 0.5 : W * (0.6 + r() * 0.1);
  const cy = sq ? H * 0.5 : H * (0.5 + r() * 0.06);
  const rx = sq ? W * 0.4 : H * (0.62 + r() * 0.1);
  const ry = rx * (0.3 + r() * 0.1);
  const tilt = -(8 + r() * 12);
  const sw = (sq ? W : H) * 0.07;
  const sr = (sq ? W : H) * 0.26;
  const d = `<linearGradient id="${P}-ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".85"/><stop offset=".25" stop-color="${pal.l}" stop-opacity=".55"/><stop offset=".5" stop-color="${pal.a}" stop-opacity=".35"/><stop offset=".75" stop-color="#FFFFFF" stop-opacity=".14"/><stop offset="1" stop-color="${pal.l}" stop-opacity=".75"/></linearGradient><radialGradient id="${P}-sph" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".02"/><stop offset=".68" stop-color="${pal.a}" stop-opacity=".07"/><stop offset=".9" stop-color="${pal.l}" stop-opacity=".32"/><stop offset="1" stop-color="#FFFFFF" stop-opacity=".62"/></radialGradient><clipPath id="${P}-top"><rect x="${n(cx - rx * 2)}" y="${n(cy - rx * 2)}" width="${n(rx * 4)}" height="${n(rx * 2)}"/></clipPath><clipPath id="${P}-bot"><rect x="${n(cx - rx * 2)}" y="${n(cy)}" width="${n(rx * 4)}" height="${n(rx * 2)}"/></clipPath>`;
  const ring = (op) => `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="none" stroke="url(#${P}-ring)" stroke-width="${n(sw)}" opacity="${op}"/><ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx - sw * 0.36)}" ry="${n(ry - sw * 0.36)}" fill="none" stroke="#FFFFFF" stroke-opacity=".5" stroke-width="${n(1.2 * u)}" opacity="${op}"/><ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx + sw * 0.44)}" ry="${n(ry + sw * 0.44)}" fill="none" stroke="#FFFFFF" stroke-opacity=".22" stroke-width="${n(1 * u)}" opacity="${op}"/>`;
  let s = `<g transform="rotate(${n(tilt)} ${n(cx)} ${n(cy)})">`;
  s += `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${n(rx)}" ry="${n(ry)}" fill="none" stroke="${pal.a}" stroke-width="${n(sw * 1.7)}" opacity=".32" filter="url(#${P}-bm)"/>`;
  s += `<g clip-path="url(#${P}-top)">${ring(0.55)}</g></g>`;
  s += `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(sr * 1.25)}" fill="${pal.a}" opacity=".16" filter="url(#${P}-bl)"/>`;
  s += `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(sr)}" fill="url(#${P}-sph)"/>`;
  s += `<ellipse cx="${n(cx + sr * 0.28)}" cy="${n(cy + sr * 0.5)}" rx="${n(sr * 0.5)}" ry="${n(sr * 0.2)}" fill="${pal.l}" opacity=".35" filter="url(#${P}-bs)" transform="rotate(-20 ${n(cx)} ${n(cy)})"/>`;
  s += `<ellipse cx="${n(cx - sr * 0.38)}" cy="${n(cy - sr * 0.48)}" rx="${n(sr * 0.32)}" ry="${n(sr * 0.14)}" fill="#FFFFFF" opacity=".42" filter="url(#${P}-bs)" transform="rotate(-32 ${n(cx - sr * 0.38)} ${n(cy - sr * 0.48)})"/>`;
  s += `<circle cx="${n(cx - sr * 0.48)}" cy="${n(cy - sr * 0.5)}" r="${n(sr * 0.045)}" fill="#FFFFFF" opacity=".85"/>`;
  s += `<g transform="rotate(${n(tilt)} ${n(cx)} ${n(cy)})"><g clip-path="url(#${P}-bot)">${ring(0.95)}</g></g>`;
  for (let i = 0; i < 3; i++) {
    const dr = sr * (0.08 + r() * 0.12);
    const dx = cx + (r() < 0.5 ? -1 : 1) * rx * (0.9 + r() * 0.35);
    const dy = cy + (r() - 0.5) * ry * 3;
    s += `<circle cx="${n(dx)}" cy="${n(dy)}" r="${n(dr)}" fill="url(#${P}-sph)"/><circle cx="${n(dx - dr * 0.35)}" cy="${n(dy - dr * 0.4)}" r="${n(dr * 0.16)}" fill="#fff" opacity=".7"/>`;
  }
  return { defs: d, body: s };
}
function aurora(r, W, H, u, pal, P) {
  const R = W * 1.1;
  const lx = W * (0.4 + r() * 0.2);
  const ly = H + R * 0.78;
  const d = `<radialGradient id="${P}-limb" gradientUnits="userSpaceOnUse" cx="${n(lx)}" cy="${n(ly - R * 0.6)}" r="${n(R * 1.1)}"><stop offset="0" stop-color="#16202E"/><stop offset=".7" stop-color="#0B0F17"/><stop offset="1" stop-color="#04070D"/></radialGradient><linearGradient id="${P}-cur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${pal.a}" stop-opacity="0"/><stop offset=".65" stop-color="${pal.a}" stop-opacity=".38"/><stop offset="1" stop-color="${pal.l}" stop-opacity=".85"/></linearGradient><linearGradient id="${P}-cur2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${pal.c2}" stop-opacity="0"/><stop offset=".7" stop-color="${pal.c2}" stop-opacity=".25"/><stop offset="1" stop-color="#E8ECF1" stop-opacity=".55"/></linearGradient><linearGradient id="${P}-ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${pal.l}" stop-opacity="0"/><stop offset="1" stop-color="${pal.l}" stop-opacity=".7"/></linearGradient>`;
  let cur = "";
  let rays = "";
  for (let k = 0; k < 5; k++) {
    const base = H * (0.5 + k * 0.06 + r() * 0.05);
    const hgt = H * (0.25 + r() * 0.3);
    const f = 1.2 + r() * 1.8;
    const ph = r() * 6.28;
    const amp = H * (0.04 + r() * 0.06);
    const pts = [];
    for (let i = 0; i <= 16; i++) {
      const x = -W * 0.05 + W * 1.1 * i / 16;
      pts.push([x, base + Math.sin(i / 16 * Math.PI * f + ph) * amp]);
    }
    let p = `M${n(pts[0][0])} ${n(pts[0][1] - hgt)}`;
    for (const [x, y] of pts)
      p += ` L${n(x)} ${n(y - hgt + Math.sin(x * 0.01 + ph) * amp * 0.6)}`;
    for (let i = pts.length - 1; i >= 0; i--)
      p += ` L${n(pts[i][0])} ${n(pts[i][1])}`;
    cur += `<path d="${p}Z" fill="url(#${P}-${k % 3 === 2 ? "cur2" : "cur"})" opacity="${(0.45 + r() * 0.4).toFixed(2)}"/>`;
    for (let i = 0; i < 9; i++) {
      const j = Math.floor(r() * pts.length);
      const [x, y] = pts[j];
      rays += `<rect x="${n(x)}" y="${n(y - hgt * (0.6 + r() * 0.5))}" width="${n((1 + r() * 2.5) * u)}" height="${n(hgt * (0.6 + r() * 0.5))}" fill="url(#${P}-ray)" opacity="${(0.2 + r() * 0.3).toFixed(2)}"/>`;
    }
  }
  let s = `<g class="cv-drift" filter="url(#${P}-bm)">${cur}</g><g filter="url(#${P}-bs)">${rays}</g>`;
  s += `<ellipse cx="${n(lx)}" cy="${n(ly - R)}" rx="${n(R * 0.8)}" ry="${n(H * 0.12)}" fill="${pal.a}" opacity=".35" filter="url(#${P}-bl)"/>`;
  s += `<circle cx="${n(lx)}" cy="${n(ly)}" r="${n(R)}" fill="url(#${P}-limb)"/>`;
  s += `<circle cx="${n(lx)}" cy="${n(ly)}" r="${n(R)}" fill="none" stroke="${pal.l}" stroke-opacity=".55" stroke-width="${n(5 * u)}" filter="url(#${P}-bs)"/>`;
  s += `<circle cx="${n(lx)}" cy="${n(ly)}" r="${n(R)}" fill="none" stroke="#FFFFFF" stroke-opacity=".35" stroke-width="${n(1 * u)}"/>`;
  return { defs: d, body: s };
}
function wrap(text, max) {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean);
  const lines = [];
  let cur = "";
  for (const w of words) {
    if (!cur) cur = w;
    else if ((cur + " " + w).length <= max) cur += " " + w;
    else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines.slice(0, 3);
}
function pleiadesMark(x, y, w) {
  const k = w / 28;
  const stars = [
    [11.4, 14.4, 2.4],
    [2.5, 15.6, 1.9],
    [25.1, 14.2, 1.9],
    [20.1, 8.3, 1.8],
    [17.5, 18, 1.6],
    [23.4, 6, 1.6],
    [25.5, 10.1, 1]
  ];
  let s = `<g transform="translate(${n(x)} ${n(y)}) scale(${k.toFixed(3)})">`;
  for (const [a, b] of CV_EDGES)
    s += `<line x1="${stars[a][0]}" y1="${stars[a][1]}" x2="${stars[b][0]}" y2="${stars[b][1]}" stroke="#A6DAFF" stroke-opacity=".35" stroke-width=".5"/>`;
  stars.forEach(
    ([cx, cy, r], i) => s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${i === 0 ? "#8B6CFF" : "#A6DAFF"}"/>`
  );
  return s + `</g>`;
}
function headlineLayer(o, W, H, u, pal, P, size) {
  const hl = String(o.headline || "").trim();
  const fs = size === "og" ? 92 * u : size === "hero" ? 96 * u : size === "banner" ? 88 * u : size === "square" ? 104 * u : 112 * u;
  const lines = hl ? wrap(
    hl,
    Math.max(
      8,
      Math.floor(
        W * (size === "square" ? 0.84 : 0.62) / (fs * 0.44)
      )
    )
  ) : [];
  const x = W * 0.065;
  const bottom = H - H * (size === "og" ? 0.11 : 0.1);
  const lh = fs * 1;
  let s = "";
  if (lines.length || o.kicker) {
    s += `<linearGradient id="${P}-scrim" x1="0" y1="0" x2="0" y2="1"><stop offset=".35" stop-color="#04070D" stop-opacity="0"/><stop offset="1" stop-color="#04070D" stop-opacity=".88"/></linearGradient>`;
    s += `<rect width="${W}" height="${H}" fill="url(#${P}-scrim)"/>`;
    s += `<rect width="${n(W * 0.7)}" height="${H}" fill="url(#${P}-scrimL)"/>`;
    s += `<linearGradient id="${P}-scrimL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#04070D" stop-opacity=".55"/><stop offset="1" stop-color="#04070D" stop-opacity="0"/></linearGradient>`;
  }
  const top = bottom - lh * (lines.length - 1);
  if (o.kicker) {
    const ks = Math.max(11 * u, fs * 0.17);
    s += `<text x="${n(x)}" y="${n(top - fs * (lines.length ? 0.95 : 0))}" font-family="'Geist Mono',ui-monospace,monospace" font-size="${n(ks)}" letter-spacing="${n(ks * 0.18)}" fill="${pal.l}">${esc(String(o.kicker).toUpperCase())}</text>`;
  }
  lines.forEach((l, i) => {
    s += `<text x="${n(x)}" y="${n(top + i * lh)}" font-family="'Instrument Serif',Georgia,serif" font-size="${n(fs)}" letter-spacing="${n(-fs * 0.015)}" fill="#F2F5F8">${esc(l)}</text>`;
  });
  if (o.brand) {
    const bs = 30 * u;
    s += pleiadesMark(x, H * 0.075, 40 * u);
    s += `<text x="${n(x + 52 * u)}" y="${n(H * 0.075 + 27 * u)}" font-family="'Instrument Serif',Georgia,serif" font-size="${n(bs * 1.15)}" fill="#E8ECF1">Ekai Stone</text>`;
    s += `<text x="${n(W - x)}" y="${n(H * 0.075 + 25 * u)}" text-anchor="end" font-family="'Geist Mono',ui-monospace,monospace" font-size="${n(15 * u)}" letter-spacing="${n(2.4 * u)}" fill="#A6DAFF">EKAISTONE.BLOG</text>`;
  }
  return s;
}
function coverSVG(o) {
  const size = o.size && SIZES[o.size] ? o.size : "card";
  const [W, H] = SIZES[size];
  const u = W / 1200;
  const seed = hashStr(String(o.slug || "ekai-stone") + "|cover");
  const r = rng(seed);
  const motif = pickMotif(o, r);
  const accent = pickAccent(o, r);
  const pal = PALS[accent];
  const P = "cv" + seed.toString(36) + size[0];
  const lite = o.detail === "lite";
  const sq = size === "square";
  let defs = defsCommon(P, pal, W, H, u, r);
  const count = Math.round((lite ? 70 : 170) * (W * H) / (1200 * 630));
  const field = starfield(
    rng(seed ^ 2654435769),
    W,
    H,
    u,
    Math.min(240, count),
    pal,
    P
  );
  const mr = rng(seed ^ 5369127);
  const m = motif === "jupiter" ? jupiter(mr, W, H, u, pal, P, sq) : motif === "pleiades" ? pleiades(mr, W, H, u, pal, P, sq) : motif === "nebula" ? nebula(mr, W, H, u, pal, P, seed, lite) : motif === "orbit" ? orbit(mr, W, H, u, pal, P, sq) : motif === "glass-ring" ? glassRing(mr, W, H, u, pal, P, sq) : aurora(mr, W, H, u, pal, P);
  defs += m.defs;
  let grain = "";
  if (!lite) {
    defs += `<filter id="${P}-grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="${seed % 89}" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .055 0"/></filter>`;
    grain = `<rect width="${W}" height="${H}" filter="url(#${P}-grain)"/>`;
  }
  const text = headlineLayer(o, W, H, u, pal, P, size);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true" focusable="false" data-motif="${motif}" data-accent="${accent}"><defs>${defs}</defs><rect width="${W}" height="${H}" fill="url(#${P}-bg)"/><rect class="cv-drift" x="${n(-W * 0.06)}" y="${n(-H * 0.06)}" width="${n(W * 1.12)}" height="${n(H * 1.12)}" fill="url(#${P}-g1)"/><rect width="${W}" height="${H}" fill="url(#${P}-g2)"/><g>${field}</g><g>${m.body}</g><rect class="cv-sheen" x="${n(-W * 0.15)}" width="${n(W * 1.3)}" height="${H}" fill="url(#${P}-sheen)"/><rect width="${W}" height="${H}" fill="url(#${P}-vig)"/>` + grain + text + `<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" fill="none" stroke="#FFFFFF" stroke-opacity=".07"/></svg>`;
}
function coverPlaceholder(o) {
  const r = rng(hashStr(String(o.slug || "ekai-stone") + "|cover"));
  pickMotif(o, r);
  const pal = PALS[pickAccent(o, r)];
  return `radial-gradient(120% 90% at 75% 30%, ${pal.d} 0%, rgba(4,7,13,0) 60%), radial-gradient(80% 80% at 10% 100%, rgba(1,173,235,.10), rgba(4,7,13,0) 70%), #070B13`;
}
const COVER_CSS = `
.cv{position:relative;display:block;width:100%;overflow:hidden;background:#070B13;isolation:isolate}
.cv-svg,.cv-ph,.cv-photo{position:absolute;inset:0}
.cv-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.cv-img-m{display:none}
.cv-svg svg{display:block;width:100%;height:100%}
.cv .cv-tw{animation:cvTw 4s ease-in-out infinite}
.cv .cv-drift{animation:cvDrift 26s ease-in-out infinite alternate}
.cv .cv-sheen{animation:cvSheen 14s ease-in-out infinite alternate}
.cv .cv-pulse{animation:cvPulse 3.6s ease-out infinite}
.cv[data-play="off"] *{animation-play-state:paused!important}
.cv[data-play="still"] *{animation:none!important}
@keyframes cvTw{0%,100%{opacity:.15}50%{opacity:.95}}
@keyframes cvDrift{from{transform:translate3d(0,0,0)}to{transform:translate3d(-2.5%,1.5%,0)}}
@keyframes cvSheen{from{transform:translate3d(-12%,0,0)}to{transform:translate3d(12%,0,0)}}
@keyframes cvPulse{0%{opacity:.5;transform:scale(.6)}80%{opacity:0;transform:scale(1.6)}100%{opacity:0;transform:scale(1.6)}}
@media (prefers-reduced-motion: reduce){.cv *{animation:none!important}}
`;
function useCoverStill() {
  const reduce = useReducedMotion();
  const isStatic = useIsStaticRenderer();
  return !!reduce || isStatic;
}
const COVER_PHOTO_BASE = "https://ekaionjupiter.github.io/ekaistone-site-assets/blog-covers/";
const COVER_PHOTO_V = "20261210";
const COVER_PHOTOS = new Set(["2026-retirement-contribution-limits-self-employed", "ad-account-security", "ai-agent-guardrails", "ai-content-seo-2026", "ai-data-privacy-small-business", "ai-in-marketing-what-stays-human", "ai-inbox-agent-speed-to-lead", "ai-knowledge-base-for-business", "ai-org-chart-roles-under-the-chief-ai-officer", "ai-output-quality-control", "ai-policy-small-business", "ai-receptionist-small-business", "ai-roi-small-business", "andromeda-era-media-buying", "assets-beyond-your-business-ip-diversification", "branded-glp-1-telehealth-offer", "cash-vs-platform-roas", "ceo-calendar-audit", "charging-for-sales-calls", "chief-ai-officer-explained", "click-to-message-ads-appointments", "client-results-tracking", "coaching-community-retention", "coaching-guarantee", "dea-telemedicine-flexibilities-2026", "email-lead-nurture-sequence", "estate-planning-basics-for-business-owners", "failed-payment-recovery", "family-financial-literacy-for-founders", "fda-glp1-warning-letters-march-2026", "founder-content-system", "ftc-hims-hers-subscription-lessons", "glp1-consult-calls-for-11-and-50-show-rate", "hims-q2-2026-growth", "how-scaling-exposed-a-national-telhealth-business-in-18days", "human-in-the-loop-ai", "insurance-explained-for-founders", "joint-venture-partnerships-coaching", "landing-page-conversion-meta-ads", "lead-id-and-fbc", "lead-response-time", "low-ticket-offers-for-coaches", "meta-1-day-view-attribution", "meta-ad-rejected-policy", "meta-ads-weekly-review", "meta-automatic-events-health-data", "meta-bid-strategy-lead-generation", "meta-conversion-lift-test", "meta-customer-list-audience", "model-context-protocol-explained-for-business-owners", "moral-inventory-business", "more-booked-calls-without-a-setter", "offer-ladder-for-experts", "one-day-at-a-time-business", "one-person-business-ai-org-chart", "online-business-ecosystem-for-experts", "own-your-marketing-stack", "paid-ads-after-cheap-traffic", "part-1-the-physics-of-profit", "part-1-why-the-easy-money-is-gone", "part-2-stop-chasing-someone-elses-number", "part-2-the-physics-of-profit", "pensions-and-annuities-plain-language", "publishing-the-price", "qualified-lead-optimization-capi", "quarterly-future-check-for-operators", "retirement-hobbies-that-become-purpose", "retirement-lifestyle-design-for-founders", "revenue-leaks-in-the-handoffs", "sales-closer-commission-structure", "sell-in-instagram-dms", "selling-online-business-and-retirement", "shorten-sales-cycle", "small-business-ai-adoption-2026", "sole-operator-business-model", "state-of-paid-acquisition-q1-2026", "state-of-paid-acquisition-q2-2026", "state-of-paid-acquisition-q4-2025", "talented-impactful-alcoholic", "talented-impactful-alcoholic-2", "telehealth-cant-scale-without-ai", "telehealth-influencer-marketing-compliance", "telehealth-news-q1-2026", "telehealth-news-q3-2026", "telehealth-part-2-details-of-the-system-and-the-crash", "telehealth-part-3-the-exit-and-the-data", "telehealth-patient-support", "telehealth-pixel-compliance-hims-hers-ftc-case", "telehealth-pricing-after-ftc-lens-lawsuit", "the-ghost-in-the-machine-why-sincere-prospects-try-to-build-it-themselves", "the-meta-ads-phishing-problem-nobody-is-fixing", "threads-ads", "unit-economics-for-coaches-before-scaling-ads", "video-ad-metrics-hook-rate"]);
function coverPhotoURL(slug, size) {
  if (!slug || !COVER_PHOTOS.has(slug)) return "";
  if (size !== "card" && size !== "hero" && size !== "og") return "";
  return COVER_PHOTO_BASE + size + "/" + slug + (size === "og" ? ".jpg" : ".webp") + "?v=" + COVER_PHOTO_V;
}
function CoverBox(p) {
  const size = p.size && SIZES[p.size] ? p.size : "card";
  const [W, H] = SIZES[size];
  const photo = coverPhotoURL(p.slug, size);
  const photoM = size === "hero" ? coverPhotoURL(p.slug, "card") : "";
  const still = useCoverStill() || p.animate === false;
  const ref = useRef(null);
  const [ready, setReady] = useState(!p.lazy);
  const [playing, setPlaying] = useState(false);
  const svg = useMemo(
    () => ready && !photo ? coverSVG({
      slug: p.slug,
      motif: p.motif,
      accent: p.accent,
      headline: p.headline,
      kicker: p.kicker,
      size,
      detail: p.detail,
      brand: p.brand,
      category: p.category
    }) : "",
    [
      ready,
      p.slug,
      p.motif,
      p.accent,
      p.headline,
      p.kicker,
      size,
      p.detail,
      p.brand,
      p.category
    ]
  );
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      startTransition(() => {
        setReady(true);
        setPlaying(true);
      });
      return;
    }
    const io = new IntersectionObserver(
      (es) => {
        const on = es[es.length - 1].isIntersecting;
        startTransition(() => {
          if (on) setReady(true);
          setPlaying(on);
        });
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const play = still ? "still" : playing ? "on" : "off";
  return h(
    "div",
    {
      ref,
      className: "cv" + (p.className ? " " + p.className : ""),
      "data-play": play,
      style: {
        aspectRatio: p.ratio || W + " / " + H,
        borderRadius: p.radius != null ? p.radius : void 0,
        ...p.style || {}
      }
    },
    photo ? h(
      "div",
      { className: "cv-photo" },
      h("img", {
        className: "cv-img" + (photoM ? " cv-img-d" : ""),
        src: photo,
        alt: "",
        width: W,
        height: H,
        loading: p.lazy || photoM ? "lazy" : "eager",
        decoding: "async",
        draggable: false
      }),
      photoM ? h("img", {
        className: "cv-img cv-img-m",
        src: photoM,
        alt: "",
        width: 1200,
        height: 750,
        loading: "lazy",
        decoding: "async",
        draggable: false
      }) : null
    ) : ready ? h("div", {
      className: "cv-svg",
      dangerouslySetInnerHTML: { __html: svg }
    }) : h("div", {
      className: "cv-ph",
      style: { background: coverPlaceholder(p) }
    })
  );
}
function StarCanvas({
  density = 1,
  drift = 1,
  shooting = true,
  shootEvery = 9,
  warm = 0.12,
  sticky = false
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const isStatic = useIsStaticRenderer();
  useEffect(() => {
    const cv = ref.current;
    if (!cv || isStatic) return;
    const ctx = cv.getContext("2d", { alpha: true });
    if (!ctx) return;
    const coarse = typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches;
    const frameMs = coarse ? 1e3 / 30 : 1e3 / 60;
    let W = 1;
    let H = 1;
    let dpr = 1;
    let raf = 0;
    let vis = true;
    let shown = typeof document === "undefined" || document.visibilityState !== "hidden";
    let last = 0;
    let acc = 0;
    let t = 0;
    let nextShot = 4 + Math.random() * 4;
    let st = [];
    let shots = [];
    const rnd = Math.random;
    const size = () => {
      const r = cv.getBoundingClientRect();
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
      dpr = Math.min(coarse ? 1.5 : 2, window.devicePixelRatio || 1);
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
      const cap = coarse ? 140 : 300;
      const n2 = Math.min(cap, Math.round(W * H / 6e3 * density));
      st = Array.from({ length: n2 }, () => {
        const k = rnd();
        const c = k < warm ? "242,150,90" : k < warm * 1.5 ? "139,108,255" : k < 0.32 ? "166,218,255" : "232,236,241";
        const r2 = 0.35 + Math.pow(rnd(), 2.2) * 1.4;
        return {
          x: rnd() * W,
          y: rnd() * H,
          r: r2,
          a: 0.14 + rnd() * 0.55,
          f: 0.25 + rnd() * 1.1,
          p: rnd() * 6.28,
          c,
          v: 2 + r2 * 4
        };
      });
    };
    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      for (const s of st) {
        const a = s.a * (0.55 + 0.45 * Math.sin(t * s.f + s.p));
        ctx.fillStyle = `rgba(${s.c},${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, 6.283);
        ctx.fill();
      }
      for (const s of shots) {
        const k = s.age / s.life;
        const a = Math.sin(Math.PI * Math.min(1, k));
        const len = Math.hypot(s.vx, s.vy);
        const tail = 110;
        const tx = s.x - s.vx / len * tail;
        const ty = s.y - s.vy / len * tail;
        const g = ctx.createLinearGradient(tx, ty, s.x, s.y);
        g.addColorStop(0, "rgba(166,218,255,0)");
        g.addColorStop(1, `rgba(240,246,252,${(0.9 * a).toFixed(3)})`);
        ctx.strokeStyle = g;
        ctx.lineWidth = 1.2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();
        ctx.fillStyle = `rgba(255,255,255,${(0.9 * a).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 1.2, 0, 6.283);
        ctx.fill();
      }
    };
    const step = (dt) => {
      t += dt;
      const d = dt * drift;
      for (const s of st) {
        s.x += s.v * 0.35 * d;
        s.y -= s.v * 0.6 * d;
        if (s.y < -2) {
          s.y = H + 2;
          s.x = rnd() * W;
        }
        if (s.x > W + 2) s.x = -2;
      }
      if (shooting && t > nextShot) {
        nextShot = t + shootEvery * (0.6 + rnd() * 0.8);
        const left = rnd() < 0.5;
        shots.push({
          x: left ? rnd() * W * 0.5 : W * (0.5 + rnd() * 0.5),
          y: rnd() * H * 0.35,
          vx: (left ? 1 : -1) * (420 + rnd() * 220),
          vy: 150 + rnd() * 90,
          age: 0,
          life: 0.9 + rnd() * 0.4
        });
      }
      shots = shots.filter((s) => {
        s.age += dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        return s.age < s.life;
      });
    };
    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      if (!last) last = now;
      const el = now - last;
      last = now;
      acc += el;
      if (acc < frameMs) return;
      const dt = Math.min(0.05, acc / 1e3);
      acc = 0;
      step(dt);
      draw();
    };
    size();
    t = 1.7;
    draw();
    const sync = () => {
      const run = vis && shown && !reduce;
      if (run && !raf) {
        last = 0;
        acc = 0;
        raf = requestAnimationFrame(loop);
      } else if (!run && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };
    let rt = 0;
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => {
      window.clearTimeout(rt);
      rt = window.setTimeout(() => {
        size();
        draw();
      }, 120);
    }) : null;
    if (ro) ro.observe(cv);
    const io = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(
      (es) => {
        vis = es[es.length - 1].isIntersecting;
        sync();
      },
      { rootMargin: "100px 0px" }
    ) : null;
    if (io) io.observe(cv);
    const onVis = () => {
      shown = document.visibilityState !== "hidden";
      sync();
    };
    document.addEventListener("visibilitychange", onVis);
    sync();
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(rt);
      if (ro) ro.disconnect();
      if (io) io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [reduce, isStatic, density, drift, shooting, shootEvery, warm]);
  return <div
    className={"stf" + (sticky ? " stf-sticky" : "")}
    aria-hidden="true"
  >
            <style>{STF_CSS}</style>
            <canvas ref={ref} className="stf-c" />
        </div>;
}
const STF_CSS = `
.stf{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:0;contain:strict}
.stf.stf-sticky{overflow:visible;contain:none}
.stf-c{position:absolute;inset:0;width:100%;height:100%;display:block}
.stf.stf-sticky .stf-c{position:sticky;top:0;height:100vh;height:100lvh}
`;
function useStill() {
  const reduce = useReducedMotion();
  const isStatic = useIsStaticRenderer();
  return !!reduce || isStatic;
}
function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => startTransition(() => setM(true)), []);
  return m;
}
const Arrow = () => <svg className="bk-ic bk-arr" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>;
const IconLink = () => <svg className="bk-ic" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1" />
        <path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" />
    </svg>;
const IconX = () => <svg className="bk-ic" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 4l16 16M20 4L4 20" />
    </svg>;
const IconIn = () => <svg className="bk-ic" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.5" y="3.5" width="17" height="17" rx="3.5" />
        <path d="M8.5 10.5v6M8.5 7.6v.01M12 16.5v-6M12 13.2c0-1.6 1-2.7 2.3-2.7s2.2.9 2.2 2.6v3.4" />
    </svg>;
const IconMail = () => <svg className="bk-ic" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
        <path d="M4 7l8 6 8-6" />
    </svg>;
const IconSearch = () => <svg className="bk-ic" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="6.5" />
        <path d="M16 16l4.5 4.5" />
    </svg>;
const IconCheck = () => <svg className="bk-ic" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>;
const MARK_EDGES = [
  [1, 0],
  [0, 3],
  [0, 4],
  [4, 2],
  [3, 2],
  [3, 5],
  [5, 6],
  [6, 2]
];
const MARK_PTS = [
  [11.4, 14.4, 2.4],
  [2.5, 15.6, 1.9],
  [25.1, 14.2, 1.9],
  [20.1, 8.3, 1.8],
  [17.5, 18, 1.6],
  [23.4, 6, 1.6],
  [25.5, 10.1, 1]
];
function Mark({ className }) {
  return <svg
    className={className || "bk-mark"}
    viewBox="0 0 28 24"
    aria-hidden="true"
  >
            {MARK_EDGES.map(([a, b], i) => <line
    key={i}
    x1={MARK_PTS[a][0]}
    y1={MARK_PTS[a][1]}
    x2={MARK_PTS[b][0]}
    y2={MARK_PTS[b][1]}
    stroke="#1553D6"
    strokeOpacity={0.3}
    strokeWidth={0.5}
  />)}
            {MARK_PTS.map(([x, y, r], i) => <circle
    key={i}
    cx={x}
    cy={y}
    r={r}
    fill={i === 0 ? "#1553D6" : "#5B7FD9"}
  />)}
        </svg>;
}
function Meta({
  a,
  byline = true,
  className
}) {
  return <p className={"bk-meta" + (className ? " " + className : "")}>
            {byline ? <span>By {AUTHOR}</span> : null}
            {a.publishDate ? <time dateTime={shownDay(a.slug, a.publishDate)}>
                    {formatDate(shownDay(a.slug, a.publishDate))}
                </time> : null}
            {a.readMinutes ? <span>{a.readMinutes} min read</span> : null}
        </p>;
}
function Kicker({ a, link = false }) {
  const c = getCategory(a.category);
  const inner = <>
            <i style={{ background: c.accent }} />
            {c.name}
            {a.series ? <span className="bk-kicker-series">
                    {a.series + (a.seriesPart ? " \xB7 Part " + a.seriesPart : "")}
                </span> : null}
        </>;
  return link ? <a className="bk-kicker" href={c.path}>
            {inner}
        </a> : <span className="bk-kicker">{inner}</span>;
}
function Card({
  a,
  variant = "std",
  pattern,
  lazy = true,
  index = 0,
  headingLevel = 3
}) {
  const href = articleHref(a, pattern);
  const c = getCategory(a.category);
  const H = "h" + headingLevel;
  const cover = variant === "mini" || variant === "num" ? null : <CoverBox
    slug={a.slug}
    motif={a.cover?.motif}
    accent={a.cover?.accent}
    headline={variant === "row" ? "" : a.cover?.headline}
    kicker={variant === "row" ? "" : c.name}
    category={a.category}
    size={variant === "lead" ? "hero" : "card"}
    detail={variant === "lead" ? "full" : "lite"}
    lazy={lazy}
    animate={variant === "lead"}
    className="bk-card-cover"
  />;
  return <article
    className={"bk-card bk-card--" + variant}
    style={{ ["--acc"]: c.accent }}
  >
            <a className="bk-card-a" href={href} aria-label={a.title}>
                {variant === "num" ? <span className="bk-card-n">
                        {String(index + 1).padStart(2, "0")}
                    </span> : null}
                {cover ? <div className="bk-card-media">{cover}</div> : null}
                <div className="bk-card-body">
                    <Kicker a={a} />
                    <H className="bk-card-t">
                        <span>{a.title}</span>
                    </H>
                    {variant === "lead" || variant === "std" || variant === "row" ? <p className="bk-card-d">{a.dek}</p> : null}
                    <Meta a={a} byline={variant === "lead"} />
                </div>
            </a>
        </article>;
}
function CategoryCTA({
  cat,
  title,
  body,
  compact = false,
  note,
  pattern,
  exclude = []
}) {
  const links = [cat.cta.primary, cat.cta.secondary].filter(Boolean).map((l) => ({ label: l.label, href: blogHref(l.href, pattern) })).filter((l) => exclude.indexOf(l.href) < 0);
  const c = {
    ...cat.cta,
    primary: links[0] || {
      label: cat.cta.primary.label,
      href: blogHref(cat.cta.primary.href, pattern)
    },
    secondary: links[1]
  };
  return <aside
    className={"bk-cta" + (c.soft ? " soft" : "") + (compact ? " compact" : "")}
    style={{ ["--acc"]: cat.accent }}
    aria-label={c.kicker}
  >
            <div className="bk-cta-art" aria-hidden="true">
                <CoverBox
    slug={"cta-" + cat.id}
    category={cat.id}
    motif={cat.motif}
    accent={cat.accentName === "lime" || cat.accentName === "jade" ? "lime" : cat.accentName === "blue" || cat.accentName === "sky" ? "blue" : "orange"}
    size="banner"
    detail="lite"
    lazy
    animate
  />
            </div>
            <div className="bk-cta-in">
                <p className="bk-cta-k">
                    <Mark className="bk-cta-mark" />
                    {c.kicker}
                </p>
                <p className="bk-cta-t">{title || c.title}</p>
                <p className="bk-cta-b">{body || c.body}</p>
                <div className="bk-cta-row">
                    <a
    className={"bk-btn " + (c.soft ? "bk-btn-g" : "bk-btn-p")}
    href={c.primary.href}
  >
                        {c.primary.label}
                        <Arrow />
                    </a>
                    {c.secondary ? <a className="bk-textlink" href={c.secondary.href}>
                            {c.secondary.label}
                            <Arrow />
                        </a> : null}
                </div>
                {note ? <p className="bk-cta-note">{note}</p> : null}
            </div>
        </aside>;
}
function ShareRow({
  url,
  title,
  label = true
}) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const copy = (e) => {
    e.preventDefault();
    const done = () => {
      startTransition(() => setCopied(true));
      window.setTimeout(
        () => startTransition(() => setCopied(false)),
        1800
      );
    };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText)
        navigator.clipboard.writeText(url).then(done, done);
      else done();
    } catch (err) {
      done();
    }
  };
  return <div className="bk-share" role="group" aria-label="Share this article">
            {label ? <span className="bk-share-l">Share</span> : null}
            <a
    className="bk-share-b"
    href={url}
    onClick={copy}
    aria-label="Copy link"
  >
                {copied ? <IconCheck /> : <IconLink />}
                <span>{copied ? "Copied" : "Copy link"}</span>
            </a>
            <a
    className="bk-share-b ic"
    href={"https://twitter.com/intent/tweet?url=" + u + "&text=" + t}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Share on X"
  >
                <IconX />
            </a>
            <a
    className="bk-share-b ic"
    href={"https://www.linkedin.com/sharing/share-offsite/?url=" + u}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Share on LinkedIn"
  >
                <IconIn />
            </a>
            <a
    className="bk-share-b ic"
    href={"mailto:?subject=" + t + "&body=" + u}
    aria-label="Share by email"
  >
                <IconMail />
            </a>
        </div>;
}
const PORTRAIT = "https://framerusercontent.com/images/JSANCOTrDBBxcxi3eYOrfmP9z0.png";
function AuthorBox({ portrait = PORTRAIT }) {
  return <section className="bk-author" aria-label="About the author">
            {portrait ? <img
    className="bk-author-img"
    src={portrait}
    alt="Ekai Stone"
    width={72}
    height={72}
    loading="lazy"
    decoding="async"
  /> : <Mark className="bk-author-mark" />}
            <div>
                <p className="bk-author-n">{AUTHOR}</p>
                <p className="bk-author-d">
                    17 years in business for myself. 14 years running Meta ads,
                    since 2012. Ad director for three 8 figure brands and one 9
                    figure brand. I build revenue systems that owners keep and
                    run.
                </p>
                <p className="bk-author-l">
                    <a href={MAIN_URL}>ekaistone.com</a>
                    <a href={MAIN_URL + "/results-reviews"}>Results</a>
                    <a href={MAIN_URL + "/seven-star"}>AI-First Migration</a>
                </p>
            </div>
        </section>;
}
function SectionChips({
  active = "",
  base = "",
  allHref = "/",
  allLabel = "All"
}) {
  const ref = useRef(null);
  useEffect(() => {
    const ul = ref.current;
    const on = ul ? ul.querySelector(".bk-chip.on") : null;
    if (!ul || !on || ul.scrollWidth <= ul.clientWidth) return;
    ul.scrollLeft = Math.max(0, on.offsetLeft - 16);
  }, [active]);
  return <nav className="bk-chips" aria-label="Sections">
            <ul ref={ref}>
                <li>
                    <a
    className={"bk-chip" + (!active ? " on" : "")}
    href={base + allHref}
    aria-current={!active ? "page" : void 0}
  >
                        {allLabel}
                    </a>
                </li>
                {CATEGORIES.map((c) => <li key={c.id}>
                        <a
    className={"bk-chip" + (active === c.id ? " on" : "")}
    href={base + c.path}
    style={{ ["--acc"]: c.accent }}
    aria-current={active === c.id ? "page" : void 0}
  >
                            <i />
                            {c.name}
                        </a>
                    </li>)}
            </ul>
        </nav>;
}
function buildIndex(list) {
  return list.map((a) => ({
    a,
    hay: (a.title + " " + a.dek + " " + (a.tags || []).join(" ") + " " + (a.series || "") + " " + getCategory(a.category).name).toLowerCase()
  }));
}
function search(idx, q, limit = 40) {
  const terms = q.toLowerCase().split(/\s+/).filter((t) => t.length > 1);
  if (!terms.length) return [];
  const scored = [];
  for (const d of idx) {
    let s = 0;
    let all = true;
    for (const t of terms) {
      const i = d.hay.indexOf(t);
      if (i < 0) {
        all = false;
        break;
      }
      s += d.a.title.toLowerCase().indexOf(t) >= 0 ? 3 : 1;
    }
    if (all) scored.push([s, d.a]);
  }
  return scored.sort(
    (x, y) => y[0] - x[0] || (x[1].publishDate < y[1].publishDate ? 1 : -1)
  ).slice(0, limit).map((x) => x[1]);
}
const BK_CSS = `
.bk{--night:#F5F0E6;--night2:#FFFFFF;--surface:#FFFFFF;--glass:rgba(255,255,255,.72);--line:rgba(13,22,38,.10);--line2:rgba(13,22,38,.18);
 --ink:#0D1626;--body:#3E4A5C;--soft:#3E4A5C;--muted:#55606F;--lime:#1553D6;--lime-ink:#FFFFFF;--blue:#6A4FD8;--sky:#1553D6;--or:#C2551A;
 --serif:"Instrument Serif",Georgia,"Times New Roman",serif;--sans:Geist,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif;--mono:"Geist Mono",ui-monospace,SFMono-Regular,Menlo,monospace;
 position:relative;width:100%;color:var(--ink);font-family:var(--sans);font-size:17px;line-height:1.6;-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;text-rendering:optimizeLegibility}
.bk *{box-sizing:border-box}
:where(.bk) :is(h1,h2,h3,h4,p,ul,ol,li,figure,blockquote,dl,dd,details,summary){margin:0;padding:0}
:where(.bk) :is(ul,ol){list-style:none}
:where(.bk) a{color:inherit;text-decoration:none;-webkit-tap-highlight-color:transparent}
.bk a:focus-visible,.bk button:focus-visible,.bk summary:focus-visible,.bk input:focus-visible{outline:2px solid var(--lime);outline-offset:3px;border-radius:6px}
:where(.bk) button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
.bk img{max-width:100%;display:block}
.bk-ic{width:18px;height:18px;flex:none;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.bk-arr{transition:transform .25s cubic-bezier(.16,1,.3,1)}
.bk-mark{width:28px;height:24px;flex:none}
.bk-wrap{position:relative;z-index:1;width:100%;max-width:1240px;margin:0 auto;padding:0 40px}

.bk-kicker{display:inline-flex;align-items:center;flex-wrap:wrap;gap:8px;font-family:var(--mono);font-size:11.5px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:var(--sky)}
.bk-kicker i{width:7px;height:7px;border-radius:50%;flex:none;box-shadow:0 0 10px currentColor}
.bk-kicker-series{color:var(--muted);letter-spacing:.1em}
.bk-kicker-series::before{content:"/";margin-right:8px;color:var(--line2)}
.bk-meta{display:flex;flex-wrap:wrap;align-items:center;gap:4px 14px;font-family:var(--mono);font-size:12px;letter-spacing:.04em;color:var(--muted)}
.bk-meta>*+*::before{content:"";display:inline-block;width:3px;height:3px;border-radius:50%;background:var(--muted);opacity:.6;margin-right:14px;vertical-align:middle;transform:translateY(-1px)}

/* buttons */
.bk-btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:0 26px;border-radius:999px;font-size:15.5px;font-weight:600;line-height:1.2;text-align:center;
 transition:background-color .2s,border-color .2s,transform .2s,box-shadow .3s}
.bk-btn:hover .bk-arr,.bk-textlink:hover .bk-arr{transform:translateX(3px)}
.bk-btn-p{background:var(--lime);color:var(--lime-ink)}
.bk-btn-p:hover{background:#2E6BE6;transform:translateY(-1px);box-shadow:0 16px 38px -14px rgba(21,83,214,.65)}
.bk-btn-g{border:1px solid rgba(13,22,38,.24);color:var(--ink);background:rgba(13,22,38,.03);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.bk-btn-g:hover{border-color:rgba(13,22,38,.6);box-shadow:0 0 30px -10px rgba(21,83,214,.5)}
.bk-textlink{display:inline-flex;align-items:center;gap:8px;min-height:44px;font-size:15px;font-weight:500;color:var(--sky);transition:color .2s,text-shadow .3s}
.bk-textlink:hover{color:var(--ink);text-shadow:0 0 18px rgba(21,83,214,.5)}

/* chips */
.bk-chips{position:relative;max-width:100%}
.bk-chips ul{display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:none;padding:2px 2px 4px;-webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 36px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 36px),transparent)}
.bk-chips ul::-webkit-scrollbar{display:none}
.bk-chips li{flex:none;scroll-snap-align:start}
.bk-chips li:last-child{padding-right:28px}
.bk-chip{display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:0 16px;border-radius:999px;border:1px solid var(--line2);background:rgba(255,255,255,.6);
 backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);font-size:14px;font-weight:500;color:#3E4A5C;white-space:nowrap;transition:color .2s,border-color .2s,box-shadow .3s,background .2s}
.bk-chip i{width:7px;height:7px;border-radius:50%;background:var(--acc,var(--sky))}
.bk-chip:hover{color:var(--ink);border-color:rgba(13,22,38,.4);box-shadow:0 0 22px -8px var(--acc,rgba(21,83,214,.6))}
.bk-chip.on{color:var(--ink);border-color:var(--acc,var(--lime));background:rgba(13,22,38,.06);box-shadow:inset 0 0 0 1px var(--acc,var(--lime))}

/* cards */
.bk-card{position:relative;min-width:0}
.bk-card-a{display:flex;flex-direction:column;gap:18px;height:100%;color:var(--ink)}
.bk-card-media{position:relative;border-radius:18px;overflow:hidden;border:1px solid var(--line);box-shadow:0 30px 60px -40px rgba(13,22,38,.18);transform:translateZ(0)}
.bk-card-media .cv{transition:transform .7s cubic-bezier(.16,1,.3,1)}
.bk-card-a:hover .bk-card-media .cv{transform:scale(1.035)}
.bk-card-media::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;box-shadow:inset 0 1px 0 rgba(255,255,255,.08);transition:box-shadow .4s}
.bk-card-a:hover .bk-card-media::after{box-shadow:inset 0 1px 0 rgba(255,255,255,.12),inset 0 0 0 1px color-mix(in srgb,var(--acc) 55%,transparent)}
.bk-card-body{display:grid;gap:10px;align-content:start}
.bk-card-t{font-family:var(--serif);font-weight:400;font-size:26px;line-height:1.1;letter-spacing:-.01em;text-wrap:balance;color:var(--ink)}
.bk-card-t span{background:linear-gradient(currentColor,currentColor) 0 100%/0 1px no-repeat;transition:background-size .45s cubic-bezier(.16,1,.3,1);padding-bottom:2px}
.bk-card-a:hover .bk-card-t span{background-size:100% 1px}
.bk-card-d{font-size:15.5px;line-height:1.55;color:var(--soft);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.bk-card--lead .bk-card-t{font-size:clamp(34px,4.2vw,56px);line-height:1.02;letter-spacing:-.02em}
.bk-card--lead .bk-card-d{font-size:18px;-webkit-line-clamp:4;max-width:60ch}
.bk-card--row .bk-card-a{display:grid;grid-template-columns:minmax(0,1fr) 220px;gap:28px;align-items:start;padding:26px 0;border-top:1px solid var(--line)}
.bk-card--row .bk-card-media{grid-column:2;grid-row:1;border-radius:14px}
.bk-card--row .bk-card-body{grid-column:1;grid-row:1}
.bk-card--row .bk-card-t{font-size:28px}
.bk-card--row .bk-card-d{-webkit-line-clamp:2}
.bk-card--mini .bk-card-a,.bk-card--num .bk-card-a{gap:8px;padding:18px 0;border-top:1px solid var(--line)}
.bk-card--mini .bk-card-t,.bk-card--num .bk-card-t{font-size:22px;line-height:1.15}
.bk-card--num .bk-card-a{display:grid;grid-template-columns:44px minmax(0,1fr);gap:4px 12px}
.bk-card-n{font-family:var(--serif);font-size:30px;line-height:1;color:var(--muted)}
.bk-card--num .bk-card-a:hover .bk-card-n{color:var(--lime)}

/* category end CTA */
.bk-cta{position:relative;overflow:hidden;border-radius:28px;border:1px solid var(--line2);background:var(--night2);isolation:isolate;
 box-shadow:0 50px 100px -60px rgba(13,22,38,.19),inset 0 1px 0 rgba(255,255,255,.06)}
.bk-cta::before{content:"";position:absolute;inset:0;z-index:1;border-radius:inherit;padding:1px;pointer-events:none;
 background:linear-gradient(135deg,color-mix(in srgb,var(--acc) 70%,transparent),transparent 35%,transparent 65%,rgba(21,83,214,.35));
 -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.bk-cta-art{position:absolute;inset:0;z-index:0;opacity:.85}
.bk-cta-art .cv{height:100%;aspect-ratio:auto!important}
.bk-cta-art::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(245,240,230,.94) 0%,rgba(245,240,230,.78) 45%,rgba(245,240,230,.25) 100%)}
.bk-cta-in{position:relative;z-index:2;display:grid;gap:16px;max-width:620px;padding:clamp(28px,5vw,56px)}
.bk-cta-k{display:inline-flex;align-items:center;gap:10px;font-family:var(--mono);font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--acc)}
.bk-cta-mark{width:24px;height:20px}
.bk-cta-t{font-family:var(--serif);font-size:clamp(34px,4.4vw,52px);line-height:1.02;letter-spacing:-.02em;text-wrap:balance}
.bk-cta-b{font-size:17px;line-height:1.6;color:#3E4A5C;font-weight:300;max-width:52ch}
.bk-cta-row{display:flex;flex-wrap:wrap;align-items:center;gap:12px 22px;margin-top:6px}
.bk-cta-note{font-family:var(--mono);font-size:11.5px;color:var(--muted);letter-spacing:.04em}
.bk-cta.soft .bk-cta-art{opacity:.6}
.bk-cta.compact .bk-cta-in{padding:28px}
.bk-cta.compact .bk-cta-t{font-size:30px}
.bk-cta.compact .bk-cta-b{font-size:15px}
.bk-cta.compact .bk-btn{min-height:46px;padding:0 20px;font-size:14.5px}

/* share */
.bk-share{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
.bk-share-l{font-family:var(--mono);font-size:11.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-right:4px}
.bk-share-b{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:40px;min-width:40px;padding:0 14px;border-radius:999px;border:1px solid var(--line2);
 font-size:13.5px;color:#3E4A5C;background:rgba(255,255,255,.5);transition:color .2s,border-color .2s,box-shadow .3s}
.bk-share-b.ic{padding:0}
.bk-share-b .bk-ic{width:16px;height:16px}
.bk-share-b:hover{color:var(--ink);border-color:rgba(21,83,214,.5);box-shadow:0 0 22px -8px rgba(21,83,214,.6)}

/* author */
.bk-author{display:grid;grid-template-columns:72px minmax(0,1fr);gap:20px;align-items:start;padding:28px;border-radius:22px;border:1px solid var(--line);background:linear-gradient(180deg,rgba(255,255,255,.7),rgba(255,255,255,.7))}
.bk-author-img{width:72px;height:72px;border-radius:50%;object-fit:cover;border:1px solid var(--line2)}
.bk-author-mark{width:72px;height:60px}
.bk-author-n{font-family:var(--serif);font-size:26px;line-height:1.1}
.bk-author-d{margin-top:8px;font-size:15px;line-height:1.6;color:var(--soft)}
.bk-author-l{display:flex;flex-wrap:wrap;gap:6px 18px;margin-top:12px;font-size:14px}
.bk-author-l a{color:var(--sky);text-decoration:underline;text-decoration-color:rgba(21,83,214,.4);text-underline-offset:4px}
.bk-author-l a:hover{color:var(--ink);text-decoration-color:var(--ink)}

/* pager */
.bk-more{display:flex;justify-content:center;margin-top:36px}
.bk-count{font-family:var(--mono);font-size:12px;color:var(--muted);letter-spacing:.06em;text-align:center;margin-top:12px}

@container (max-width:760px){
 .bk-card--row .bk-card-a{grid-template-columns:minmax(0,1fr) 112px;gap:16px;padding:20px 0}
 .bk-card--row .bk-card-t{font-size:21px}
 .bk-card--row .bk-card-d{display:none}
 .bk-card-t{font-size:23px}
 .bk-author{grid-template-columns:56px minmax(0,1fr);padding:22px;gap:16px}
 .bk-author-img{width:56px;height:56px}
 .bk-cta-art::after{background:linear-gradient(180deg,rgba(245,240,230,.55) 0%,rgba(245,240,230,.88) 45%,rgba(245,240,230,.96) 100%)}
 .bk-cta-in{padding:30px 22px 32px}
 .bk-cta .bk-btn{width:100%}
}
@media (max-width:640px){.bk-wrap{padding:0 20px}}
@media (min-width:641px) and (max-width:1023px){.bk-wrap{padding:0 32px}}
@media (prefers-reduced-motion: reduce){.bk *{transition:none!important;animation:none!important}}
`;
function Archive({ list, pattern, kicker, title, id }) {
  if (!list.length) return null;
  return <nav className="bk-archive" aria-labelledby={id}>
            <p className="bk-archive-k">{kicker}</p>
            <h2 className="bk-archive-t" id={id}>
                {title}
            </h2>
            <ol>
                {list.map((a) => <li key={a.slug}>
                        <a href={articleHref(a, pattern)}>{a.title}</a>
                        {a.publishDate ? <time dateTime={shownDay(a.slug, a.publishDate)}>
                                {formatDate(shownDay(a.slug, a.publishDate))}
                            </time> : null}
                    </li>)}
            </ol>
        </nav>;
}

/**
 * CATEGORY PAGE
 *
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 3000
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function CategoryPage(props) {
  const {
    category = "revenue-architecture",
    articles = "[]",
    intro = "",
    urlPattern = "/:slug",
    pageSize = 12,
    starfield: starfield2 = true,
    showFuture = false
  } = props;
  const still = useStill();
  const isStatic = useIsStaticRenderer();
  const cat = getCategory(category);
  const all = useMemo(() => {
    const own = parseArticles(articles);
    return own.length ? own : parseArticles(ARTICLES);
  }, [articles]);
  const mine = useMemo(
    () => (showFuture ? all : published(all)).filter(
      (a) => a.category === cat.id
    ),
    [all, showFuture, cat.id]
  );
  const tags = useMemo(() => {
    const m = /* @__PURE__ */ new Map();
    for (const a of mine)
      for (const t of a.tags || []) m.set(t, (m.get(t) || 0) + 1);
    return [...m.entries()].filter(([, n3]) => n3 > 1).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([t]) => t);
  }, [mine]);
  const series = useMemo(
    () => [...new Set(mine.map((a) => a.series).filter(Boolean))],
    [mine]
  );
  const [tag, setTag] = useState("");
  const [order, setOrder] = useState("new");
  const [q, setQ] = useState("");
  const [n2, setN] = useState(pageSize);
  const list = useMemo(() => {
    let l = mine;
    if (tag)
      l = l.filter(
        (a) => (a.tags || []).indexOf(tag) >= 0 || a.series === tag
      );
    const qq = q.trim().toLowerCase();
    if (qq.length > 1)
      l = l.filter(
        (a) => (a.title + " " + a.dek + " " + (a.tags || []).join(" ")).toLowerCase().indexOf(qq) >= 0
      );
    if (order === "old") l = [...l].reverse();
    return l;
  }, [mine, tag, q, order]);
  const filtered = !!(tag || q.trim().length > 1 || order === "old");
  const lead = !filtered ? list[0] : null;
  const rest = lead ? list.slice(1) : list;
  const shown = Math.min(n2, rest.length);
  const reset = () => startTransition(() => setN(pageSize));
  return <div
    className="bk cp"
    data-still={still ? "true" : "false"}
    style={{ ["--acc"]: cat.accent, ...props.style }}
  >
            <style>{FONT_IMPORT + BK_CSS + COVER_CSS + CP_CSS + LIGHT_CSS}</style>
            {starfield2 && !isStatic && !MORNING ? <StarCanvas sticky density={0.8} /> : null}

            <header className="cp-head">
                <div className="cp-art" aria-hidden="true">
                    <CoverBox
    slug={"section-" + cat.id}
    category={cat.id}
    motif={cat.motif}
    accent={cat.accentName === "lime" || cat.accentName === "jade" ? "lime" : cat.accentName === "orange" || cat.accentName === "honey" ? "orange" : "blue"}
    size="banner"
    detail="full"
    animate
  />
                </div>
                <div className="bk-wrap cp-head-in">
                    <nav className="cp-crumbs" aria-label="Breadcrumb">
                        <a href="/">Ekai Stone</a>
                        <span aria-hidden="true">/</span>
                        <span aria-current="page">{cat.name}</span>
                    </nav>
                    <p className="cp-k">
                        <i />
                        {cat.column || "Section"}
                    </p>
                    <h1 className="cp-t">{cat.name}</h1>
                    <p className="cp-i">{intro || cat.intro}</p>
                    <p className="bk-meta cp-meta">
                        <span>
                            {mine.length}{" "}
                            {mine.length === 1 ? "essay" : "essays"}
                        </span>
                        {mine[0] ? <span>
                                Latest{" "}
                                {formatDate(
    shownDay(mine[0].slug, mine[0].publishDate)
  )}
                            </span> : null}
                        <span>By Ekai Stone</span>
                    </p>
                </div>
            </header>

            <div className="cp-chipbar">
                <div className="bk-wrap">
                    <SectionChips active={cat.id} allLabel="Front page" />
                </div>
            </div>

            <main className="bk-wrap cp-main">
                {cat.story ? <section className="cp-story" aria-labelledby="cp-story-h">
                        <div className="cp-story-in">
                            <p className="cp-k">
                                <i />
                                {cat.story.kicker}
                            </p>
                            <h2 className="cp-story-t" id="cp-story-h">
                                {cat.story.title}
                            </h2>
                            <div className="cp-story-b">
                                {cat.story.paragraphs.map((p, i) => <p
    key={i}
    className={i === 0 ? "lede" : void 0}
  >
                                        {p}
                                    </p>)}
                            </div>
                        </div>
                        <figure className="cp-story-q">
                            <Mark className="cp-story-mark" />
                            <blockquote>
                                {cat.story.quote.lines.map((l, i) => <p
    key={i}
    className={i === cat.story.quote.lines.length - 1 ? "hit" : void 0}
  >
                                        “{l}”
                                    </p>)}
                            </blockquote>
                            <figcaption>{cat.story.quote.cite}</figcaption>
                        </figure>
                        <div className="cp-story-after">
                            {cat.story.after.map((p, i) => <p key={i}>{p}</p>)}
                            <p className="cp-story-sign">Keep building. Ekai</p>
                            <a
    className="bk-btn bk-btn-g cp-story-cta"
    href={blogHref(cat.story.link.href, urlPattern)}
  >
                                {cat.story.link.label}
                                <Arrow />
                            </a>
                            {cat.disclaimer ? <p className="cp-story-disc">
                                    {cat.disclaimer.line}
                                </p> : null}
                        </div>
                    </section> : null}
                <div
    className="cp-filters"
    role="group"
    aria-label="Filter this section"
  >
                    <div className="cp-tags">
                        <button
    type="button"
    className={"bk-chip" + (!tag ? " on" : "")}
    aria-pressed={!tag}
    onClick={() => startTransition(() => (setTag(""), reset()))}
  >
                            All
                        </button>
                        {series.map((s) => <button
    key={s}
    type="button"
    className={"bk-chip" + (tag === s ? " on" : "")}
    aria-pressed={tag === s}
    onClick={() => startTransition(
      () => (setTag(tag === s ? "" : s), reset())
    )}
  >
                                {s}
                            </button>)}
                        {tags.map((t) => <button
    key={t}
    type="button"
    className={"bk-chip" + (tag === t ? " on" : "")}
    aria-pressed={tag === t}
    onClick={() => startTransition(
      () => (setTag(tag === t ? "" : t), reset())
    )}
  >
                                {t}
                            </button>)}
                    </div>
                    <div className="cp-tools">
                        <label className="cp-q">
                            <IconSearch />
                            <span className="cp-sr">Filter {cat.name}</span>
                            <input
    type="search"
    value={q}
    placeholder={"Filter " + cat.short}
    onChange={(e) => {
      const v = e.target.value;
      startTransition(() => (setQ(v), reset()));
    }}
  />
                        </label>
                        <div
    className="cp-sort"
    role="radiogroup"
    aria-label="Sort"
  >
                            <button
    type="button"
    role="radio"
    aria-checked={order === "new"}
    className={order === "new" ? "on" : ""}
    onClick={() => startTransition(() => setOrder("new"))}
  >
                                Newest
                            </button>
                            <button
    type="button"
    role="radio"
    aria-checked={order === "old"}
    className={order === "old" ? "on" : ""}
    onClick={() => startTransition(() => setOrder("old"))}
  >
                                Oldest
                            </button>
                        </div>
                    </div>
                </div>

                {lead ? <section
    className="cp-lead"
    aria-label="Latest in this section"
  >
                        <Card
    a={lead}
    variant="lead"
    pattern={urlPattern}
    lazy={false}
    headingLevel={2}
  />
                    </section> : null}

                {rest.length ? <section
    className="cp-grid"
    aria-label={cat.name + " essays"}
  >
                        {rest.slice(0, shown).map((a) => <Card
    key={a.slug}
    a={a}
    variant="std"
    pattern={urlPattern}
  />)}
                    </section> : !lead ? <p className="cp-empty">
                        {mine.length ? "Nothing matches that filter." : "The first essays in this section land soon."}
                    </p> : null}
                {shown < rest.length ? <div className="bk-more">
                        <button
    type="button"
    className="bk-btn bk-btn-g"
    onClick={() => startTransition(() => setN((x) => x + pageSize))}
  >
                            Load more
                        </button>
                    </div> : null}
                {rest.length ? <p className="bk-count">
                        Showing {shown + (lead ? 1 : 0)} of {list.length}
                    </p> : null}

                <Archive
    list={mine}
    pattern={urlPattern}
    kicker="The full archive"
    title={"Every essay in " + cat.name}
    id="cp-arch"
  />

                <section className="cp-end" aria-label="Next step">
                    <CategoryCTA
    cat={cat}
    pattern={urlPattern}
    exclude={[cat.path]}
  />
                </section>

                <nav className="cp-other" aria-label="Other sections">
                    <p className="cp-k">
                        <i />
                        More sections
                    </p>
                    <ul>
                        {CATEGORIES.filter((c) => c.id !== cat.id).map((c) => <li key={c.id}>
                                <a
    href={c.path}
    style={{ ["--acc"]: c.accent }}
  >
                                    <span className="cp-other-t">{c.name}</span>
                                    <span className="cp-other-i">
                                        {c.intro}
                                    </span>
                                </a>
                            </li>)}
                    </ul>
                </nav>
            </main>
        </div>;
}
addPropertyControls(CategoryPage, {
  category: {
    type: ControlType.Enum,
    title: "Category",
    options: CATEGORIES.map((c) => c.id),
    optionTitles: CATEGORIES.map((c) => c.name),
    defaultValue: "revenue-architecture"
  },
  articles: {
    type: ControlType.String,
    title: "Articles (JSON)",
    displayTextArea: true,
    description: "Leave empty to use the ArticlesData code file. Paste blog/data/articles.summary.json only to override."
  },
  intro: {
    type: ControlType.String,
    title: "Intro override",
    displayTextArea: true
  },
  urlPattern: {
    type: ControlType.String,
    title: "URL pattern",
    defaultValue: "/:slug"
  },
  pageSize: {
    type: ControlType.Number,
    title: "Page size",
    defaultValue: 12,
    min: 3,
    max: 48,
    step: 1
  },
  starfield: {
    type: ControlType.Boolean,
    title: "Starfield",
    defaultValue: true
  },
  showFuture: {
    type: ControlType.Boolean,
    title: "Show future dated",
    defaultValue: false
  }
});
const CP_CSS = `
.cp{background:#F5F0E6;overflow-x:clip;container-type:inline-size;padding-bottom:64px}
.cp-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.cp-head{position:relative;z-index:1;overflow:hidden;border-bottom:1px solid var(--line)}
.cp-art{position:absolute;inset:0;z-index:0}
.cp-art .cv{height:100%;aspect-ratio:auto!important}
.cp-art::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(245,240,230,.94) 0%,rgba(245,240,230,.72) 50%,rgba(245,240,230,.2) 100%),linear-gradient(0deg,#F5F0E6 0%,rgba(245,240,230,0) 40%)}
.cp-head-in{position:relative;z-index:1;padding-top:clamp(36px,6vw,80px);padding-bottom:clamp(40px,6vw,84px)}
.cp-crumbs{display:flex;gap:10px;align-items:center;font-family:var(--mono);font-size:12px;letter-spacing:.06em;color:var(--muted);margin-bottom:30px}
.cp-crumbs a:hover{color:var(--ink)}
.cp-k{display:inline-flex;align-items:center;gap:10px;font-family:var(--mono);font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--acc)}
.cp-k i{width:8px;height:8px;border-radius:50%;background:var(--acc);box-shadow:0 0 12px var(--acc)}
.cp-t{margin-top:14px;font-family:var(--serif);font-weight:400;font-size:clamp(56px,9vw,128px);line-height:.9;letter-spacing:-.03em;max-width:12ch;text-wrap:balance}
.cp-i{margin-top:22px;max-width:52ch;font-size:clamp(17px,1.7vw,21px);line-height:1.55;color:#3E4A5C;font-weight:300}
.cp-meta{margin-top:24px}
.cp-chipbar{position:sticky;top:64px;z-index:4;padding:10px 0;background:linear-gradient(180deg,rgba(245,240,230,.92),rgba(245,240,230,.78));backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom:1px solid var(--line)}
.cp-main{padding-top:36px}
.cp-filters{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px 24px;margin-bottom:40px}
.cp-tags{display:flex;flex-wrap:wrap;gap:8px}
.cp-tags .bk-chip{min-height:36px;padding:0 14px;font-size:13.5px}
.cp-tools{display:flex;align-items:center;gap:10px}
.cp-q{display:flex;align-items:center;gap:8px;height:42px;padding:0 14px;border-radius:999px;border:1px solid var(--line2);background:rgba(255,255,255,.6);color:var(--muted)}
.cp-q:focus-within{border-color:rgba(21,83,214,.55)}
.cp-q input{width:160px;background:none;border:0;outline:none;color:var(--ink);font:inherit;font-size:16px}
.cp-sort{display:flex;padding:3px;border-radius:999px;border:1px solid var(--line2);background:rgba(255,255,255,.6)}
.cp-sort button{min-height:36px;padding:0 14px;border-radius:999px;font-size:13.5px;color:var(--soft);transition:background .2s,color .2s}
.cp-sort button.on{background:rgba(13,22,38,.1);color:var(--ink)}
.cp-lead{margin-bottom:64px}
.cp-lead .bk-card-a{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:36px;align-items:center}
.cp-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:44px 28px}
.cp-empty{padding:60px 0;text-align:center;font-family:var(--serif);font-size:28px;color:var(--soft)}
.cp-end{margin-top:clamp(72px,9vw,120px)}
.cp-other{margin-top:72px}
.cp-other ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(196px,1fr));gap:12px;margin-top:16px}
.cp-other a{display:grid;gap:6px;height:100%;padding:20px;border-radius:18px;border:1px solid var(--line);background:rgba(255,255,255,.55);transition:border-color .25s,box-shadow .3s}
.cp-other a:hover{border-color:var(--acc);box-shadow:0 0 30px -12px var(--acc)}
.cp-other-t{font-family:var(--serif);font-size:24px;line-height:1.1}
.cp-other-i{font-size:14px;line-height:1.5;color:var(--muted)}
/* why this section exists */
.cp-story{position:relative;display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:28px 56px;margin:8px 0 72px;padding:clamp(28px,4.5vw,60px);border-radius:30px;overflow:hidden;isolation:isolate;
 border:1px solid var(--line2);background:radial-gradient(640px 420px at 100% 0%,color-mix(in srgb,var(--acc) 14%,transparent),transparent 65%),radial-gradient(520px 380px at 0% 100%,rgba(21,83,214,.08),transparent 65%),rgba(255,255,255,.86);
 box-shadow:0 60px 120px -70px rgba(13,22,38,.19),inset 0 1px 0 rgba(255,255,255,.06)}
.cp-story::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;pointer-events:none;
 background:linear-gradient(135deg,color-mix(in srgb,var(--acc) 70%,transparent),transparent 35%,transparent 70%,rgba(21,83,214,.45));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.cp-story-in{grid-column:1;grid-row:1}
.cp-story-t{margin-top:14px;font-family:var(--serif);font-weight:400;font-size:clamp(38px,4.6vw,60px);line-height:1;letter-spacing:-.02em;text-wrap:balance}
.cp-story-b,.cp-story-after{display:grid;gap:14px;margin-top:22px;font-size:17.5px;line-height:1.72;color:var(--body);max-width:60ch}
.cp-story-b .lede{font-size:19px;color:var(--ink)}
.cp-story-q{grid-column:2;grid-row:1 / span 2;align-self:center;position:relative;padding:34px 30px;border-radius:24px;border:1px solid color-mix(in srgb,var(--acc) 35%,transparent);
 background:linear-gradient(160deg,color-mix(in srgb,var(--acc) 10%,transparent),rgba(245,240,230,.7) 60%);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
.cp-story-mark{width:32px;height:28px;margin-bottom:18px}
.cp-story-q blockquote{display:grid;gap:18px;font-family:var(--serif);font-size:clamp(26px,2.6vw,34px);line-height:1.15;color:var(--soft);text-wrap:balance}
.cp-story-q blockquote .hit{font-size:1.25em;color:var(--ink);background:linear-gradient(120deg,#0D1626 20%,var(--acc) 60%,var(--lime));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.cp-story-q figcaption{margin-top:20px;font-family:var(--mono);font-size:12px;letter-spacing:.16em;text-transform:uppercase;color:var(--acc)}
.cp-story-q figcaption::before{content:"";display:inline-block;width:26px;height:1px;margin-right:12px;vertical-align:middle;background:var(--acc)}
.cp-story-after{grid-column:1;grid-row:2;margin-top:0}
.cp-story-sign{font-family:var(--serif);font-size:26px;font-style:italic;color:var(--sky)}
.cp-story-cta{justify-self:start;margin-top:6px}
.cp-story-disc{margin-top:6px;padding-top:14px;border-top:1px solid var(--line);font-family:var(--mono);font-size:11.5px;line-height:1.6;letter-spacing:.02em;color:var(--muted)}
@container (max-width:1023px){
 .cp-story{grid-template-columns:1fr}
 .cp-story-q{grid-column:1;grid-row:2}
 .cp-story-after{grid-row:3}
 .cp-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 .cp-lead .bk-card-a{grid-template-columns:1fr;gap:20px}
 .cp-other ul{grid-template-columns:repeat(2,minmax(0,1fr))}
}
@container (max-width:640px){
 .cp-grid{grid-template-columns:1fr;gap:36px}
 .cp-art::after{background:linear-gradient(180deg,rgba(245,240,230,.55),rgba(245,240,230,.9) 60%,#F5F0E6)}
 .cp-t{font-size:clamp(48px,14vw,72px)}
 .cp-tools{width:100%}
 .cp-q{flex:1}
 .cp-q input{width:100%}
 .cp-tags{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;margin:0 -20px;padding:0 20px}
 .cp-tags::-webkit-scrollbar{display:none}
 .cp-tags .bk-chip{flex:none}
 .cp-other ul{grid-template-columns:1fr}
 .cp-story{margin-bottom:56px;padding:26px 20px 28px;border-radius:22px}
 .cp-story-b,.cp-story-after{font-size:16.5px}
 .cp-story-b .lede{font-size:17.5px}
 .cp-story-q{padding:26px 22px}
 .cp-story-cta{width:100%}
}
`;
const LIGHT_CSS = `
/* 2026-12-10 (Zeus): Morning theme, same colors and hero gradient as the ekaistone.com home page. */
.bk{background:radial-gradient(900px 520px at 85% 0%,rgba(30,107,255,.18),rgba(0,0,0,0) 60%) no-repeat,linear-gradient(180deg,#D9E9FF 0%,#EAF2FF 55%,#F5F0E6 100%) 0 0/100% 900px no-repeat,#F5F0E6!important}
.bk ::selection{background:rgba(21,83,214,.16)}
.bk-card-media{box-shadow:0 24px 50px -36px rgba(13,22,38,.45)}
.bk-cta{background:#FFFFFF;box-shadow:0 30px 70px -50px rgba(13,22,38,.35)}
.bk-cta-art{display:none}
.bk-cta-b{color:var(--body)}
.bk-btn-p:hover{background:#2E6BE6;box-shadow:0 16px 38px -16px rgba(21,83,214,.55)}
.bk-chip{background:rgba(255,255,255,.8)}
.bk-chip.on{background:#FFFFFF}
.bk-author{background:#FFFFFF}

/* full archive: every essay as a plain link, so search engines reach all of them (2026-12-10) */
.bk-archive{margin-top:clamp(56px,7vw,88px);padding-top:28px;border-top:1px solid var(--line)}
.bk-archive-k{display:inline-flex;align-items:center;gap:10px;font-family:var(--mono);font-size:11.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--sky)}
.bk-archive-t{margin-top:10px;font-family:var(--serif);font-weight:400;font-size:clamp(32px,3.6vw,44px);line-height:1;letter-spacing:-.015em;color:var(--ink)}
.bk-archive ol{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 40px;margin-top:22px}
.bk-archive li{display:flex;justify-content:space-between;align-items:baseline;gap:16px;padding:11px 0;border-top:1px solid var(--line)}
.bk-archive li a{font-size:15.5px;line-height:1.4;color:var(--ink);text-decoration:underline;text-decoration-color:rgba(13,22,38,.18);text-underline-offset:4px;transition:color .2s,text-decoration-color .2s}
.bk-archive li a:hover{color:#1553D6;text-decoration-color:#1553D6}
.bk-archive time{flex:none;font-family:var(--mono);font-size:11.5px;color:var(--muted);white-space:nowrap}
@container (max-width:760px){.bk-archive ol{grid-template-columns:minmax(0,1fr)}}

.cp-art{display:none}
.cp-chipbar{background:linear-gradient(180deg,rgba(245,240,230,.94),rgba(245,240,230,.86))}
`;
