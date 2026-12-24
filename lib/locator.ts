/* The engine behind "Pick an element": given something on the page, find the
   strongest Playwright locator that matches it and nothing else.

   Order of preference: role and name, test id, label, placeholder, text,
   title, and a CSS path as the last resort. Matching follows Playwright's own
   rules: names ignore hidden elements, `name` and `getByText` are
   case-insensitive substrings unless `exact`, and `getByText` returns the
   smallest element that holds the text. */

export type Tier = "role" | "testid" | "label" | "placeholder" | "text" | "alt" | "css";
export type Found = { tier: Tier; code: string };

/** the colours of Aaryan's Locator Picker extension, strongest first */
export const TIERS: Record<Tier, { color: string; ink: string; name: string }> = {
  role: { color: "#8b5cf6", ink: "#ffffff", name: "Role" },
  testid: { color: "#4f46e5", ink: "#ffffff", name: "Test ID" },
  label: { color: "#2563eb", ink: "#ffffff", name: "Label" },
  placeholder: { color: "#15803d", ink: "#ffffff", name: "Placeholder" },
  text: { color: "#eab308", ink: "#1f1300", name: "Text" },
  alt: { color: "#f97316", ink: "#1f0d00", name: "Title" },
  css: { color: "#dc2626", ink: "#ffffff", name: "CSS path" },
};

