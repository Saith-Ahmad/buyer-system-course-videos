import { parse } from "node-html-parser";
import fs from "node:fs";
import path from "node:path";

const [src, out] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });

const pages = [
  ["index.html", "index"],
  ["1-getting-in-touch.html", "getting-in-touch"],
  ["2-the-meeting.html", "the-meeting"],
  ["3-approval.html", "approval"],
  ["4-finding-the-home.html", "finding-the-home"],
  ["5-contract-to-keys.html", "contract-to-keys"],
  ["6-exits-and-anytime.html", "exits-and-anytime"],
  ["forms.html", "forms"],
  ["money.html", "money"],
  ["rules.html", "rules"],
];
const slugOf = Object.fromEntries(pages);
const BASE = "/docs/buyer";

// Theme mapping: hard-coded colors -> CSS variables that switch in dark mode.
const accent = {
  "#2f6fde": "blue", "#7a4fd6": "violet", "#13865f": "green", "#b8740c": "amber",
  "#0e7490": "teal", "#6b7280": "slate", "#c2413a": "red", "#a8791f": "gold", "#2f5fb8": "blue",
};
const tint = {
  "#eaf1fd": "blue", "#f1ecfc": "violet", "#e6f5ee": "green", "#fbf1df": "amber",
  "#e3f4f8": "teal", "#f0f1f3": "slate", "#fbeceb": "red", "#fbf3e3": "gold",
  "#e9f0fc": "blue", "#e7f3ec": "green", "#fff8e8": "gold",
};
const neutral = {
  "#fff": "var(--surface)", "#ffffff": "var(--surface)", "#f7f6f2": "var(--bg)", "#1d2433": "var(--fg)",
  "#5b6475": "var(--muted)", "#d9d6cc": "var(--line-strong)", "#e3e0d6": "var(--line)", "#ebe9e2": "var(--line)",
  "#e5e3dc": "var(--line)", "#9aa3b2": "var(--faint)", "#8a8f99": "var(--faint)", "#cdeedd": "var(--green-line)",
};
function themeColor(v) {
  const c = v.toLowerCase();
  if (accent[c]) return accent[c] === "gold" ? "var(--gold)" : `var(--${accent[c]}-fg)`;
  if (tint[c]) return tint[c] === "gold" ? "var(--gold-bg)" : `var(--${tint[c]}-bg)`;
  if (neutral[c]) return neutral[c];
  return null;
}

function mapHref(href) {
  if (href.startsWith("#") || /^https?:/.test(href)) return href;
  const [file, hash] = href.split("#");
  const slug = slugOf[file];
  if (slug === undefined) throw new Error("Unknown link " + href);
  return (slug === "index" ? BASE : `${BASE}/${slug}`) + (hash ? `#${hash}` : "");
}

const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
const attrName = (n) => {
  if (n === "class") return "className";
  if (n === "for") return "htmlFor";
  if (n === "crossorigin") return "crossOrigin";
  if (n.startsWith("aria-") || n.startsWith("data-")) return n;
  if (n === "viewbox") return "viewBox";
  if (n === "xmlns:xlink") return "xmlnsXlink";
  if (n.includes(":")) return camel(n.replace(":", "-"));
  return camel(n);
};

function styleToObj(style) {
  const o = {};
  for (const decl of style.split(";")) {
    const i = decl.indexOf(":");
    if (i < 0) continue;
    const k = decl.slice(0, i).trim();
    let v = decl.slice(i + 1).trim();
    const t = /^#[0-9a-f]{3,6}$/i.test(v) ? themeColor(v) : null;
    if (t) v = t;
    o[k.startsWith("--") ? k : camel(k)] = v;
  }
  return o;
}

const VOID = new Set(["br", "img", "input", "hr", "meta", "link", "source", "col", "wbr"]);
const escText = (t) =>
  t.replace(/\{/g, "&#123;").replace(/\}/g, "&#125;").replace(/>/g, "&gt;").replace(/'/g, "&apos;").replace(/"/g, "&quot;");

let usesLink = false;

function emit(node, ctx) {
  if (node.nodeType === 3) return escText(node.rawText);
  if (node.nodeType === 8) return "";
  const tag = node.rawTagName?.toLowerCase();
  if (!tag) return node.childNodes.map((c) => emit(c, ctx)).join("");

  const inMock = ctx.inMock || (tag === "svg" && (node.getAttribute("class") || "").split(/\s+/).includes("mock"));
  const attrs = { ...node.attributes };
  const style = {};
  const parts = [];
  let outTag = tag;

  if (attrs.style) Object.assign(style, styleToObj(attrs.style));
  delete attrs.style;

  // SVG colours outside the phone mock-ups follow the theme.
  if (!inMock) {
    for (const k of ["fill", "stroke", "stop-color"]) {
      if (attrs[k] && /^#[0-9a-f]{3,6}$/i.test(attrs[k])) {
        const t = themeColor(attrs[k]);
        if (t) { style[camel(k)] = t; delete attrs[k]; }
      }
    }
  }

  if (tag === "a" && attrs.href) {
    attrs.href = mapHref(attrs.href);
    if (attrs.href.startsWith("/")) { outTag = "Link"; usesLink = true; }
  }

  for (const [k, v] of Object.entries(attrs)) {
    let val = v;
    if (k === "class") val = v.split(/\s+/).filter(Boolean).map((c) => `d-${c}`).join(" ");
    const name = attrName(k);
    if (val === "" && ["crossorigin", "hidden", "disabled", "checked"].includes(k)) { parts.push(name); continue; }
    parts.push(`${name}=${JSON.stringify(val)}`);
  }
  if (Object.keys(style).length) parts.push(`style={${JSON.stringify(style)} as React.CSSProperties}`);

  const open = `<${outTag}${parts.length ? " " + parts.join(" ") : ""}`;
  if (VOID.has(tag)) return `${open} />`;
  const kids = node.childNodes.map((c) => emit(c, { inMock })).join("");
  if (!kids.trim() && !["textarea"].includes(tag)) return `${open} />`;
  return `${open}>${kids}</${outTag}>`;
}

const meta = [];
for (const [file, slug] of pages) {
  usesLink = false;
  const html = fs.readFileSync(path.join(src, file), "utf8");
  const root = parse(html, { comment: false, blockTextElements: { script: true, style: true } });
  const main = root.querySelector("main");
  const title = root.querySelector("title").text.split("|")[0].trim();
  const hero = main.querySelector("header");
  const description = hero?.querySelector("p")?.text.trim() ?? "";
  const body = main.childNodes.map((c) => emit(c, {})).join("");
  const name = "Doc" + slug.replace(/(^|-)([a-z0-9])/g, (_, __, c) => c.toUpperCase());
  const tsx = `/* Generated from the original HTML guide (scripts/convert-docs.mjs). Edit freely. */
${usesLink ? 'import Link from "next/link";\n' : ""}
export default function ${name}() {
  return (
    <>${body}</>
  );
}
`;
  fs.writeFileSync(path.join(out, `${slug}.tsx`), tsx);
  meta.push({ slug, title, description, file });
}

console.log(meta.map((m) => `${m.slug}: ${m.title}`).join("\n"));
