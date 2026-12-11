// ArticleRenderer for ekaistone.blog, 2026-12-10 (Zeus): Morning theme rebuild. This file is a compact build (comments and types stripped by esbuild) of the readable
// source in Seven_Star_Build/blog/framer_2026-12-10/ArticleRenderer.tsx (edit that, then rebuild). Restore copy of the version before
// this change: Seven_Star_Build/blog/restore_2026-12-10/ArticleRenderer.tsx.
import {
  createElement as h,
  useEffect,
  useMemo,
  useRef,
  useState,
  startTransition,
  Fragment as Frag
} from "react";
import { addPropertyControls, ControlType, useIsStaticRenderer } from "framer";
import { useReducedMotion } from "framer-motion";
import { createPortal } from "react-dom";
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
  const person = {
    "@type": "Person",
    "@id": MAIN_URL + "/#person",
    name: AUTHOR,
    url: MAIN_URL + "/about"
  };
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
      publisher: { "@id": MAIN_URL + "/#person" },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      url,
      isPartOf: { "@type": "Blog", "@id": site + "/#blog", name: "Ekai Stone Blog", url: site + "/" },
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
const PORTRAIT = "https://ekaionjupiter.github.io/ekaistone-site-assets/people/ekai-author-r47c-1x1.webp";
const OLD_PORTRAIT = "https://framerusercontent.com/images/JSANCOTrDBBxcxi3eYOrfmP9z0.png";
function AuthorBox({ portrait = PORTRAIT }) {
  const about = MAIN_URL + "/about";
  return <section className="bk-author" aria-label="About the author">
            <a className="bk-author-ph" href={about} aria-label="About Ekai Stone">
                {portrait ? <img
    className="bk-author-img"
    src={portrait}
    alt="Ekai Stone"
    width={72}
    height={72}
    loading="lazy"
    decoding="async"
  /> : <Mark className="bk-author-mark" />}
            </a>
            <div>
                <p className="bk-author-n">
                    <a href={about}>{AUTHOR}</a>
                </p>
                <p className="bk-author-d">
                    17 years in business for myself. 14 years running Meta ads,
                    since 2012. Ad director for three 8 figure brands and one 9
                    figure brand. I build revenue systems that owners keep and
                    run.
                </p>
                <p className="bk-author-l">
                    <a href={about}>About Ekai</a>
                    <a href={MAIN_URL + "/results-reviews"}>Results</a>
                    <a href={MAIN_URL}>ekaistone.com</a>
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
function linkClass(href) {
  if (isMainSite(href)) return "ar-a ar-a--main";
  if (isExternal(href)) return "ar-a ar-a--ext";
  return "ar-a ar-a--blog";
}
function plainBody(blocks) {
  const out = [];
  const walk = (bs) => {
    for (const b of bs) {
      if (b.t === "p" || b.t === "h2" || b.t === "h3" || b.t === "h4")
        out.push(plainText(b.c));
      else if (b.t === "ul" || b.t === "ol")
        b.items.forEach((it) => out.push(plainText(it)));
      else if (b.t === "bq" || b.t === "dir") walk(b.children);
    }
  };
  walk(blocks);
  return out.join(" ");
}
function Inl({ c, ctx }) {
  return c.map((n2, i) => {
    switch (n2.t) {
      case "text":
        return n2.v;
      case "b":
        return <strong key={i}>{Inl({ c: n2.c, ctx })}</strong>;
      case "i":
        return <em key={i}>{Inl({ c: n2.c, ctx })}</em>;
      case "mark":
        return <span key={i} className="ar-frame">
                        {Inl({ c: n2.c, ctx })}
                    </span>;
      case "code":
        return <code key={i}>{n2.v}</code>;
      case "br":
        return <br key={i} />;
      case "a": {
        const ext = isExternal(n2.href);
        const href = ext ? n2.href : blogHref(n2.href, ctx.pattern);
        return <a
          key={i}
          className={linkClass(href)}
          href={href}
          target={ext ? "_blank" : void 0}
          rel={ext ? "noopener noreferrer" : void 0}
        >
                        {Inl({ c: n2.c, ctx })}
                    </a>;
      }
      case "fn": {
        const k = ctx.fn[n2.id] = (ctx.fn[n2.id] || 0) + 1;
        const ok = ctx.srcIds.has(n2.id);
        return <sup key={i} className="ar-fn">
                        <a
          href={ok ? "#src-" + n2.id : void 0}
          id={"fnref-" + n2.id + "-" + k}
          aria-label={"Source " + n2.id}
        >
                            {n2.id}
                        </a>
                    </sup>;
      }
    }
    return null;
  });
}
function SourceLink({
  id,
  ctx,
  label
}) {
  if (!id) return null;
  const k = ctx.fn[id] = (ctx.fn[id] || 0) + 1;
  return <a
    className="ar-srclink"
    href={ctx.srcIds.has(id) ? "#src-" + id : void 0}
    id={"fnref-" + id + "-" + k}
  >
            {label || "Source " + id}
        </a>;
}
function Blocks({ blocks, ctx }) {
  return blocks.map((b, i) => <Frag key={i}>{BlockEl({ b, ctx })}</Frag>);
}
function listItems(b, ctx) {
  if (!b || b.t !== "ul" && b.t !== "ol") return null;
  return b.items.map((it, i) => <li key={i}>{Inl({ c: it, ctx })}</li>);
}
function BlockEl({ b, ctx }) {
  switch (b.t) {
    case "p": {
      const lede = !ctx.lede;
      ctx.lede = true;
      return <p className={lede ? "ar-p ar-lede" : "ar-p"}>
                    {Inl({ c: b.c, ctx })}
                </p>;
    }
    case "h2":
      return <h2 id={b.id} className="ar-h2">
                    {Inl({ c: b.c, ctx })}
                </h2>;
    case "h3":
      return <h3 id={b.id} className="ar-h3">
                    {Inl({ c: b.c, ctx })}
                </h3>;
    case "h4":
      return <h4 id={b.id} className="ar-h4">
                    {Inl({ c: b.c, ctx })}
                </h4>;
    case "ul":
      return <ul className="ar-ul">{listItems(b, ctx)}</ul>;
    case "ol":
      return <ol
        className="ar-ol"
        start={b.start !== 1 ? b.start : void 0}
      >
                    {listItems(b, ctx)}
                </ol>;
    case "bq":
      return <blockquote className="ar-bq">
                    {Blocks({ blocks: b.children, ctx })}
                </blockquote>;
    case "hr":
      return <div className="ar-hr" role="separator">
                    <Mark className="ar-hr-mark" />
                </div>;
    case "img":
      return <figure className="ar-fig">
                    <img
        src={b.src}
        alt={b.alt}
        loading="lazy"
        decoding="async"
      />
                    {b.title || b.alt ? <figcaption>{b.title || b.alt}</figcaption> : null}
                </figure>;
    case "code":
      return <pre className="ar-pre">
                    <code>{b.v}</code>
                </pre>;
    case "table":
      return <div
        className="ar-tablewrap"
        tabIndex={0}
        role="region"
        aria-label="Table"
      >
                    <table className="ar-table">
                        <thead>
                            <tr>
                                {b.head.map((hd, i) => <th
        key={i}
        style={{ textAlign: b.align[i] }}
      >
                                        {Inl({ c: hd, ctx })}
                                    </th>)}
                            </tr>
                        </thead>
                        <tbody>
                            {b.rows.map((r, i) => <tr key={i}>
                                    {r.map((c, j) => <td
        key={j}
        style={{
          textAlign: b.align[j]
        }}
      >
                                            {Inl({ c, ctx })}
                                        </td>)}
                                </tr>)}
                        </tbody>
                    </table>
                </div>;
    case "dir":
      return Directive({ b, ctx });
  }
  return null;
}
function Directive({
  b,
  ctx
}) {
  const a = b.attrs;
  switch (b.name) {
    case "tldr":
      return <aside
        className="ar-tldr"
        aria-label="TL;DR, the short version"
      >
                    <p className="ar-tldr-k">
                        <span className="ar-tldr-badge">TL;DR</span>
                        <span>The short version</span>
                    </p>
                    <div className="ar-tldr-b">
                        {Blocks({ blocks: b.children, ctx })}
                    </div>
                </aside>;
    case "callout": {
      const tone = ["lime", "orange", "blue"].indexOf(a.tone) >= 0 ? a.tone : "lime";
      return <aside
        className={"ar-callout t-" + tone}
        aria-label={a.title || "Note"}
      >
                    {a.title ? <p className="ar-callout-t">{a.title}</p> : null}
                    <div className="ar-callout-b">
                        {Blocks({ blocks: b.children, ctx })}
                    </div>
                </aside>;
    }
    case "stat":
      return <figure className="ar-stat">
                    <p className="ar-stat-v">{a.value}</p>
                    <figcaption>
                        <span className="ar-stat-l">{a.label}</span>
                        {b.children.length ? <span className="ar-stat-c">
                                {Blocks({ blocks: b.children, ctx })}
                            </span> : null}
                        {a.source ? SourceLink({
        id: a.source,
        ctx,
        label: "Source " + a.source
      }) : null}
                    </figcaption>
                </figure>;
    case "steps": {
      const list = b.children.find(
        (c) => c.t === "ol" || c.t === "ul"
      );
      const before = list ? b.children.slice(0, b.children.indexOf(list)) : b.children;
      const after = list ? b.children.slice(b.children.indexOf(list) + 1) : [];
      return <div className="ar-steps">
                    {a.title ? <p className="ar-steps-t">{a.title}</p> : null}
                    {Blocks({ blocks: before, ctx })}
                    {list ? <ol className="ar-steps-l">
                            {list.items.map((it, i) => <li key={i}>
                                    <span
        className="ar-steps-n"
        aria-hidden="true"
      >
                                        {String(i + 1).padStart(2, "0")}
                                    </span>
                                    <span className="ar-steps-x">
                                        {Inl({ c: it, ctx })}
                                    </span>
                                </li>)}
                        </ol> : null}
                    {Blocks({ blocks: after, ctx })}
                </div>;
    }
    case "compare": {
      const rows = b.lines.map((l) => l.trim()).filter((l) => /^[-*+]\s+/.test(l)).map((l) => {
        const s = l.replace(/^[-*+]\s+/, "");
        const k = s.indexOf(" | ") >= 0 ? s.indexOf(" | ") : s.indexOf("|");
        return k < 0 ? [s, ""] : [
          s.slice(0, k).trim(),
          s.slice(k + 1).replace(/^\|?\s*/, "").trim()
        ];
      });
      const L = a.left || "Before";
      const R = a.right || "After";
      return <div className="ar-cmp">
                    <table>
                        <thead>
                            <tr>
                                <th scope="col" className="l">
                                    {L}
                                </th>
                                <th scope="col" className="r">
                                    {R}
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {rows.map(([l, r], i) => <tr key={i}>
                                    <td className="l" data-label={L}>
                                        {Inl({ c: parseInline(l), ctx })}
                                    </td>
                                    <td className="r" data-label={R}>
                                        {Inl({ c: parseInline(r), ctx })}
                                    </td>
                                </tr>)}
                        </tbody>
                    </table>
                </div>;
    }
    case "quote": {
      const own = /ekai/i.test(a.cite || "");
      const qs = a.source ? ctx.srcs[a.source] : void 0;
      const vid = youtubeId(a.video || "") || (a.timestamp && isVideoSource(qs) ? youtubeId(qs.url) : "");
      const secs = parseTimestamp(a.timestamp || "");
      const moment = vid ? <a
        className="ar-pq-vid"
        href={youtubeWatchUrl(vid, isFinite(secs) ? secs : 0)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isFinite(secs) ? "Watch this moment at " + a.timestamp + " on YouTube (opens in a new tab)" : "Watch the video on YouTube (opens in a new tab)"}
      >
                    <PlayIcon />
                    {isFinite(secs) ? "Watch at " + a.timestamp : "Watch the video"}
                </a> : null;
      return <figure
        className={"ar-pq" + (own ? " own" : "") + (vid ? " vid" : "")}
      >
                    <svg
        className="ar-pq-mark"
        viewBox="0 0 48 36"
        aria-hidden="true"
      >
                        <path d="M0 36V22.5C0 9.6 6.4 2.1 19.2 0l2 4.6C14.3 6.5 10.8 10.4 10.4 16H20v20H0zm27.6 0V22.5C27.6 9.6 34 2.1 46.8 0l2 4.6c-6.9 1.9-10.4 5.8-10.8 11.4h9.6v20H27.6z" />
                    </svg>
                    <blockquote>
                        {Blocks({ blocks: b.children, ctx })}
                    </blockquote>
                    {a.cite ? <figcaption>
                            <span className="ar-pq-rule" aria-hidden="true" />
                            <cite>{a.cite}</cite>
                            {a.source ? SourceLink({ id: a.source, ctx }) : null}
                            {moment}
                        </figcaption> : null}
                </figure>;
    }
    case "video":
      return Video({ b, ctx });
    case "chart":
      return Chart({ b, ctx });
    case "diagram":
      return Diagram({ b, ctx });
    case "cta-inline": {
      const href = blogHref(a.href || "#", ctx.pattern);
      return <aside className="ar-cti" aria-label={a.label || "Next step"}>
                    <div className="ar-cti-x">
                        {Blocks({ blocks: b.children, ctx })}
                    </div>
                    <a className="bk-btn bk-btn-p ar-cti-b" href={href}>
                        {a.label || "Learn more"}
                        <Arrow />
                    </a>
                </aside>;
    }
  }
  return <div className={"ar-dir ar-dir-" + b.name}>
            {Blocks({ blocks: b.children, ctx })}
        </div>;
}
function PlayIcon({ className }) {
  return <svg
    className={className || "ar-play-ic"}
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
            <path d="M8 5.6v12.8a.9.9 0 0 0 1.37.77l10.2-6.4a.9.9 0 0 0 0-1.54L9.37 4.83A.9.9 0 0 0 8 5.6z" />
        </svg>;
}
const YT_IMG = "https://i.ytimg.com/vi/";
function VideoPlayer({
  id,
  title,
  channel,
  start,
  href
}) {
  const [on, setOn] = useState(false);
  const [low, setLow] = useState(false);
  const img = useRef(null);
  const frame = useRef(null);
  useEffect(() => {
    const el = img.current;
    if (el && el.complete && el.naturalWidth > 0 && el.naturalWidth <= 120)
      setLow(true);
  }, [id]);
  useEffect(() => {
    if (on && frame.current) frame.current.focus();
  }, [on]);
  const label = "Play video: " + (title || "YouTube video") + (channel ? ", from " + channel : "");
  if (on)
    return <iframe
      ref={frame}
      className="ar-vid-if"
      src={"https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&rel=0&playsinline=1" + (start > 0 ? "&start=" + start : "")}
      title={(title || "YouTube video") + (channel ? ", " + channel : "")}
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
      referrerPolicy="strict-origin-when-cross-origin"
      allowFullScreen
    />;
  return <a
    className="ar-vid-poster"
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    onClick={(e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
        return;
      e.preventDefault();
      setOn(true);
    }}
  >
            <img
    ref={img}
    className="ar-vid-img"
    src={YT_IMG + id + "/hqdefault.jpg"}
    srcSet={low ? void 0 : YT_IMG + id + "/mqdefault.jpg 320w, " + YT_IMG + id + "/hqdefault.jpg 480w, " + YT_IMG + id + "/maxresdefault.jpg 1280w"}
    sizes="(max-width: 760px) 100vw, 720px"
    alt=""
    width={1280}
    height={720}
    loading="lazy"
    decoding="async"
    referrerPolicy="no-referrer"
    onLoad={(e) => {
      const t = e.currentTarget;
      if (t.naturalWidth > 0 && t.naturalWidth <= 120)
        setLow(true);
    }}
  />
            <span className="ar-vid-shade" aria-hidden="true" />
            <span className="ar-vid-play" aria-hidden="true">
                <PlayIcon />
            </span>
            <span className="ar-vid-hint" aria-hidden="true">
                Plays here, from YouTube
            </span>
        </a>;
}
function Video({ b, ctx }) {
  const d = videoData(b);
  if (!d.id) return null;
  const href = youtubeWatchUrl(d.id, d.start);
  const id = "ar-vid-" + ++ctx.viz;
  return <figure className="ar-vid" aria-labelledby={id + "-t"}>
            <div className="ar-vid-frame">
                <VideoPlayer
    id={d.id}
    title={d.title}
    channel={d.channel}
    start={d.start}
    href={href}
  />
            </div>
            <figcaption className="ar-vid-cap">
                <p className="ar-vid-k">
                    <span className="ar-vid-badge">
                        <PlayIcon />
                        Video
                    </span>
                    {d.channel ? <span className="ar-vid-ch">{d.channel}</span> : null}
                    {d.date ? <time className="ar-vid-d" dateTime={d.date}>
                            {formatDate(d.date)}
                        </time> : null}
                </p>
                <p className="ar-vid-t" id={id + "-t"}>
                    {d.title || "Watch on YouTube"}
                </p>
                {b.children.length ? <div className="ar-vid-x">
                        {Blocks({ blocks: b.children, ctx })}
                    </div> : null}
                <a
    className="ar-vid-link"
    href={href}
    target="_blank"
    rel="noopener noreferrer"
  >
                    Watch on YouTube
                    <span className="ar-sr"> (opens in a new tab)</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M7 17L17 7M9 7h8v8" />
                    </svg>
                </a>
            </figcaption>
        </figure>;
}
function SourceNote({ id, ctx }) {
  if (!id) return null;
  const s = ctx.srcs[id];
  const label = s ? "Source: " + [s.publisher, s.title].filter(Boolean).join(", ") : "Source " + id;
  return <p className="ar-viz-src">{SourceLink({ id, ctx, label })}</p>;
}
function Chart({ b, ctx }) {
  const d = chartData(b);
  const pts = d.points.filter((p) => isFinite(p.value));
  if (!pts.length) return null;
  const id = "ar-viz-" + ++ctx.viz;
  const fmt = (p) => formatValue(p.value, d.unit);
  const max = Math.max(...pts.map((p) => p.value), 0);
  const min = Math.min(...pts.map((p) => p.value), 0);
  const span = max - min || 1;
  const top = pts.reduce((m, p, i) => p.value > pts[m].value ? i : m, 0);
  const head = <figcaption className="ar-viz-head">
            <span className="ar-viz-k">
                <span className="ar-viz-ic" aria-hidden="true">
                    {d.type === "line" ? <svg viewBox="0 0 24 24">
                            <path d="M3 17l6-6 4 4 8-8" />
                        </svg> : <svg viewBox="0 0 24 24">
                            <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
                        </svg>}
                </span>
                {d.type === "line" ? "Trend" : "Chart"}
                {d.unit ? <span className="ar-viz-unit">
                        {d.unit === "$" ? "US dollars" : d.unit === "%" ? "Percent" : d.unit}
                    </span> : null}
                {d.example ? <span className="ar-viz-ex">Illustrative example</span> : null}
            </span>
            {d.title ? <span className="ar-viz-t" id={id + "-t"}>
                    {d.title}
                </span> : null}
        </figcaption>;
  const table = <table className="ar-sr">
            <caption>
                {(d.title || "Chart") + (d.example ? " (illustrative example, not real data)" : "")}
            </caption>
            <thead>
                <tr>
                    <th scope="col">Label</th>
                    <th scope="col">Value</th>
                </tr>
            </thead>
            <tbody>
                {pts.map((p, i) => <tr key={i}>
                        <th scope="row">{plainText(parseInline(p.label))}</th>
                        <td>{fmt(p)}</td>
                    </tr>)}
            </tbody>
        </table>;
  if (d.type === "line") {
    const n2 = pts.length;
    const X = (i) => n2 === 1 ? 50 : 4 + i / (n2 - 1) * 92;
    const Y = (v) => 8 + (1 - (v - min) / span) * 76;
    const line = pts.map(
      (p, i) => (i ? "L" : "M") + X(i).toFixed(2) + " " + Y(p.value).toFixed(2)
    ).join(" ");
    const area = line + " L" + X(n2 - 1).toFixed(2) + " 100 L" + X(0).toFixed(2) + " 100 Z";
    const step = Math.max(1, Math.ceil((n2 - 1) / 3));
    const keep = /* @__PURE__ */ new Set([n2 - 1]);
    for (let i = 0; i < n2 - 1; i += step) keep.add(i);
    const kept = [...keep].sort((x, y) => x - y);
    if (kept.length > 2 && n2 - 1 - kept[kept.length - 2] < step)
      keep.delete(kept[kept.length - 2]);
    return <figure
      className="ar-viz ar-chart ar-chart--line"
      aria-labelledby={d.title ? id + "-t" : void 0}
    >
                {head}
                <div className="ar-line" aria-hidden="true">
                    <div className="ar-line-plot">
                        <div className="ar-line-grid">
                            <i />
                            <i />
                            <i />
                            <i />
                        </div>
                        <svg
      className="ar-line-svg"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
    >
                            <defs>
                                <linearGradient
      id={id + "-a"}
      x1="0"
      y1="0"
      x2="0"
      y2="1"
    >
                                    <stop
      offset="0"
      stopColor="#1553D6"
      stopOpacity=".18"
    />
                                    <stop
      offset="1"
      stopColor="#6A4FD8"
      stopOpacity="0"
    />
                                </linearGradient>
                                <linearGradient
      id={id + "-l"}
      x1="0"
      y1="0"
      x2="1"
      y2="0"
    >
                                    <stop offset="0" stopColor="#6A4FD8" />
                                    <stop offset=".6" stopColor="#1E6BFF" />
                                    <stop offset="1" stopColor="#1553D6" />
                                </linearGradient>
                            </defs>
                            <path
      className="ar-line-area"
      d={area}
      fill={"url(#" + id + "-a)"}
    />
                            <path
      className="ar-line-path"
      d={line}
      stroke={"url(#" + id + "-l)"}
      vectorEffect="non-scaling-stroke"
    />
                        </svg>
                        {pts.map((p, i) => <span
      key={i}
      className={"ar-line-pt" + (i === top ? " top" : "") + (i === 0 && n2 > 1 ? " first" : "") + (i === n2 - 1 && n2 > 1 ? " last" : "")}
      style={{
        left: X(i) + "%",
        top: Y(p.value) + "%",
        ["--i"]: i
      }}
    >
                                <b>{fmt(p)}</b>
                            </span>)}
                    </div>
                    <div className="ar-line-x">
                        {pts.map((p, i) => <span
      key={i}
      className={keep.has(i) ? void 0 : "minor"}
      style={{ left: X(i) + "%" }}
    >
                                {plainText(parseInline(p.label))}
                            </span>)}
                    </div>
                </div>
                {table}
                <SourceNote id={d.source} ctx={ctx} />
            </figure>;
  }
  return <figure
    className="ar-viz ar-chart ar-chart--bar"
    aria-labelledby={d.title ? id + "-t" : void 0}
  >
            {head}
            <ol className="ar-bars" aria-hidden="true">
                {pts.map((p, i) => <li
    key={i}
    className={i === top ? "top" : void 0}
    style={{
      ["--i"]: i,
      ["--w"]: Math.max(
        0.015,
        (p.value - Math.min(0, min)) / span
      ).toFixed(4)
    }}
  >
                        <span className="ar-bar-l">
                            {Inl({ c: parseInline(p.label), ctx })}
                        </span>
                        <span className="ar-bar-track">
                            <span className="ar-bar-fill" />
                        </span>
                        <span className="ar-bar-v">{fmt(p)}</span>
                    </li>)}
            </ol>
            {table}
            <SourceNote id={d.source} ctx={ctx} />
        </figure>;
}
function Diagram({
  b,
  ctx
}) {
  const d = diagramData(b);
  if (!d.steps.length) return null;
  const id = "ar-viz-" + ++ctx.viz;
  const n2 = d.steps.length;
  return <figure
    className={"ar-viz ar-flow" + (n2 > 5 ? " ar-flow--v" : "")}
    style={{ ["--n"]: n2 }}
    aria-labelledby={d.title ? id + "-t" : void 0}
  >
            <figcaption className="ar-viz-head">
                <span className="ar-viz-k">
                    <span className="ar-viz-ic" aria-hidden="true">
                        <svg viewBox="0 0 24 24">
                            <circle cx="5" cy="12" r="2.5" />
                            <circle cx="19" cy="5" r="2.5" />
                            <circle cx="19" cy="19" r="2.5" />
                            <path d="M7.5 12h4M11.5 12l5-5.5M11.5 12l5 5.5" />
                        </svg>
                    </span>
                    {"Flow, " + n2 + " steps"}
                </span>
                {d.title ? <span className="ar-viz-t" id={id + "-t"}>
                        {d.title}
                    </span> : null}
            </figcaption>
            <ol className="ar-flow-l">
                {d.steps.map((s, i) => <li
    key={i}
    style={{ ["--i"]: i }}
    className={i === n2 - 1 ? "last" : void 0}
  >
                        <span className="ar-flow-node" aria-hidden="true">
                            <span>{String(i + 1).padStart(2, "0")}</span>
                        </span>
                        {i < n2 - 1 ? <span className="ar-flow-link" aria-hidden="true" /> : null}
                        <span className="ar-flow-x">
                            <span className="ar-flow-t">
                                {Inl({ c: parseInline(s.label), ctx })}
                            </span>
                            {s.note ? <span className="ar-flow-n">
                                    {Inl({ c: parseInline(s.note), ctx })}
                                </span> : null}
                        </span>
                    </li>)}
            </ol>
        </figure>;
}
function useReveal(root, still, key) {
  useEffect(() => {
    const el = root.current;
    if (!el || still || typeof IntersectionObserver === "undefined") return;
    const items = Array.from(
      el.querySelectorAll(".ar-viz")
    );
    const vh = window.innerHeight;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) {
            const t = e.target;
            io.unobserve(t);
            requestAnimationFrame(() => {
              t.classList.add("ar-in");
              t.classList.remove("ar-pre");
            });
          }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.2 }
    );
    for (const it of items) {
      if (it.getBoundingClientRect().top < vh * 0.88) continue;
      it.classList.add("ar-pre");
      io.observe(it);
    }
    return () => {
      io.disconnect();
      for (const it of items) it.classList.remove("ar-pre");
    };
  }, [still, key]);
}
function Progress({
  target,
  top
}) {
  const mounted = useMounted();
  const isStatic = useIsStaticRenderer();
  const bar = useRef(null);
  useEffect(() => {
    if (!mounted) return;
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = target.current;
        const b = bar.current;
        if (!el || !b) return;
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight;
        const total = r.height - vh * 0.6;
        const k = total > 0 ? Math.min(1, Math.max(0, (vh * 0.25 - r.top) / total)) : 0;
        b.style.transform = "scaleX(" + k.toFixed(4) + ")";
        b.parentElement.style.opacity = r.top < vh && r.bottom > 0 ? "1" : "0";
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [mounted]);
  if (!mounted || isStatic || typeof document === "undefined") return null;
  return createPortal(
    <div className="ar-prog" style={{ top }} aria-hidden="true">
            <style>{PROG_CSS}</style>
            <div ref={bar} className="ar-prog-bar" />
        </div>,
    document.body
  );
}
function useActive(ids) {
  const [active, setActive] = useState("");
  const key = ids.join("|");
  useEffect(() => {
    if (typeof window === "undefined" || !ids.length) return;
    let raf = 0;
    let els = [];
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!els.length)
          els = ids.map((id) => document.getElementById(id)).filter(Boolean);
        const line = window.innerHeight * 0.3;
        let cur = "";
        for (const el of els)
          if (el.getBoundingClientRect().top < line) cur = el.id;
        startTransition(() => setActive((p) => p === cur ? p : cur));
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, [key]);
  return active;
}
function scrollTo(e, id, still, after) {
  const el = typeof document !== "undefined" ? document.getElementById(id) : null;
  if (!el) return;
  e.preventDefault();
  const y = el.getBoundingClientRect().top + window.scrollY - 96;
  window.scrollTo({
    top: Math.max(0, y),
    behavior: still ? "auto" : "smooth"
  });
  try {
    history.replaceState(null, "", "#" + id);
  } catch (err) {
  }
  if (after) after();
}
const DEMO_BODY = `The best operators I know do not chase tactics. They build ==structure== first, then pour traffic into it.

:::tldr
- Structure beats tactics when traffic gets expensive.
- Every number in this blog has a source you can open.
- The end of every article routes you to one clear next step.
:::

## What does a revenue system actually include?

A revenue system is the offer, the page, the follow up and the [signal](https://ekaistone.com/seven-star) that feeds your ads, all connected.

:::callout{tone="lime" title="The rule"}
If a part cannot be measured, it cannot be scaled.
:::

:::quote{cite="Ekai Stone"}
Traffic is pressure. Pressure reveals truth.
:::

## How do you build it in order?

:::steps
1. Fix the offer.
2. Build the page and the follow up.
3. Turn on the ads.
:::
`;
const WAYS_OFFERS = {
  free: {
    name: "Free Training Library",
    price: "Free",
    href: "https://ekaistone.com/training",
    job: "Learn from me for free: guides, kits and tools you can use tonight.",
    c: "#4F7F00",
    cta: "Start learning free"
  },
  hops: {
    name: "The HOPS Team",
    price: "$37",
    href: "https://ekaistone.com/hops",
    job: "6 AI agents, already built, that do the work: content, blog, site, support, ads and memory.",
    c: "#4F7F00",
    cta: "Get the HOPS Team"
  },
  launch: {
    name: "Jupiter Launchpad",
    price: "$97",
    href: "https://ekaistone.com/launchpad",
    job: "Your plan before you spend on ads: who's buying, what to say, and your first ads.",
    c: "#0B7FB0",
    cta: "See Launchpad"
  },
  bcs: {
    name: "Booked Call System",
    price: "$67",
    href: "https://ekaistone.com/booked-call-system",
    job: "A call application, confirm or cancel, and follow-up after every call.",
    c: "#0E7C93",
    cta: "See the system"
  },
  sc: {
    name: "Strategy Session",
    price: "$750",
    href: "https://ekaistone.com/strategy-session",
    job: "60 minutes with me, used your way: clarity on your offers, a strategy for AI to run your business, or training on advanced AI.",
    c: "#8A6A00",
    cta: "Book a Strategy Session"
  },
  sc25: {
    name: "Strategy Session + Playbook",
    price: "$2,500",
    href: "https://ekaistone.com/strategy-session/playbook",
    job: "90 minutes with me, plus a detailed step by step action plan you can follow.",
    c: "#6A4FD8",
    cta: "Get the call + plan"
  },
  disc: {
    name: "Discovery Call",
    price: "$150",
    href: "https://ekaistone.com/discovery-call",
    job: "Not sure which build fits? 30 minutes with me, and you leave with a quote. The $150 is credited if you build within 14 days.",
    c: "#C2551A",
    cta: "Book a Discovery Call"
  },
  web: {
    name: "Website Builds",
    price: "from $4,999",
    href: "https://ekaistone.com/websites",
    job: "A custom site for your brand with a client hub built in. Live inside 7 days.",
    c: "#C2551A",
    cta: "See website builds"
  },
  hub: {
    name: "Branded Client Hub",
    price: "from $4,999",
    href: "https://ekaistone.com/portal-system",
    job: "A client portal in your brand. Depending on the type, it leads each customer to their next purchase or next problem, then gives them the product or onboarding steps that solve it.",
    c: "#C2551A",
    cta: "See the Client Hub"
  },
  ltb: {
    name: "Low-Ticket Product Build",
    price: "from $4,999",
    href: "https://ekaistone.com/low-ticket-build",
    job: "Your next product, packaged from what you already teach, with the page and checkout built for you.",
    c: "#C2551A",
    cta: "See the build"
  },
  igsa: {
    name: "Instagram Sales Agent",
    price: "from $1,499",
    href: "https://ekaistone.com/ig-sales-agent",
    job: "An agent that answers comments and DMs in your voice, asks your questions and books ready buyers.",
    c: "#C21E6E",
    cta: "See the Sales Agent"
  },
  mgmt: {
    name: "Monthly Management",
    price: "from $2,800/mo",
    href: "https://ekaistone.com/coaches",
    job: "I run your Meta ads and the system behind them, every month. Ad spend is separate.",
    c: "#C2551A",
    cta: "See Monthly Management"
  },
  seven: {
    name: "Seven Star Build",
    price: "from $15,000",
    href: "https://ekaistone.com/seven-star",
    job: "Your whole revenue system merged and run by agents, by my own hands.",
    c: "#C2551A",
    cta: "See the Seven Star Build"
  }
};
const WAYS_PATHS = [
  {
    k: "diy",
    label: "Do it yourself",
    title: "Start small, tonight.",
    line: "Learn from me for free, or start with a ready-made product under $100. Each one does one job.",
    c: "#4F7F00",
    offers: ["free", "hops", "launch", "bcs"]
  },
  {
    k: "dwy",
    label: "Do it with me",
    title: "A call, used your way.",
    line: "Clarity on your offers, a strategy for AI to run your business, or training on the advanced side. You choose.",
    c: "#8A6A00",
    offers: ["sc", "sc25"]
  },
  {
    k: "dfy",
    label: "Done for you",
    title: "I build it, or I run it.",
    line: "Builds start with a Discovery Call. It's about your build, not strategy.",
    c: "#C2551A",
    offers: ["disc", "igsa", "web", "hub", "ltb", "mgmt", "seven"]
  }
];
function WaysToWorkBlock({
  kicker = "Now that you know me",
  showFree = true,
  surface = "white",
  onOffer
}) {
  return <div className={"ww ww-" + surface}>
            <style>{WW_CSS}</style>
            <span className="ww-kick">
                <i className="dot" />
                {kicker}
            </span>
            <h2 className="ww-h2">
                Three ways to <em>work with me</em>
            </h2>
            <p className="ww-lede">
                Some people like to do it themselves. Some want it done with
                them. Some want it done for them. Pick what fits you.
            </p>
            <div className="ww-paths">
                {WAYS_PATHS.map((p) => <div
    key={p.k}
    className={"ww-path " + p.k}
    style={{ ["--c"]: p.c }}
  >
                        <span className="ww-path-k">{p.label}</span>
                        <h3>{p.title}</h3>
                        <p>{p.line}</p>
                        {p.offers.filter((k) => showFree || k !== "free").map((k) => {
    const o = WAYS_OFFERS[k];
    if (!o) return null;
    return <a
      key={k}
      className="ww-offer"
      href={o.href}
      style={{ ["--c"]: o.c }}
      onClick={() => onOffer && onOffer(k)}
    >
                                        <span className="ww-offer-top">
                                            <span className="ww-offer-n">
                                                {o.name}
                                            </span>
                                            <b>{o.price}</b>
                                        </span>
                                        <span className="ww-offer-j">
                                            {o.job}
                                        </span>
                                        <span className="ww-offer-cta">
                                            {o.cta} <i>→</i>
                                        </span>
                                    </a>;
  })}
                    </div>)}
            </div>
        </div>;
}
const WW_CSS = `
.ww{--ink:#0D1626;--mute:#3E4A5C;--line:rgba(13,22,38,.10);--orange:#C2551A;--card:#FFFFFF;--card2:#F7F9FD;
 --serif:"Instrument Serif",Georgia,serif;--sans:Geist,Inter,system-ui,sans-serif;--mono:"Geist Mono",ui-monospace,Menlo,monospace;
 width:100%;color:var(--ink);font-family:var(--sans);font-size:16px;line-height:1.55;-webkit-font-smoothing:antialiased}
.ww.ww-white{--card:#F8F5EE;--card2:#FFFFFF}
.ww *{box-sizing:border-box}
.ww a{color:inherit;text-decoration:none}
.ww h2,.ww h3,.ww p{margin:0}
.ww-kick{--c:#8A6A00;display:inline-flex;align-items:center;gap:8px;font:500 11px/1 var(--mono);letter-spacing:.14em;text-transform:uppercase;color:var(--c);border:1px solid color-mix(in srgb,var(--c) 35%,transparent);border-radius:99px;padding:9px 14px;background:color-mix(in srgb,var(--c) 8%,transparent);margin-bottom:22px}
.ww-kick .dot{width:6px;height:6px;border-radius:50%;background:var(--c);box-shadow:0 0 12px var(--c)}
.ww-h2{display:block;font-family:var(--serif);font-weight:400;letter-spacing:-.01em;line-height:1.03;text-wrap:balance;font-size:clamp(30px,4.2vw,50px);color:var(--ink)}
.ww-h2 em{font-style:italic;color:#1553D6}
.ww-lede{font-size:clamp(17px,1.5vw,20px);color:var(--mute);max-width:640px;font-weight:300;margin-top:16px}
.ww-paths{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-top:34px;align-items:start}
.ww-path{background:var(--card);border:1px solid var(--line);border-top:4px solid var(--c);border-radius:20px;padding:22px;display:grid;gap:12px}
.ww-path-k{display:block;font:500 11px var(--mono);letter-spacing:.12em;text-transform:uppercase;color:var(--c);margin-bottom:4px}
.ww-path h3{font-family:var(--serif);font-weight:400;font-size:30px;line-height:1.05;color:var(--ink)}
.ww-path>p{color:var(--mute);font-size:15px}
.ww-offer{display:grid;gap:6px;background:var(--card2);border:1px solid var(--line);border-left:3px solid var(--c);border-radius:14px;padding:14px 16px;transition:border-color .2s,transform .2s}
.ww-offer:hover{border-color:var(--c);transform:translateX(2px)}
.ww-offer:focus-visible{outline:2px solid #1553D6;outline-offset:3px}
.ww-offer-top{display:flex;justify-content:space-between;gap:12px;align-items:baseline}
.ww-offer-n{font:500 16px/1.3 var(--sans);color:var(--ink)}
.ww-offer b{font:500 14px var(--mono);color:var(--c);white-space:nowrap}
.ww-offer-j{color:var(--mute);font-size:14px}
.ww-offer-cta{font-size:13.5px;font-weight:500;color:var(--c)}
.ww-offer-cta i{font-style:normal}
@media (max-width:1199px){.ww-paths{grid-template-columns:minmax(0,1fr)}}
@media (prefers-reduced-motion:reduce){.ww-offer{transition:none}}
`;

/**
 * ARTICLE RENDERER
 *
 * @framerIntrinsicWidth 1200
 * @framerIntrinsicHeight 3000
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 */
export default function ArticleRenderer(props) {
  const {
    title = "The Revenue System Behind Every Calm Launch",
    dek = "A short demo article. Bind the props to the Articles collection fields to render real posts.",
    category = "revenue-architecture",
    publishDate = "",
    updatedDate = "",
    readMinutes = 0,
    series = "",
    seriesPart = 0,
    tags = "",
    body = DEMO_BODY,
    faq = "",
    sources = "",
    coverMotif = "",
    coverAccent = "",
    coverHeadline = "",
    showCoverHeadline = false,
    slug = "demo-article",
    seoTitle = "",
    related = "",
    siteUrl = SITE_URL,
    urlPattern = "/:slug",
    portrait: portraitIn = PORTRAIT,
    progressTop = 64,
    tocTop = 96,
    starfield: starfield2 = true,
    schema = true,
    ctaTitle = "",
    ctaBody = ""
  } = props;
  const portrait = !portraitIn || portraitIn === OLD_PORTRAIT ? PORTRAIT : portraitIn;
  const still = useStill();
  const isStatic = useIsStaticRenderer();
  const cat = getCategory(category);
  const bodyRef = useRef(null);
  const tocRef = useRef(null);
  const blocks = useMemo(() => {
    const b = parseMarkdown(body || "");
    const last = b[b.length - 1];
    if (last && last.t === "p" && /^\s*keep building\.?\s*ekai\.?\s*$/i.test(plainText(last.c)))
      b.pop();
    return b;
  }, [body]);
  const faqs = useMemo(
    () => parseJSON(faq, []).filter((f) => f && f.q && f.a),
    [faq]
  );
  const srcs = useMemo(
    () => parseJSON(sources, []).filter((s) => s && s.url),
    [sources]
  );
  const tagList = useMemo(() => {
    const j = parseJSON(tags, null);
    if (Array.isArray(j)) return j.map(String);
    return String(tags || "").split(",").map((s) => s.trim()).filter(Boolean);
  }, [tags]);
  const pubDay = isoDay(publishDate);
  const rel = useMemo(
    () => parseArticles(related).filter(
      (r) => r.slug !== slug && (!pubDay || !r.publishDate || r.publishDate < pubDay)
    ).slice(0, 3),
    [related, slug, pubDay]
  );
  const words = useMemo(() => countWords(blocks), [blocks]);
  const minutes = readMinutes || readMinutesFor(words);
  const toc = useMemo(
    () => tocFrom(blocks).filter((t) => t.level === 2),
    [blocks]
  );
  const tocAll = useMemo(() => {
    const t = toc.map((x) => ({ id: x.id, text: x.text }));
    if (faqs.length) t.push({ id: "faq", text: "Questions people ask" });
    if (srcs.length) t.push({ id: "sources", text: "Sources" });
    return t;
  }, [toc, faqs.length, srcs.length]);
  const active = useActive(tocAll.map((t) => t.id));
  const pub = isoDay(publishDate);
  const upd = isoDay(updatedDate);
  const site = (siteUrl || SITE_URL).replace(/\/$/, "");
  const url = site + articlePath(slug, category, urlPattern);
  const ogUrl = props.ogImage && (props.ogImage.src || typeof props.ogImage === "string") ? props.ogImage.src || props.ogImage : "";
  const ld = schema ? jsonLd({
    title,
    dek,
    slug,
    category,
    publishDate: pub,
    updatedDate: upd,
    image: ogUrl || void 0,
    tags: tagList,
    wordCount: words,
    faq: faqs,
    siteUrl: site,
    urlPattern,
    seoTitle
  }) : [];
  const lastText = useMemo(() => {
    const ps = blocks.filter((b) => b.t === "p");
    return ps.length ? plainText(ps[ps.length - 1].c) : "";
  }, [blocks]);
  const signed = /keep building/i.test(lastText) && !/^\s*keep building\.?\s*ekai\.?\s*$/i.test(lastText);
  const bodyText = useMemo(
    () => category === "telehealth" || cat.disclaimer ? plainBody(blocks) : "",
    [blocks, category, cat.id]
  );
  const needsDisclaimer = category === "telehealth" && bodyText.toLowerCase().indexOf("legal advice") < 0;
  const catDisclaimer = cat.id === canonicalCategory(category) && cat.disclaimer && !cat.disclaimer.test.test(bodyText.replace(/\s+/g, " ")) ? cat.disclaimer.line : "";
  const proseRef = useRef(null);
  useReveal(proseRef, still, body || "");
  const srcMap = {};
  for (const s of srcs) srcMap[String(s.id)] = s;
  const ctx = {
    fn: {},
    srcIds: new Set(srcs.map((s) => String(s.id))),
    srcs: srcMap,
    lede: false,
    key: 0,
    pattern: urlPattern,
    viz: 0
  };
  const selfPath = articlePath(slug, category, urlPattern);
  const railLink_unused = [cat.cta.primary, cat.cta.secondary].filter(
    (l) => !!l && blogHref(l.href, urlPattern) !== selfPath
  )[0] || cat.cta.primary;
  const summary = {
    slug,
    title,
    dek,
    category,
    publishDate: pub,
    updatedDate: upd,
    readMinutes: minutes,
    series,
    seriesPart,
    tags: tagList
  };
  const tocList = (onPick) => <ol className="ar-toc-l">
            {tocAll.map((t, i) => <li key={t.id}>
                    <a
    href={"#" + t.id}
    className={active === t.id ? "on" : void 0}
    aria-current={active === t.id ? "location" : void 0}
    onClick={(e) => scrollTo(e, t.id, still, onPick)}
  >
                        <span className="ar-toc-n">
                            {String(i + 1).padStart(2, "0")}
                        </span>
                        <span>{t.text}</span>
                    </a>
                </li>)}
        </ol>;
  return <div
    className="bk ar"
    style={{
      ["--acc"]: cat.accent,
      ["--toc-top"]: tocTop + "px",
      ...props.style
    }}
    data-still={still ? "true" : "false"}
  >
            <style>{FONT_IMPORT + BK_CSS + COVER_CSS + AR_CSS + LIGHT_CSS}</style>
            {ld.length ? <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: ldString(ld.length === 1 ? ld[0] : ld)
    }}
  /> : null}
            {starfield2 && !isStatic && !MORNING ? <StarCanvas sticky density={0.8} /> : null}
            <div className="ar-glow" aria-hidden="true" />
            <Progress target={bodyRef} top={progressTop} />

            <header className="ar-hero bk-wrap">
                <div className="ar-col">
                    <nav className="ar-crumbs" aria-label="Breadcrumb">
                        <ol>
                            <li>
                                <a href="/">Home</a>
                            </li>
                            <li>
                                <a href={cat.path}>{cat.name}</a>
                            </li>
                            <li aria-current="page">
                                <span>{title}</span>
                            </li>
                        </ol>
                    </nav>
                    <Kicker a={summary} link />
                    <h1 className="ar-title">{title}</h1>
                    {dek ? <p className="ar-dek">{dek}</p> : null}
                    <div className="ar-byline">
                        <div className="ar-by">
                            {portrait ? <img
    className="ar-by-img"
    src={portrait}
    alt=""
    width={40}
    height={40}
    decoding="async"
  /> : <Mark />}
                            <div>
                                <p className="ar-by-n">
                                    By{" "}
                                    <a href="https://ekaistone.com/about">
                                        Ekai Stone
                                    </a>
                                </p>
                                <p className="bk-meta">
                                    {pub ? <time dateTime={shownDay(slug, pub)}>
                                            {formatDate(shownDay(slug, pub))}
                                        </time> : null}
                                    {upd && shownDay(slug, upd) > shownDay(slug, pub) ? <span>
                                            Updated{" "}
                                            {formatDate(shownDay(slug, upd))}
                                        </span> : null}
                                    <span>{minutes} min read</span>
                                </p>
                            </div>
                        </div>
                        <ShareRow url={url} title={title} label={false} />
                    </div>
                </div>
                <figure className="ar-cover">
                    <CoverBox
    slug={slug}
    motif={coverMotif}
    accent={coverAccent}
    category={category}
    headline={showCoverHeadline ? coverHeadline : ""}
    kicker={showCoverHeadline ? cat.name : ""}
    size="hero"
    detail="full"
    animate
  />
                    {coverHeadline ? <figcaption className="ar-sr">
                            {coverHeadline}
                        </figcaption> : null}
                </figure>
            </header>

            <div className="ar-grid bk-wrap">
                <article className="ar-body" ref={bodyRef}>
                    {tocAll.length >= 3 ? <details className="ar-toc-m" ref={tocRef}>
                            <summary>
                                <span className="ar-toc-k">On this page</span>
                                <span className="ar-toc-m-cur">
                                    {(tocAll.find(
    (t) => t.id === active
  ) || { text: "Jump to a section" }).text}
                                </span>
                                <svg
    className="bk-ic ar-toc-chev"
    viewBox="0 0 24 24"
    aria-hidden="true"
  >
                                    <path d="M6 9l6 6 6-6" />
                                </svg>
                            </summary>
                            <nav aria-label="On this page">
                                {tocList(
    () => tocRef.current && (tocRef.current.open = false)
  )}
                            </nav>
                        </details> : null}

                    <div className="ar-prose" ref={proseRef}>
                        {Blocks({ blocks, ctx })}
                        {needsDisclaimer ? <p className="ar-disc">
                                This article is educational and is not legal
                                advice. Talk to a qualified healthcare attorney
                                about your situation.
                            </p> : null}
                        {catDisclaimer ? <p className="ar-disc">{catDisclaimer}</p> : null}
                        {!signed ? <p className="ar-sign">
                                Keep building.
                                <span>Ekai</span>
                            </p> : null}
                    </div>

                    {faqs.length ? <section
    className="ar-faq"
    id="faq"
    aria-labelledby="faq-h"
  >
                            <h2 className="ar-h2" id="faq-h">
                                Questions people ask
                            </h2>
                            <div className="ar-faq-list">
                                {faqs.map((f, i) => <details key={i} className="ar-faq-i">
                                        <summary>
                                            <h3>{f.q}</h3>
                                            <span
    className="ar-faq-pm"
    aria-hidden="true"
  />
                                        </summary>
                                        <div className="ar-faq-a">
                                            <p>
                                                {Inl({
    c: parseInline(f.a),
    ctx
  })}
                                            </p>
                                        </div>
                                    </details>)}
                            </div>
                        </section> : null}

                    {srcs.length ? <section
    className="ar-src"
    id="sources"
    aria-labelledby="src-h"
  >
                            <h2 className="ar-h2" id="src-h">
                                Sources
                            </h2>
                            <ol>
                                {srcs.map((s) => {
    const id = String(s.id);
    const cnt = ctx.fn[id] || 0;
    const vid = isVideoSource(s);
    const ch = vid ? sourceChannel(s) : "";
    return <li
      key={id}
      id={"src-" + id}
      className={vid ? "vid" : void 0}
    >
                                            <span className="ar-src-n">
                                                {id}
                                            </span>
                                            <div>
                                                {vid ? <span
      className="ar-src-play"
      title="Video"
    >
                                                        <PlayIcon />
                                                        <span className="ar-sr">
                                                            Video:{" "}
                                                        </span>
                                                    </span> : null}
                                                <a
      className="ar-a ar-a--ext"
      href={s.url}
      target="_blank"
      rel="noopener noreferrer"
    >
                                                    {s.title || s.url}
                                                </a>
                                                <p className="ar-src-m">
                                                    {ch ? <span className="ar-src-ch">
                                                            {ch}
                                                        </span> : null}
                                                    {(vid ? [
      "YouTube",
      s.date ? formatDate(
        s.date
      ) : ""
    ] : [
      s.publisher,
      s.date ? formatDate(
        s.date
      ) : ""
    ]).filter(Boolean).join(", ")}
                                                    {cnt ? Array.from(
      { length: cnt },
      (_, k) => <a
        key={k}
        className="ar-src-back"
        href={"#fnref-" + id + "-" + (k + 1)}
        aria-label={"Back to reference " + (k + 1)}
      >
                                                                      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
                                                                          <path d="M12 19V5M6 11l6-6 6 6" />
                                                                      </svg>
                                                                      {cnt > 1 ? <sup>
                                                                              {k + 1}
                                                                          </sup> : null}
                                                                  </a>
    ) : null}
                                                </p>
                                            </div>
                                        </li>;
  })}
                            </ol>
                        </section> : null}

                    <div className="ar-endshare">
                        <ShareRow url={url} title={title} />
                        {tagList.length ? <ul className="ar-tags" aria-label="Topics">
                                {tagList.slice(0, 6).map((t) => <li key={t}>{t}</li>)}
                            </ul> : null}
                    </div>
                    <AuthorBox portrait={portrait} />
                </article>

                <aside className="ar-rail" aria-label="Article tools">
                    <div className="ar-rail-in">
                        {tocAll.length >= 3 ? <nav className="ar-toc" aria-label="On this page">
                                <p className="ar-toc-k">On this page</p>
                                {tocList()}
                            </nav> : null}
                    </div>
                </aside>
            </div>

            <section className="bk-ways" id="work" aria-label="Three ways to work with me">
                <div className="bk-ways-in">
                    <WaysToWorkBlock kicker="Now that you know me" surface="white" />
                </div>
            </section>

            {rel.length ? <section className="ar-rel bk-wrap" aria-labelledby="rel-h">
                    <div className="ar-rel-head">
                        <div>
                            <p className="ar-rel-k">
                                Read next, from the archive
                            </p>
                            <h2 id="rel-h" className="ar-rel-t">
                                Related reading
                            </h2>
                        </div>
                        <a className="bk-textlink" href={cat.path}>
                            More in {cat.name}
                            <Arrow />
                        </a>
                    </div>
                    <div className="ar-rel-grid">
                        {rel.map((r) => <Card
    key={r.slug}
    a={r}
    variant="std"
    pattern={urlPattern}
    lazy
  />)}
                    </div>
                </section> : null}
        </div>;
}
addPropertyControls(ArticleRenderer, {
  title: { type: ControlType.String, title: "Title" },
  dek: { type: ControlType.String, title: "Dek", displayTextArea: true },
  category: {
    type: ControlType.String,
    title: "Category id",
    defaultValue: "revenue-architecture",
    description: "revenue-architecture, telehealth, meta-ads, ai, faith-and-sobriety or money-investing-retirement (the old investing-and-retirement still works)"
  },
  slug: { type: ControlType.String, title: "Slug" },
  publishDate: { type: ControlType.Date, title: "Published" },
  updatedDate: { type: ControlType.Date, title: "Updated" },
  readMinutes: {
    type: ControlType.Number,
    title: "Read minutes",
    min: 0,
    max: 60,
    step: 1,
    defaultValue: 0
  },
  series: { type: ControlType.String, title: "Series" },
  seriesPart: {
    type: ControlType.Number,
    title: "Series part",
    min: 0,
    max: 50,
    step: 1,
    defaultValue: 0
  },
  tags: {
    type: ControlType.String,
    title: "Tags",
    description: "Comma list or JSON array"
  },
  body: {
    type: ControlType.String,
    title: "Body (markdown)",
    displayTextArea: true
  },
  faq: {
    type: ControlType.String,
    title: "FAQ (JSON)",
    displayTextArea: true
  },
  sources: {
    type: ControlType.String,
    title: "Sources (JSON)",
    displayTextArea: true
  },
  related: {
    type: ControlType.String,
    title: "Related (JSON)",
    displayTextArea: true
  },
  coverMotif: {
    type: ControlType.String,
    title: "Cover motif",
    description: "jupiter, pleiades, nebula, orbit, glass-ring, aurora"
  },
  coverAccent: {
    type: ControlType.String,
    title: "Cover accent",
    description: "orange, lime or blue"
  },
  coverHeadline: { type: ControlType.String, title: "Cover line" },
  showCoverHeadline: {
    type: ControlType.Boolean,
    title: "Cover line on art",
    defaultValue: false
  },
  ogImage: { type: ControlType.ResponsiveImage, title: "OG image" },
  seoTitle: { type: ControlType.String, title: "SEO title" },
  ctaTitle: { type: ControlType.String, title: "CTA title override" },
  ctaBody: {
    type: ControlType.String,
    title: "CTA body override",
    displayTextArea: true
  },
  siteUrl: {
    type: ControlType.String,
    title: "Site URL",
    defaultValue: SITE_URL
  },
  urlPattern: {
    type: ControlType.String,
    title: "URL pattern",
    defaultValue: "/:slug"
  },
  portrait: {
    type: ControlType.String,
    title: "Portrait URL",
    defaultValue: PORTRAIT
  },
  progressTop: {
    type: ControlType.Number,
    title: "Progress top",
    defaultValue: 64,
    min: 0,
    max: 200
  },
  tocTop: {
    type: ControlType.Number,
    title: "TOC top",
    defaultValue: 96,
    min: 0,
    max: 240
  },
  starfield: {
    type: ControlType.Boolean,
    title: "Starfield",
    defaultValue: true
  },
  schema: { type: ControlType.Boolean, title: "JSON-LD", defaultValue: true }
});
const PROG_CSS = `
.ar-prog{position:fixed;left:0;right:0;height:2px;z-index:2147482000;pointer-events:none;transition:opacity .3s;background:rgba(13,22,38,.06)}
.ar-prog-bar{height:100%;width:100%;transform-origin:0 50%;transform:scaleX(0);background:linear-gradient(90deg,#1553D6,#1553D6 70%,#1553D6);box-shadow:0 0 12px rgba(21,83,214,.6)}
@media (prefers-reduced-motion: reduce){.ar-prog{transition:none}}
`;
const AR_CSS = `
@property --ar-ang{syntax:"<angle>";inherits:false;initial-value:0deg}
.ar{background:#F5F0E6;overflow-x:clip;container-type:inline-size;padding-bottom:40px;interpolate-size:allow-keywords}
.ar>.stf{z-index:0}
.ar-glow{position:absolute;inset:0 0 auto 0;height:900px;pointer-events:none;z-index:0;
 background:radial-gradient(900px 520px at 85% 0%,color-mix(in srgb,var(--acc) 16%,transparent),transparent 65%),radial-gradient(700px 500px at 0% 10%,rgba(30,107,255,.08),transparent 60%)}
.ar-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}

/* hero */
.ar-hero{padding-top:clamp(28px,5vw,64px)}
.ar-col,.ar-cover,.ar-grid{max-width:1100px;margin-left:auto;margin-right:auto}
.ar-crumbs ol{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;font-family:var(--mono);font-size:12px;letter-spacing:.06em;color:var(--muted);margin-bottom:28px}
.ar-crumbs li{display:inline-flex;align-items:center;gap:10px;min-width:0}
.ar-crumbs li+li::before{content:"";width:5px;height:5px;border-top:1px solid currentColor;border-right:1px solid currentColor;transform:rotate(45deg);opacity:.6}
.ar-crumbs a{transition:color .2s}
.ar-crumbs a:hover{color:var(--ink)}
.ar-crumbs li[aria-current] span{max-width:32ch;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#3E4A5C}
.ar-hero .bk-kicker{margin-bottom:22px}
.ar-title{font-family:var(--serif);font-weight:400;font-size:clamp(44px,6.4vw,86px);line-height:.98;letter-spacing:-.025em;max-width:17ch;text-wrap:balance;color:var(--ink)}
.ar-dek{margin-top:26px;max-width:58ch;font-size:clamp(18px,1.7vw,21.5px);line-height:1.55;font-weight:300;color:#3E4A5C;text-wrap:pretty}
.ar-byline{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:18px 24px;margin-top:34px;padding:18px 0;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.ar-by{display:flex;align-items:center;gap:14px}
.ar-by-img{width:44px;height:44px;border-radius:50%;object-fit:cover;border:1px solid var(--line2)}
.ar-by-n{font-size:15px;font-weight:500;margin-bottom:3px}
.ar-by-n a{text-decoration:underline;text-decoration-color:rgba(21,83,214,.35);text-underline-offset:4px}
.ar-by-n a:hover{text-decoration-color:var(--sky)}
.ar-cover{margin-top:40px;border-radius:26px;overflow:hidden;border:1px solid var(--line2);box-shadow:0 60px 120px -60px rgba(13,22,38,.19),0 0 0 1px rgba(255,255,255,.02),inset 0 1px 0 rgba(255,255,255,.08);position:relative}
.ar-cover .cv{aspect-ratio:2 / 1}

/* layout */
.ar-grid{display:grid;grid-template-columns:minmax(0,720px) 260px;justify-content:space-between;gap:64px;margin-top:clamp(40px,6vw,80px)}
.ar-body{min-width:0;position:relative}
.ar-rail{position:relative}
.ar-rail-in{position:sticky;top:var(--toc-top);display:grid;gap:22px;max-height:calc(100vh - var(--toc-top) - 24px);overflow:auto;scrollbar-width:none;padding-bottom:8px}
.ar-rail-in::-webkit-scrollbar{display:none}

/* toc */
.ar-toc{padding:20px 18px;border-radius:18px;border:1px solid var(--line);background:rgba(255,255,255,.55);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
.ar-toc-k{font-family:var(--mono);font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.ar-toc .ar-toc-k{margin-bottom:12px}
.ar-toc-l{display:grid;gap:2px}
.ar-toc-l a{position:relative;display:grid;grid-template-columns:24px minmax(0,1fr);gap:8px;padding:8px 8px 8px 10px;border-radius:10px;font-size:14px;line-height:1.4;color:#3E4A5C;transition:color .2s,background .2s}
.ar-toc-l a::before{content:"";position:absolute;left:0;top:10px;bottom:10px;width:2px;border-radius:2px;background:transparent;transition:background .2s,box-shadow .2s}
.ar-toc-l a:hover{color:var(--ink);background:rgba(13,22,38,.04)}
.ar-toc-l a.on{color:var(--ink)}
.ar-toc-l a.on::before{background:var(--lime);box-shadow:0 0 10px rgba(21,83,214,.7)}
.ar-toc-n{font-family:var(--mono);font-size:11px;color:var(--muted);padding-top:2px}
.ar-toc-l a.on .ar-toc-n{color:var(--lime)}
.ar-rail-cta{padding:20px;border-radius:18px;border:1px solid var(--line);background:linear-gradient(160deg,color-mix(in srgb,var(--acc) 12%,transparent),rgba(255,255,255,.6) 60%)}
.ar-rail-k{font-family:var(--mono);font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--acc)}
.ar-rail-t{margin:8px 0 6px;font-family:var(--serif);font-size:24px;line-height:1.1}
.ar-rail-cta .bk-textlink{font-size:14px}

.ar-toc-m{display:none;position:sticky;top:calc(var(--toc-top) - 24px);z-index:5;margin:0 0 32px;border-radius:16px;border:1px solid var(--line2);background:rgba(255,255,255,.86);
 backdrop-filter:blur(16px) saturate(140%);-webkit-backdrop-filter:blur(16px) saturate(140%);box-shadow:0 20px 40px -24px rgba(13,22,38,.18)}
.ar-toc-m summary{list-style:none;display:flex;align-items:center;gap:12px;min-height:52px;padding:0 16px;cursor:pointer}
.ar-toc-m summary::-webkit-details-marker{display:none}
.ar-toc-m-cur{flex:1;min-width:0;font-size:14.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--ink)}
.ar-toc-chev{transition:transform .25s}
.ar-toc-m[open] .ar-toc-chev{transform:rotate(180deg)}
.ar-toc-m nav{max-height:min(60vh,420px);overflow:auto;padding:4px 8px 12px;border-top:1px solid var(--line)}

/* prose */
.ar-prose{font-size:19px;line-height:1.75;color:var(--body)}
.ar-prose>*+*{margin-top:1.15em}
.ar-p{max-width:68ch;text-wrap:pretty}
.ar-p strong,.ar-prose li strong{color:var(--ink);font-weight:600}
.ar-p em{font-style:italic;color:#0D1626}
.ar-lede{font-size:1.16em;line-height:1.62;color:var(--ink)}
.ar-lede::first-letter{float:left;font-family:var(--serif);font-size:4.6em;line-height:.82;margin:.06em .1em 0 -.02em;color:var(--ink);
 background:linear-gradient(160deg,#0D1626 20%,var(--acc));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.ar-h2{font-family:var(--serif);font-weight:400;font-size:clamp(32px,3.6vw,46px);line-height:1.06;letter-spacing:-.015em;color:var(--ink);text-wrap:balance;
 position:relative;padding-top:30px;scroll-margin-top:110px}
.ar-prose .ar-h2{margin-top:2.3em}
.ar-h2::before{content:"";position:absolute;left:0;top:0;width:44px;height:2px;border-radius:2px;background:linear-gradient(90deg,var(--lime),var(--blue));box-shadow:0 0 12px rgba(21,83,214,.45)}
.ar-h3{font-family:var(--sans);font-weight:600;font-size:22px;line-height:1.3;letter-spacing:-.01em;color:var(--ink);scroll-margin-top:110px}
.ar-prose .ar-h3{margin-top:1.8em}
.ar-h4{font-weight:600;font-size:18px;color:var(--ink)}
.ar-prose .ar-h2+*,.ar-prose .ar-h3+*{margin-top:.7em}
.ar-ul,.ar-ol{max-width:66ch;display:grid;gap:.55em;padding-left:0}
.ar-ul li{position:relative;padding-left:1.6em}
.ar-ul li::before{content:"";position:absolute;left:.25em;top:.72em;width:7px;height:7px;border-radius:50%;border:1.5px solid var(--acc);box-shadow:0 0 8px color-mix(in srgb,var(--acc) 60%,transparent)}
.ar-ol{counter-reset:ar}
.ar-ol li{position:relative;padding-left:2.2em;counter-increment:ar}
.ar-ol li::before{content:counter(ar,decimal-leading-zero);position:absolute;left:0;top:.28em;font-family:var(--mono);font-size:.72em;color:var(--acc)}
.ar-prose code{font-family:var(--mono);font-size:.86em;padding:.1em .4em;border-radius:6px;background:rgba(13,22,38,.07);border:1px solid var(--line)}
.ar-pre{max-width:100%;overflow:auto;padding:18px 20px;border-radius:14px;background:#FFFFFF;border:1px solid var(--line);font-size:14px;line-height:1.6}
.ar-pre code{background:none;border:0;padding:0}
.ar-fig img{width:100%;border-radius:16px;border:1px solid var(--line)}
.ar-fig figcaption{margin-top:10px;font-family:var(--mono);font-size:12px;color:var(--muted)}
.ar-hr{display:flex;justify-content:center;padding:1.2em 0}
.ar-hr-mark{width:40px;height:34px;opacity:.8}
.ar-bq{max-width:64ch;padding:2px 0 2px 24px;border-left:2px solid var(--acc);color:#0D1626;font-style:italic}
.ar-tablewrap{max-width:100%;overflow-x:auto;border-radius:16px;border:1px solid var(--line)}
.ar-table{width:100%;border-collapse:collapse;font-size:15.5px;line-height:1.5}
.ar-table th{font-family:var(--mono);font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--sky);font-weight:500;background:rgba(255,255,255,.9)}
.ar-table th,.ar-table td{padding:13px 16px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
.ar-table tbody tr:nth-child(even){background:rgba(13,22,38,.025)}

/* links: always underlined, always in a brand color, with a glow on hover. Blog and external links are sky, links to
   ekaistone.com are lime, external ones carry an arrow. Framed words (.ar-frame) have no underline and stay ink. */
.ar-a{color:var(--sky);font-weight:500;text-decoration:underline;text-decoration-color:color-mix(in srgb,var(--sky) 60%,transparent);text-decoration-thickness:1.5px;text-underline-offset:4px;
 text-decoration-skip-ink:auto;border-radius:3px;transition:color .2s,text-decoration-color .2s,text-shadow .3s,text-decoration-thickness .2s,background-color .2s}
.ar-a:hover{color:#0D1626;text-decoration-color:var(--sky);text-decoration-thickness:2px;text-shadow:0 0 18px rgba(21,83,214,.75);background-color:rgba(21,83,214,.08)}
.ar-a--main{color:var(--lime);text-decoration-color:color-mix(in srgb,var(--lime) 60%,transparent)}
.ar-a--main:hover{color:#0D1626;text-decoration-color:var(--lime);text-shadow:0 0 18px rgba(21,83,214,.7);background-color:rgba(21,83,214,.08)}
.ar-a--ext::after{content:"\u2197";display:inline-block;margin-left:.15em;font-size:.78em;color:var(--sky);text-decoration:none;transform:translateY(-.1em)}
.ar-frame .ar-a{color:inherit}
.ar-src .ar-a{font-weight:400}

/* framed word */
.ar-frame{position:relative;padding:.02em .3em;margin:0 .04em;border-radius:7px;color:var(--ink);font-weight:500;
 border:1px solid transparent;-webkit-box-decoration-break:clone;box-decoration-break:clone;
 background:linear-gradient(rgba(255,255,255,.92),rgba(255,255,255,.92)) padding-box,conic-gradient(from var(--ar-ang),var(--lime),var(--sky),var(--or),var(--blue),var(--lime)) border-box;
 box-shadow:0 0 18px -6px color-mix(in srgb,var(--lime) 55%,transparent);animation:arSpin 7s linear infinite}
@keyframes arSpin{to{--ar-ang:360deg}}
.ar[data-still="true"] .ar-frame{animation:none}

/* footnotes */
.ar-fn{font-family:var(--mono);font-size:.62em;line-height:0;margin-left:.12em}
.ar-fn a{display:inline-flex;align-items:center;justify-content:center;min-width:1.6em;height:1.6em;padding:0 .3em;border-radius:99px;border:1px solid rgba(21,83,214,.35);color:var(--sky);
 background:rgba(21,83,214,.06);transition:background .2s,color .2s,box-shadow .3s;vertical-align:.2em}
.ar-fn a:hover{background:var(--sky);color:#F5F0E6;box-shadow:0 0 14px rgba(21,83,214,.6)}
.ar-srclink{font-family:var(--mono);font-size:11.5px;letter-spacing:.06em;color:var(--sky);text-decoration:underline;text-decoration-color:rgba(21,83,214,.4);text-underline-offset:3px}
.ar-srclink:hover{color:var(--ink)}
:target{scroll-margin-top:110px}

/* tldr */
.ar-tldr{position:relative;margin-top:2em!important;margin-bottom:.4em;padding:26px 28px 24px;border-radius:22px;border:1px solid rgba(21,83,214,.28);
 background:radial-gradient(420px 220px at 100% 0%,rgba(21,83,214,.09),transparent 70%),linear-gradient(180deg,rgba(255,255,255,.82),rgba(255,255,255,.82));
 backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 30px 70px -45px rgba(13,22,38,.19),inset 0 1px 0 rgba(255,255,255,.06)}
.ar-tldr-k{display:flex;align-items:center;gap:12px;margin-bottom:14px;font-family:var(--mono);font-size:11.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
.ar-tldr-badge{padding:4px 10px;border-radius:99px;background:var(--lime);color:#FFFFFF;font-weight:500;letter-spacing:.1em}
.ar-tldr-b{font-size:.93em;line-height:1.6;color:var(--ink)}
.ar-tldr-b .ar-ul{gap:.7em}
.ar-tldr-b .ar-ul li::before{border:0;width:12px;height:7px;border-radius:0;border-left:1.7px solid var(--lime);border-bottom:1.7px solid var(--lime);transform:rotate(-45deg);top:.55em;left:.1em;box-shadow:none}
.ar-tldr-b>*+*{margin-top:.8em}

/* callout */
.ar-callout{--tone:var(--lime);position:relative;padding:22px 24px 22px 26px;border-radius:18px;border:1px solid color-mix(in srgb,var(--tone) 30%,transparent);
 background:linear-gradient(135deg,color-mix(in srgb,var(--tone) 9%,transparent),rgba(255,255,255,.7) 55%);overflow:hidden}
.ar-callout::before{content:"";position:absolute;left:0;top:16px;bottom:16px;width:3px;border-radius:0 3px 3px 0;background:var(--tone);box-shadow:0 0 14px var(--tone)}
.ar-callout.t-orange{--tone:var(--or)}
.ar-callout.t-blue{--tone:var(--blue)}
.ar-callout-t{font-family:var(--mono);font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--tone);margin-bottom:8px}
.ar-callout-b{font-size:.96em;color:var(--ink)}
.ar-callout-b>*+*{margin-top:.7em}

/* stat */
.ar-stat{position:relative;display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:8px 28px;padding:28px 30px;border-radius:22px;border:1px solid var(--line2);
 background:radial-gradient(360px 200px at 0% 50%,color-mix(in srgb,var(--acc) 14%,transparent),transparent 70%),rgba(255,255,255,.75);overflow:hidden}
.ar-stat-v{font-family:var(--serif);font-size:clamp(64px,8vw,104px);line-height:.9;letter-spacing:-.03em;white-space:nowrap;
 background:linear-gradient(150deg,#0D1626 10%,var(--lime) 55%,var(--sky));-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent}
.ar-stat figcaption{display:grid;gap:8px;align-content:center}
.ar-stat-l{font-size:17px;line-height:1.45;color:var(--ink)}
.ar-stat-c{font-size:15px;color:var(--soft)}

/* steps */
.ar-steps{padding:6px 0}
.ar-steps-t{font-family:var(--mono);font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--sky);margin-bottom:14px}
.ar-steps-l{position:relative;display:grid;gap:0}
.ar-steps-l::before{content:"";position:absolute;left:21px;top:22px;bottom:22px;width:1px;background:linear-gradient(180deg,var(--lime),rgba(30,107,255,.5),transparent)}
.ar-steps-l li{position:relative;display:grid;grid-template-columns:44px minmax(0,1fr);gap:18px;align-items:start;padding:12px 0}
.ar-steps-n{position:relative;z-index:1;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;border:1px solid rgba(21,83,214,.45);background:#FFFFFF;
 font-family:var(--mono);font-size:13px;color:var(--lime);box-shadow:0 0 18px -6px rgba(21,83,214,.6)}
.ar-steps-x{padding-top:8px;color:var(--ink)}

/* compare */
.ar-cmp{border-radius:20px;border:1px solid var(--line2);overflow:hidden;background:rgba(255,255,255,.7)}
.ar-cmp table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:16px;line-height:1.5}
.ar-cmp th{padding:16px 20px;font-family:var(--mono);font-size:12px;letter-spacing:.12em;text-transform:uppercase;font-weight:500;text-align:left;border-bottom:1px solid var(--line2)}
.ar-cmp th.l{color:var(--muted)}
.ar-cmp th.r{color:var(--lime);background:linear-gradient(180deg,rgba(21,83,214,.08),transparent)}
.ar-cmp td{padding:14px 20px;vertical-align:top;border-bottom:1px solid var(--line)}
.ar-cmp tr:last-child td{border-bottom:0}
.ar-cmp td.l{color:var(--soft)}
.ar-cmp td.r{color:var(--ink);background:rgba(21,83,214,.025);border-left:1px solid var(--line)}

/* pull quote */
.ar-pq{position:relative;margin:2.2em -24px!important;padding:36px 40px 36px;border-radius:26px;overflow:hidden;
 background:radial-gradient(500px 260px at 100% 0%,color-mix(in srgb,var(--acc) 16%,transparent),transparent 70%),radial-gradient(400px 240px at 0% 100%,rgba(30,107,255,.12),transparent 70%),#FFFFFF;
 border:1px solid var(--line2)}
.ar-pq-mark{display:block;width:44px;height:33px;margin-bottom:18px;fill:var(--lime);opacity:.85;filter:drop-shadow(0 0 14px rgba(21,83,214,.45))}
.ar-pq blockquote{position:relative;font-family:var(--serif);font-size:clamp(28px,3.5vw,42px);line-height:1.14;letter-spacing:-.01em;color:var(--ink);text-wrap:balance}
.ar-pq blockquote p{max-width:none}
.ar-pq blockquote>*+*{margin-top:.5em}
.ar-pq figcaption{display:flex;flex-wrap:wrap;align-items:center;gap:10px 14px;margin-top:22px;font-family:var(--mono);font-size:12.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--sky)}
.ar-pq cite{font-style:normal}
.ar-pq-rule{width:28px;height:1px;background:var(--sky)}
.ar-pq.own blockquote{font-style:italic}
.ar-pq-vid{display:inline-flex;align-items:center;gap:8px;min-height:32px;padding:0 12px 0 10px;border-radius:99px;border:1px solid rgba(21,83,214,.4);background:rgba(21,83,214,.07);
 color:var(--lime);letter-spacing:.08em;text-decoration:none;transition:background .25s,border-color .25s,box-shadow .25s}
.ar-pq-vid:hover,.ar-pq-vid:focus-visible{background:rgba(21,83,214,.14);border-color:rgba(21,83,214,.75);box-shadow:0 0 18px -4px rgba(21,83,214,.6)}
.ar-pq-vid .ar-play-ic{width:13px;height:13px;fill:currentColor}

/* creator video: lite YouTube embed */
.ar-vid{position:relative;margin-top:2.1em!important;margin-bottom:.4em}
.ar-vid-frame{position:relative;aspect-ratio:16 / 9;border-radius:22px;overflow:hidden;background:#070B13;isolation:isolate;
 border:1px solid var(--line2);box-shadow:0 40px 90px -50px rgba(0,0,0,.95),0 0 0 1px rgba(4,7,13,.6),inset 0 1px 0 rgba(255,255,255,.06)}
.ar-vid-frame::after{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;pointer-events:none;z-index:3;
 background:linear-gradient(135deg,rgba(139,108,255,.5),transparent 32%,transparent 68%,rgba(166,218,255,.45));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.ar-vid-poster{position:absolute;inset:0;display:block;cursor:pointer;color:var(--ink);text-decoration:none;-webkit-tap-highlight-color:transparent}
.ar-vid-img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.01);transition:transform 1.2s cubic-bezier(.16,1,.3,1),filter .6s;filter:saturate(.92) brightness(.86)}
.ar-vid-shade{position:absolute;inset:0;background:radial-gradient(60% 70% at 50% 50%,transparent 30%,rgba(4,7,13,.5)),linear-gradient(180deg,rgba(4,7,13,.1) 40%,rgba(4,7,13,.78))}
.ar-vid-play{position:absolute;left:50%;top:50%;z-index:2;display:grid;place-items:center;width:76px;height:76px;margin:-38px 0 0 -38px;border-radius:50%;
 background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.22),rgba(14,20,31,.55) 70%);border:1px solid rgba(255,255,255,.28);
 backdrop-filter:blur(12px) saturate(1.4);-webkit-backdrop-filter:blur(12px) saturate(1.4);
 box-shadow:0 0 0 8px rgba(139,108,255,.10),0 0 44px -6px rgba(139,108,255,.65),inset 0 1px 0 rgba(255,255,255,.25);transition:transform .5s cubic-bezier(.16,1,.3,1),box-shadow .5s}
.ar-vid-play .ar-play-ic{width:30px;height:30px;margin-left:4px;fill:#fff;filter:drop-shadow(0 2px 8px rgba(0,0,0,.4))}
.ar-vid-play::after{content:"";position:absolute;inset:-9px;border-radius:50%;border:1px solid rgba(139,108,255,.45);animation:arRing 3.2s ease-in-out infinite}
.ar-vid-hint{position:absolute;left:18px;bottom:16px;z-index:2;font-family:var(--mono);font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:rgba(232,236,241,.82);
 padding:6px 10px;border-radius:99px;background:rgba(4,7,13,.55);border:1px solid rgba(216,231,242,.14);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.ar-vid-poster:hover .ar-vid-img,.ar-vid-poster:focus-visible .ar-vid-img{transform:scale(1.04);filter:saturate(1) brightness(.95)}
.ar-vid-poster:hover .ar-vid-play,.ar-vid-poster:focus-visible .ar-vid-play{transform:scale(1.08);box-shadow:0 0 0 10px rgba(139,108,255,.16),0 0 60px -4px rgba(139,108,255,.8),inset 0 1px 0 rgba(255,255,255,.3)}
.ar-vid-poster:focus-visible{outline:none}
.ar-vid-poster:focus-visible::before{content:"";position:absolute;inset:4px;z-index:4;border-radius:18px;box-shadow:0 0 0 2px var(--lime)}
.ar-vid-if{position:absolute;inset:0;width:100%;height:100%;border:0;display:block;background:#000}
.ar-vid-cap{display:grid;gap:8px;margin-top:16px;padding:0 4px}
.ar-vid-k{display:flex;flex-wrap:wrap;align-items:center;gap:6px 0;font-family:var(--mono);font-size:11.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}
.ar-vid-badge{display:inline-flex;align-items:center;gap:6px;padding:4px 10px 4px 8px;border-radius:99px;border:1px solid rgba(21,83,214,.35);background:rgba(21,83,214,.07);color:var(--lime);margin-right:12px}
.ar-vid-badge .ar-play-ic{width:11px;height:11px;fill:currentColor}
.ar-vid-ch{color:var(--sky)}
.ar-vid-ch+.ar-vid-d::before{content:"/";margin:0 10px;color:var(--line2)}
.ar-vid-t{font-family:var(--serif);font-size:clamp(23px,2.4vw,28px);line-height:1.14;letter-spacing:-.01em;color:var(--ink);text-wrap:balance}
.ar-vid-x{font-size:16px;line-height:1.6;color:var(--soft);max-width:64ch}
.ar-vid-x>*+*{margin-top:.6em}
.ar-vid-x .ar-lede{font-size:inherit;line-height:inherit;color:inherit}
.ar-vid-x .ar-lede::first-letter{float:none;font:inherit;margin:0;-webkit-text-fill-color:currentColor;background:none}
.ar-vid-link{justify-self:start;display:inline-flex;align-items:center;gap:6px;min-height:32px;font-family:var(--mono);font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--sky);
 text-decoration:underline;text-decoration-color:rgba(21,83,214,.35);text-underline-offset:4px;transition:color .2s}
.ar-vid-link:hover{color:var(--ink)}
.ar-vid-link svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.ar[data-still="true"] .ar-vid-play::after{animation:none}

/* inline cta */
.ar-cti{display:flex;align-items:center;justify-content:space-between;gap:18px 24px;padding:20px 22px 20px 26px;border-radius:20px;border:1px solid rgba(21,83,214,.3);
 background:linear-gradient(100deg,rgba(21,83,214,.08),rgba(255,255,255,.7) 60%);flex-wrap:wrap}
.ar-cti-x{flex:1 1 280px;font-size:.95em;color:var(--ink)}
.ar-cti-b{min-height:48px;padding:0 22px;font-size:15px}

/* end matter */
.ar-disc{max-width:68ch;font-size:14px!important;line-height:1.6;color:var(--muted);padding-top:1em;border-top:1px solid var(--line)}
.ar-sign{display:flex;flex-direction:column;gap:2px;margin-top:2em!important;font-family:var(--serif);font-size:30px;line-height:1.1;color:var(--ink)}
.ar-sign span{font-style:italic;color:var(--sky);font-size:.9em}
.ar-faq{margin-top:72px}
.ar-faq-list{margin-top:22px;border-top:1px solid var(--line)}
.ar-faq-i{border-bottom:1px solid var(--line)}
.ar-faq-i summary{list-style:none;display:flex;align-items:center;justify-content:space-between;gap:18px;min-height:64px;padding:16px 4px;cursor:pointer}
.ar-faq-i summary::-webkit-details-marker{display:none}
.ar-faq-i h3{font-family:var(--sans);font-size:18px;font-weight:500;line-height:1.4;color:var(--ink)}
.ar-faq-pm{position:relative;flex:none;width:30px;height:30px;border-radius:50%;border:1px solid var(--line2);transition:border-color .2s,background .2s}
.ar-faq-pm::before,.ar-faq-pm::after{content:"";position:absolute;left:50%;top:50%;width:11px;height:1.5px;margin:-.75px 0 0 -5.5px;background:var(--ink);transition:transform .3s}
.ar-faq-pm::after{transform:rotate(90deg)}
.ar-faq-i[open] .ar-faq-pm{border-color:var(--lime);background:rgba(21,83,214,.08)}
.ar-faq-i[open] .ar-faq-pm::after{transform:rotate(0)}
.ar-faq-i summary:hover h3{color:#0D1626}
.ar-faq-a{padding:0 48px 22px 4px;font-size:17px;line-height:1.7;color:var(--soft)}
.ar-faq-i::details-content{block-size:0;overflow:hidden;transition:block-size .35s cubic-bezier(.16,1,.3,1),content-visibility .35s allow-discrete}
.ar-faq-i[open]::details-content{block-size:auto}
.ar-src{margin-top:64px}
.ar-src ol{display:grid;gap:4px;margin-top:20px}
.ar-src li{display:grid;grid-template-columns:32px minmax(0,1fr);gap:12px;padding:12px 10px;border-radius:12px;font-size:15px;line-height:1.5;transition:background .4s}
.ar-src li:target{background:rgba(21,83,214,.08)}
.ar-src-n{font-family:var(--mono);font-size:12px;color:var(--sky);padding-top:3px}
.ar-src .ar-a{word-break:break-word}
.ar-src-m{margin-top:3px;font-family:var(--mono);font-size:12px;color:var(--muted);display:flex;flex-wrap:wrap;align-items:center;gap:6px}
.ar-src-back{display:inline-flex;align-items:center;gap:1px;color:var(--sky);min-width:24px;min-height:24px;justify-content:center}
.ar-src-play{display:inline-grid;place-items:center;width:20px;height:20px;margin-right:8px;vertical-align:-3px;border-radius:6px;border:1px solid rgba(21,83,214,.4);background:rgba(21,83,214,.08)}
.ar-src-play .ar-play-ic{width:10px;height:10px;margin-left:1px;fill:var(--lime)}
.ar-src-ch{color:var(--sky)}
.ar-src-ch::after{content:"/";margin-left:6px;color:var(--line2)}
.ar-src-back svg{width:14px;height:14px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.ar-endshare{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;margin:56px 0 28px;padding-top:24px;border-top:1px solid var(--line)}
.ar-tags{display:flex;flex-wrap:wrap;gap:8px}
.ar-tags li{font-family:var(--mono);font-size:11.5px;letter-spacing:.06em;color:var(--soft);padding:6px 11px;border-radius:99px;border:1px solid var(--line)}
.ar-end{margin-top:clamp(64px,8vw,110px)}
.ar-end .bk-cta{max-width:1100px;margin:0 auto}
.ar-rel{margin-top:clamp(64px,8vw,110px)}
.ar-rel-head{max-width:1100px;margin:0 auto 26px;display:flex;align-items:flex-end;justify-content:space-between;gap:16px;flex-wrap:wrap}
.ar-rel-t{font-family:var(--serif);font-weight:400;font-size:clamp(34px,4vw,48px);line-height:1}
.ar-rel-grid{max-width:1100px;margin:0 auto;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:28px}

/* charts and diagrams */
.ar-viz{position:relative;margin-top:2em!important;margin-bottom:.4em;padding:24px 26px 20px;border-radius:22px;border:1px solid var(--line2);overflow:hidden;
 background:radial-gradient(520px 260px at 100% 0%,rgba(30,107,255,.1),transparent 70%),radial-gradient(420px 240px at 0% 100%,rgba(21,83,214,.07),transparent 70%),linear-gradient(180deg,rgba(255,255,255,.82),rgba(255,255,255,.86));
 backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:0 34px 80px -50px rgba(13,22,38,.19),inset 0 1px 0 rgba(255,255,255,.06)}
.ar-viz::before{content:"";position:absolute;inset:0;border-radius:inherit;padding:1px;pointer-events:none;
 background:linear-gradient(135deg,rgba(21,83,214,.45),transparent 30%,transparent 70%,rgba(21,83,214,.4));-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.ar-viz-head{display:grid;gap:10px;margin-bottom:22px}
.ar-viz-k{display:flex;flex-wrap:wrap;align-items:center;gap:8px 10px;font-family:var(--mono);font-size:11.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--sky)}
.ar-viz-ic{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:8px;border:1px solid rgba(21,83,214,.3);background:rgba(21,83,214,.06)}
.ar-viz-ic svg{width:15px;height:15px;fill:none;stroke:var(--lime);stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.ar-viz-unit{color:var(--muted);letter-spacing:.1em}
.ar-viz-unit::before{content:"/";margin-right:10px;color:var(--line2)}
.ar-viz-ex{padding:4px 10px;border-radius:99px;border:1px solid rgba(194,85,26,.55);background:rgba(194,85,26,.1);color:#C2551A;letter-spacing:.08em;font-size:10.5px}
.ar-viz-t{font-family:var(--serif);font-size:clamp(24px,2.6vw,30px);line-height:1.12;letter-spacing:-.01em;color:var(--ink);text-wrap:balance;text-transform:none}
.ar-viz-src{margin-top:18px;padding-top:12px;border-top:1px solid var(--line);font-size:13px;line-height:1.5}
.ar-viz-src .ar-srclink{letter-spacing:.02em}

/* bar */
.ar-bars{display:grid;gap:14px}
.ar-bars li{display:grid;grid-template-columns:minmax(0,30%) minmax(0,1fr) auto;align-items:center;gap:14px}
.ar-bar-l{font-size:15px;line-height:1.35;color:var(--soft)}
.ar-bar-track{position:relative;height:14px;border-radius:99px;background:rgba(13,22,38,.06);box-shadow:inset 0 0 0 1px rgba(13,22,38,.05);overflow:hidden}
.ar-bar-fill{position:absolute;inset:0 auto 0 0;width:calc(var(--w) * 100%);border-radius:inherit;transform-origin:0 50%;
 background:linear-gradient(90deg,rgba(30,107,255,.55),var(--sky));box-shadow:0 0 18px -4px rgba(21,83,214,.55)}
.ar-bars li.top .ar-bar-fill{background:linear-gradient(90deg,var(--blue),var(--lime));box-shadow:0 0 22px -2px rgba(21,83,214,.6)}
.ar-bars li.top .ar-bar-l{color:var(--ink)}
.ar-bar-v{min-width:4ch;text-align:right;font-family:var(--mono);font-size:14px;color:var(--ink);font-variant-numeric:tabular-nums}
.ar-bars li.top .ar-bar-v{color:var(--lime)}
.ar-pre .ar-bar-fill{transform:scaleX(0)}
.ar-pre .ar-bar-v{opacity:0}
.ar-in .ar-bar-fill{transition:transform 1.2s cubic-bezier(.16,1,.3,1) calc(var(--i) * 90ms)}
.ar-in .ar-bar-v{transition:opacity .6s ease calc(var(--i) * 90ms + .5s)}

/* line */
.ar-line{padding:8px 4px 0}
.ar-line-plot{position:relative;height:clamp(180px,26vw,240px);margin-top:26px}
.ar-line-grid{position:absolute;inset:8% 0 0 0;display:flex;flex-direction:column;justify-content:space-between}
.ar-line-grid i{height:1px;background:linear-gradient(90deg,transparent,rgba(13,22,38,.09) 8%,rgba(13,22,38,.09) 92%,transparent)}
.ar-line-svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.ar-line-path{fill:none;stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 6px rgba(21,83,214,.45))}
.ar-line-pt{position:absolute;width:12px;height:12px;margin:-6px 0 0 -6px;border-radius:50%;background:#FFFFFF;border:2px solid var(--sky);box-shadow:0 0 12px rgba(21,83,214,.6)}
.ar-line-pt.top{border-color:var(--lime);box-shadow:0 0 16px rgba(21,83,214,.75)}
.ar-line-pt b{position:absolute;left:50%;bottom:calc(100% + 6px);transform:translateX(-50%);white-space:nowrap;font-family:var(--mono);font-size:12px;font-weight:500;color:var(--ink);
 padding:2px 7px;border-radius:7px;background:rgba(255,255,255,.85);border:1px solid var(--line)}
.ar-line-pt.top b{color:var(--lime);border-color:rgba(21,83,214,.4)}
.ar-line-pt.first b{left:-4px;transform:none}
.ar-line-pt.last b{left:auto;right:-4px;transform:none}
.ar-line-x{position:relative;height:36px;margin-top:12px;border-top:1px solid var(--line2)}
.ar-line-x span{position:absolute;top:10px;transform:translateX(-50%);font-family:var(--mono);font-size:11.5px;letter-spacing:.04em;color:var(--muted);white-space:nowrap}
.ar-line-x span:first-child{transform:none}
.ar-line-x span:last-child{transform:translateX(-100%)}
.ar-line-x span:only-child{transform:translateX(-50%)}
.ar-pre .ar-line-svg{clip-path:inset(0 100% 0 0)}
.ar-pre .ar-line-pt{opacity:0;transform:scale(.4)}
.ar-in .ar-line-svg{clip-path:inset(0 0 0 0);transition:clip-path 1.6s cubic-bezier(.65,0,.35,1)}
.ar-in .ar-line-pt{transition:opacity .4s ease calc(var(--i) * 140ms + .3s),transform .5s cubic-bezier(.16,1,.3,1) calc(var(--i) * 140ms + .3s)}

/* flow diagram: a row of connected nodes, a column on phones and for long flows */
.ar-flow-l{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));gap:0;counter-reset:none}
.ar-flow-l li{position:relative;display:grid;justify-items:center;align-content:start;gap:14px;padding:0 8px;text-align:center}
.ar-flow-node{position:relative;z-index:1;display:grid;place-items:center;width:52px;height:52px;border-radius:50%;
 background:radial-gradient(circle at 35% 30%,rgba(21,83,214,.22),rgba(255,255,255,.95) 70%);border:1px solid rgba(21,83,214,.45);box-shadow:0 0 0 6px rgba(245,240,230,.9),0 0 26px -6px rgba(21,83,214,.7)}
.ar-flow-node span{font-family:var(--mono);font-size:13px;color:var(--sky)}
.ar-flow-l li.last .ar-flow-node{border-color:rgba(21,83,214,.7);box-shadow:0 0 0 6px rgba(245,240,230,.9),0 0 30px -4px rgba(21,83,214,.75)}
.ar-flow-l li.last .ar-flow-node span{color:var(--lime)}
.ar-flow-node::after{content:"";position:absolute;inset:-7px;border-radius:50%;border:1px solid rgba(21,83,214,.25);animation:arRing 3.2s ease-in-out infinite;animation-delay:calc(var(--i) * .4s)}
@keyframes arRing{0%,100%{transform:scale(.92);opacity:.25}50%{transform:scale(1.06);opacity:.8}}
.ar-flow-link{position:absolute;z-index:0;left:calc(50% + 30px);right:calc(-50% + 30px);top:25px;height:2px;border-radius:2px;overflow:hidden;
 background:linear-gradient(90deg,rgba(21,83,214,.55),rgba(21,83,214,.55));transform-origin:0 50%}
.ar-flow-link::after{content:"";position:absolute;top:-2px;left:0;width:22px;height:6px;border-radius:6px;background:radial-gradient(closest-side,#1553D6,rgba(21,83,214,0));
 animation:arPulse 2.6s cubic-bezier(.45,0,.55,1) infinite;animation-delay:calc(var(--i) * .5s)}
@keyframes arPulse{from{transform:translateX(-24px)}to{transform:translateX(calc(100cqi + 24px))}}
.ar-flow-link{container-type:inline-size}
.ar-flow-x{display:grid;gap:6px}
.ar-flow-t{font-family:var(--serif);font-size:21px;line-height:1.12;color:var(--ink);text-wrap:balance}
.ar-flow-n{font-size:14px;line-height:1.45;color:var(--soft);text-wrap:pretty}
.ar-flow--v .ar-flow-l{grid-template-columns:1fr;gap:0}
.ar-flow--v .ar-flow-l li{grid-template-columns:52px minmax(0,1fr);justify-items:start;gap:18px;padding:0 0 22px;text-align:left}
.ar-flow--v .ar-flow-l li.last{padding-bottom:0}
.ar-flow--v .ar-flow-link{left:25px;right:auto;top:60px;bottom:6px;width:2px;height:auto;background:linear-gradient(180deg,rgba(21,83,214,.55),rgba(21,83,214,.55));transform-origin:50% 0}
.ar-flow--v .ar-flow-link::after{top:0;left:-2px;width:6px;height:22px;animation-name:arPulseV}
@keyframes arPulseV{from{transform:translateY(-24px)}to{transform:translateY(240px)}}
.ar-flow--v .ar-flow-x{padding-top:12px}
.ar-pre .ar-flow-node{opacity:0;transform:scale(.6)}
.ar-pre .ar-flow-x{opacity:0;transform:translateY(10px)}
.ar-pre .ar-flow-link{transform:scaleX(0)}
.ar-flow--v.ar-pre .ar-flow-link{transform:scaleY(0)}
.ar-in .ar-flow-node{transition:opacity .5s ease calc(var(--i) * 260ms),transform .7s cubic-bezier(.16,1,.3,1) calc(var(--i) * 260ms)}
.ar-in .ar-flow-x{transition:opacity .6s ease calc(var(--i) * 260ms + .15s),transform .7s cubic-bezier(.16,1,.3,1) calc(var(--i) * 260ms + .15s)}
.ar-in .ar-flow-link{transition:transform .6s cubic-bezier(.65,0,.35,1) calc(var(--i) * 260ms + .3s)}
.ar[data-still="true"] .ar-flow-node::after,.ar[data-still="true"] .ar-flow-link::after{animation:none;display:none}
.ar-rel-k{font-family:var(--mono);font-size:11.5px;letter-spacing:.14em;text-transform:uppercase;color:var(--sky);margin-bottom:10px}

/* tablet and phone */
@container (max-width:1023px){
 .ar-grid{grid-template-columns:minmax(0,1fr);max-width:720px}
 .ar-rail{display:none}
 .ar-toc-m{display:block}
 .ar-col,.ar-cover{max-width:720px}
 .ar-rel-grid{grid-template-columns:repeat(2,minmax(0,1fr))}
 .ar-rel-grid>:nth-child(3){display:none}
 .ar-pq{margin:2em 0!important}
}
@container (max-width:640px){
 .ar-prose{font-size:17px;line-height:1.72}
 .ar-lede{font-size:1.1em}
 .ar-title{font-size:clamp(38px,11vw,52px);max-width:none}
 .ar-crumbs ol{margin-bottom:20px}
 .ar-crumbs li[aria-current]{display:none}
 .ar-byline{align-items:flex-start}
 .ar-cover{margin-top:28px;border-radius:18px;margin-left:-4px;margin-right:-4px}
 .ar-cover .cv{aspect-ratio:16 / 10!important}
 .ar-cover .cv-img-d{display:none}
 .ar-cover .cv-img-m{display:block}
 .ar-h2{font-size:31px;padding-top:24px}
 .ar-h3{font-size:20px}
 .ar-tldr{padding:20px 18px 18px;border-radius:18px}
 .ar-callout{padding:18px 18px 18px 20px}
 .ar-stat{grid-template-columns:1fr;padding:22px 20px}
 .ar-stat-v{font-size:64px}
 .ar-pq{padding:28px 22px 26px;border-radius:20px}
 .ar-pq-mark{width:36px;height:27px;margin-bottom:14px}
 .ar-cmp thead{display:none}
 .ar-cmp table,.ar-cmp tbody,.ar-cmp tr,.ar-cmp td{display:block;width:100%}
 .ar-cmp tr{padding:14px 16px;border-bottom:1px solid var(--line)}
 .ar-cmp tr:last-child{border-bottom:0}
 .ar-cmp td{padding:4px 0;border:0!important;background:none!important}
 .ar-cmp td::before{content:attr(data-label);display:block;font-family:var(--mono);font-size:10.5px;letter-spacing:.12em;text-transform:uppercase;margin-bottom:2px}
 .ar-cmp td.l::before{color:var(--muted)}
 .ar-cmp td.r::before{color:var(--lime)}
 .ar-cmp td.r{margin-top:8px}
 .ar-cti{padding:18px}
 .ar-cti-b{width:100%}
 .ar-faq-a{padding-right:4px}
 .ar-faq-i h3{font-size:17px}
 .ar-rel-grid{grid-template-columns:1fr}
 .ar-rel-grid>:nth-child(3){display:block}
 .ar-sign{font-size:27px}
 .ar-viz{padding:20px 16px 16px;border-radius:18px}
 .ar-vid{margin-left:-4px!important;margin-right:-4px!important}
 .ar-vid-frame{border-radius:16px}
 .ar-vid-play{width:64px;height:64px;margin:-32px 0 0 -32px}
 .ar-vid-play .ar-play-ic{width:26px;height:26px;margin-left:3px}
 .ar-vid-hint{left:12px;bottom:12px;font-size:10px;padding:5px 9px}
 .ar-vid-cap{padding:0 6px}
 .ar-vid-x{font-size:15.5px}
 .ar-pq figcaption{gap:10px 12px}
 .ar-bars li{grid-template-columns:minmax(0,1fr) auto;gap:6px 12px}
 .ar-bar-l{grid-column:1 / -1;font-size:14px}
 .ar-bar-track{grid-column:1}
 .ar-line-x span{font-size:10.5px}
 .ar-line-x span.minor{display:none}
 .ar-line-pt b{font-size:11px;padding:2px 5px}
 .ar-flow-l{grid-template-columns:1fr;gap:0}
 .ar-flow-l li{grid-template-columns:52px minmax(0,1fr);justify-items:start;gap:16px;padding:0 0 22px;text-align:left}
 .ar-flow-l li.last{padding-bottom:0}
 .ar-flow-link{left:25px;right:auto;top:60px;bottom:6px;width:2px;height:auto;background:linear-gradient(180deg,rgba(21,83,214,.55),rgba(21,83,214,.55));transform-origin:50% 0}
 .ar-flow-link::after{top:0;left:-2px;width:6px;height:22px;animation-name:arPulseV}
 .ar-flow-x{padding-top:12px}
 .ar-pre .ar-flow-link{transform:scaleY(0)}
 .ar-flow-t{font-size:20px}
}
@media (prefers-reduced-motion: reduce){.ar-frame{animation:none}.ar-faq-i::details-content{transition:none}
 .ar-vid-play::after{animation:none}.ar-vid-img,.ar-vid-play{transition:none}
 .ar-flow-node::after,.ar-flow-link::after{animation:none!important;display:none}
 .ar-pre .ar-bar-fill,.ar-pre .ar-flow-link,.ar-pre .ar-line-svg{transform:none;clip-path:none}
 .ar-pre .ar-bar-v,.ar-pre .ar-line-pt,.ar-pre .ar-flow-node,.ar-pre .ar-flow-x{opacity:1;transform:none}}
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

/* "Three ways to work with me", the same block as the bottom of ekaistone.com/about (white section) */
.bk-ways{position:relative;z-index:1;margin-top:clamp(64px,8vw,110px);padding:clamp(72px,9vw,130px) 0;background:#FFFFFF;border-top:1px solid rgba(13,22,38,.1);border-bottom:1px solid rgba(13,22,38,.1)}
.bk-ways-in{max-width:1200px;margin:0 auto;padding:0 40px}
@media (max-width:640px){.bk-ways-in{padding:0 20px}}

.ar-glow{display:none}
.ar-cover{box-shadow:0 40px 80px -50px rgba(13,22,38,.45)}
.bk-author-ph{display:block;border-radius:50%}
.bk-author-n a{color:inherit;text-decoration:none}
.bk-author-n a:hover{color:#1553D6}
/* the telehealth back bar (site snippet) in the Morning colors */
#jrs-th-back{border-color:rgba(21,83,214,.28)!important;background:rgba(21,83,214,.06)!important}
#jrs-th-back .jtb-l{color:#1553D6!important}
#jrs-th-back .jtb-l em{color:#55606F!important}
#jrs-th-back .jtb-b{background:#1553D6!important;color:#FFFFFF!important}
`;