const quote = (s: string) => `'${s.replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;
const norm = (s: string) => s.replace(/[\u200b\u00ad]/g, "").replace(/\s+/g, " ").trim();
const low = (s: string) => norm(s).toLowerCase();

/* ------------------------------------------------------------- visibility */
/** hidden by itself, not counting its ancestors */
function hiddenHere(el: Element): boolean {
  if (el.getAttribute("aria-hidden") === "true") return true;
  const cs = getComputedStyle(el);
  return cs.display === "none" || cs.visibility === "hidden" || cs.visibility === "collapse";
}

/* -------------------------------------------------------------------- roles */
const TAG_ROLE: Record<string, string> = {
  BUTTON: "button", H1: "heading", H2: "heading", H3: "heading", H4: "heading", H5: "heading", H6: "heading",
  NAV: "navigation", MAIN: "main", UL: "list", OL: "list", LI: "listitem", P: "paragraph", FIGURE: "figure",
  ARTICLE: "article", ASIDE: "complementary", DT: "term", DD: "definition", TEXTAREA: "textbox", SELECT: "combobox",
  SVG: "img", STRONG: "strong", EM: "emphasis", TIME: "time", CODE: "code", BLOCKQUOTE: "blockquote", TABLE: "table",
};
const INPUT_ROLE: Record<string, string> = {
  button: "button", submit: "button", reset: "button", image: "button", checkbox: "checkbox", radio: "radio",
  range: "slider", number: "spinbutton", search: "searchbox", text: "textbox", email: "textbox", tel: "textbox", url: "textbox",
};
const NAMED_BY_CONTENT = new Set([
  "button", "cell", "checkbox", "columnheader", "heading", "link", "menuitem", "option", "radio", "row", "switch", "tab",
]);

export function roleOf(el: Element): string | null {
  const given = el.getAttribute("role")?.trim().split(/\s+/)[0];
  if (given) return given === "none" || given === "presentation" ? null : given;
  const tag = el.tagName.toUpperCase();
  if (tag === "A" || tag === "AREA") return el.hasAttribute("href") ? "link" : null;
  if (tag === "IMG") return el.getAttribute("alt") === "" && !el.getAttribute("title") && !el.getAttribute("aria-label") ? null : "img";
  if (tag === "INPUT") return INPUT_ROLE[(el.getAttribute("type") || "text").toLowerCase()] ?? null;
  if (tag === "SECTION") return el.hasAttribute("aria-label") || el.hasAttribute("aria-labelledby") ? "region" : null;
  if (tag === "HEADER" || tag === "FOOTER") {
    if (el.closest("article, aside, main, nav, section")) return null;
    return tag === "HEADER" ? "banner" : "contentinfo";
  }
  return TAG_ROLE[tag] ?? null;
}

/* -------------------------------------------------------------------- names */
function contentName(el: Element): string {
  let out = "";
  for (const node of Array.from(el.childNodes)) {
    if (node.nodeType === 3) out += node.nodeValue ?? "";
    if (node.nodeType !== 1) continue;
    const child = node as Element;
    if (child.tagName === "BR") out += " ";
    else if (!hiddenHere(child)) {
      const own = child.getAttribute("aria-label") || (child.tagName === "IMG" ? child.getAttribute("alt") : "") || contentName(child);
      out += getComputedStyle(child).display.startsWith("inline") ? own : ` ${own} `;
    }
  }
  return out;
}

function labelsOf(el: Element): string {
  const by = el.getAttribute("aria-labelledby");
  if (by) return norm(by.split(/\s+/).map((id) => el.ownerDocument.getElementById(id)?.textContent ?? "").join(" "));
  const aria = el.getAttribute("aria-label");
  if (aria) return norm(aria);
  return norm(Array.from((el as HTMLInputElement).labels ?? []).map((l) => l.textContent ?? "").join(" "));
}

export function nameOf(el: Element, role = roleOf(el)): string {
  const label = labelsOf(el);
  if (label) return label;
  if (el.tagName === "IMG") return norm(el.getAttribute("alt") ?? "");
  if (role && NAMED_BY_CONTENT.has(role)) {
    const inner = norm(contentName(el));
    if (inner) return inner;
  }
  return norm(el.getAttribute("title") ?? el.getAttribute("placeholder") ?? "");
}

/* -------------------------------------------------------------------- index */
type Entry = { el: Element; role: string; name: string };
let cache: { root: ParentNode; at: number; entries: Entry[] } | null = null;

/** everything under `root` that has a role and is not hidden, in page order */
function index(root: ParentNode): Entry[] {
  if (cache && cache.root === root && Date.now() - cache.at < 1500) return cache.entries;
  const entries: Entry[] = [];
  const walk = (el: Element) => {
    if (hiddenHere(el)) return;
    const role = roleOf(el);
    if (role) entries.push({ el, role, name: nameOf(el, role) });
    for (const child of Array.from(el.children)) walk(child);
  };
  for (const child of Array.from(root.children)) walk(child);
  cache = { root, at: Date.now(), entries };
  return entries;
}

/** the smallest elements holding `needle`, hidden ones included, as Playwright does */
function byText(root: ParentNode, needle: string, exact = false): Element[] {
  const want = low(needle);
  const hits: Element[] = [];
  const walk = (el: Element): boolean => {
    if (/^(script|style|noscript|head|template)$/i.test(el.tagName)) return false;
    const text = norm(el.textContent ?? "");
    if (!text.toLowerCase().includes(want)) return false;
    let below = false;
    for (const child of Array.from(el.children)) below = walk(child) || below;
    const self = !exact || text === norm(needle);
    if (!below && self) hits.push(el);
    return below || self;
  };
  for (const child of Array.from(root.children)) walk(child);
  return hits;
}

const only = (list: Element[], el: Element) => list.length === 1 && list[0] === el;

/* ------------------------------------------------------------------- public */
const PICKABLE =
  "a[href], button, input, textarea, select, summary, img, svg[role], video, h1, h2, h3, h4, h5, h6, p, li, dt, dd, label, figcaption, blockquote, [role], [data-testid]";

/** what a person means when they point at `el`: the button, not the icon in it */
export function pickTarget(el: Element | null, root?: Element): Element | null {
  const control = el?.closest("a[href], button, input, textarea, select, summary");
  const hit = control && (!root || root.contains(control)) ? control : el?.closest(PICKABLE);
  if (!hit || (root && !root.contains(hit)) || hit === root) return null;
  // decoration, unless the search was asked to stay inside that decoration
  const veil = hit.closest('[aria-hidden="true"]');
  return veil && !(root && veil.contains(root)) ? null : hit;
}

export function bestLocator(el: Element, root: ParentNode = el.ownerDocument): Found {
  const entries = index(root);
  const me = entries.find((e) => e.el === el);
  const same = me ? entries.filter((e) => e.role === me.role) : [];
  const loose = me?.name ? same.filter((e) => e.name.toLowerCase().includes(me.name.toLowerCase())) : [];

  if (me?.name) {
    if (loose.length === 1) return { tier: "role", code: `page.getByRole('${me.role}', { name: ${quote(me.name)} })` };
    if (same.filter((e) => e.name === me.name).length === 1) {
      return { tier: "role", code: `page.getByRole('${me.role}', { name: ${quote(me.name)}, exact: true })` };
    }
  } else if (me && same.length === 1) {
    return { tier: "role", code: `page.getByRole('${me.role}')` };
  }

  const all = (selector: string) => Array.from(root.querySelectorAll(selector));
  const testid = el.getAttribute("data-testid");
  if (testid && all("[data-testid]").filter((e) => e.getAttribute("data-testid") === testid).length === 1) {
    return { tier: "testid", code: `page.getByTestId(${quote(testid)})` };
  }

  const label = labelsOf(el);
  if (label && only(all("*").filter((e) => low(labelsOf(e)).includes(low(label))), el)) {
    return { tier: "label", code: `page.getByLabel(${quote(label)})` };
  }

  const placeholder = norm(el.getAttribute("placeholder") ?? "");
  if (placeholder && only(all("[placeholder]").filter((e) => low(e.getAttribute("placeholder")!).includes(low(placeholder))), el)) {
    return { tier: "placeholder", code: `page.getByPlaceholder(${quote(placeholder)})` };
  }

  const text = norm(el.textContent ?? "");
  if (text && !me?.name) {
    const words = text.split(" ");
    for (let n = Math.min(3, words.length); n <= Math.min(words.length, 14); n++) {
      const start = words.slice(0, n).join(" ");
      if (only(byText(root, start), el)) return { tier: "text", code: `page.getByText(${quote(start)})` };
    }
    if (only(byText(root, text, true), el)) return { tier: "text", code: `page.getByText(${quote(text)}, { exact: true })` };
  }

  const title = norm(el.getAttribute("title") ?? "");
  if (title && only(all("[title]").filter((e) => low(e.getAttribute("title")!).includes(low(title))), el)) {
    return { tier: "alt", code: `page.getByTitle(${quote(title)})` };
  }

  if (me?.name) {
    const nth = loose.findIndex((e) => e.el === el);
    return { tier: "role", code: `page.getByRole('${me.role}', { name: ${quote(me.name)} }).nth(${nth})` };
  }
  return { tier: "css", code: `page.locator(${quote(cssPath(el, root))})` };
}

function cssPath(el: Element, root: ParentNode): string {
  if (el.id && root.querySelectorAll(`[id="${el.id}"]`).length === 1) return `#${el.id}`;
  const parts: string[] = [];
  for (let at: Element | null = el; at && at !== root && at.tagName !== "HTML"; at = at.parentElement) {
    if (at !== el && at.id) {
      parts.unshift(`#${at.id}`);
    } else {
      const twins = Array.from(at.parentElement?.children ?? []).filter((c) => c.tagName === at!.tagName);
      parts.unshift(at.tagName.toLowerCase() + (twins.length > 1 ? `:nth-of-type(${twins.indexOf(at) + 1})` : ""));
    }
    const path = parts.join(" > ");
    if (root.querySelectorAll(path).length === 1) return path;
  }
  return parts.join(" > ");
}
