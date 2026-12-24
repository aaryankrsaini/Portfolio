import test from "node:test";
import assert from "node:assert/strict";
import * as content from "../lib/content.ts";

const everything = JSON.stringify(content);

test("nothing the résumé leaves out is claimed", () => {
  for (const word of ["Growly", "Selenium", "Cypress", "CI/CD", "Docker", "SDET"]) {
    assert.ok(!everything.includes(word), `${word} is not on the résumé`);
  }
});

test("links go to the right people", () => {
  assert.equal(content.me.github, "https://github.com/aaryankrsaini");
  assert.ok(!/github\.com\/aaryan-?saini/i.test(everything), "an old or a stranger's GitHub account is linked");
});

test("no phone number is published", () => {
  assert.ok(!/\+91|\b[6-9]\d{4}[ -]?\d{5}\b/.test(everything));
});

test("Saatvik's website and CRM are one project, with sample data stated", () => {
  const saatvik = content.projects.filter((p) => /saatvik/i.test(p.name));
  assert.equal(saatvik.length, 1);
  assert.match(saatvik[0].kind, /website and CRM/i);
  assert.match(saatvik[0].note ?? "", /sample data/);
});
