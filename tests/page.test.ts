import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { jobs, me, projects } from "../lib/content.ts";

/* Faults this site has really had. Each one looked fine on the page. */

const read = (file: string) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const inPublic = (file: string) => existsSync(new URL(`../public${file}`, import.meta.url));

test("no effect is tied to the scroll position", () => {
  // one scroll timeline made Chrome late for 1 frame in 8, on the whole page
  assert.doesNotMatch(read("app/globals.css"), /(animation|view|scroll)-timeline|animation-range/);
});

test("the panels that slide over each other stay solid", () => {
  // a real border-radius made the browser draw every project under the top one
  const rules = [...read("app/globals.css").matchAll(/([^{}]*)\{([^{}]*)\}/g)].filter((r) => /\.slide(,|\s|$)|\.work(,|\s*$)|\.skills(,|\s*$)|\.more(,|\s*$)/m.test(r[1]) && !/\.slide [.a-z]|\.more [a-z]/.test(r[1]));
  assert.ok(rules.length > 3);
  for (const [, selector, body] of rules) assert.doesNotMatch(body, /border-radius/, selector.trim());
});

test("the Contact link does not lead to the footer itself", () => {
  // the footer lies under the page, so the browser takes it to be in view and stays put
  assert.match(read("components/Nav.tsx"), /"#contact"/);
  assert.match(read("app/page.tsx"), /id="contact"/);
  assert.doesNotMatch(read("components/Footer.tsx"), /id="contact"/);
});

test("the changing words do not hide the sentence without JavaScript", () => {
  const rules = [...read("app/globals.css").matchAll(/([^{}]*\.verbs span[^{}]*)\{([^{}]*)\}/g)].filter((r) => /animation/.test(r[2]));
  assert.ok(rules.length > 0);
  for (const [, selector] of rules) assert.match(selector, /\.is-live/);
});

test("every picture is there, in both formats and with its lighter copy", () => {
  for (const { file, small } of projects.flatMap((p) => p.shots)) {
    for (const type of ["avif", "webp"]) {
      assert.ok(inPublic(`/real/${file}.${type}`), `${file}.${type} is missing`);
      if (small) assert.ok(inPublic(`/real/${file}-s.${type}`), `${file}-s.${type} is missing`);
    }
  }
  for (const file of ["/me/stand.avif", "/me/stand.webp", "/me/lean.avif", "/me/lean.webp", "/me/lean-tall.avif", "/me/lean-tall.webp", "/og.jpg", "/icon.svg", me.resume, ...jobs.map((j) => j.logo)]) assert.ok(inPublic(file), `${file} is missing`);
});
