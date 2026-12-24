import test from "node:test";
import assert from "node:assert/strict";
import { JSDOM } from "jsdom";
import { bestLocator, pickTarget } from "../lib/locator.ts";

function page(html: string) {
  const { window } = new JSDOM(`<!doctype html><body>${html}</body>`);
  Object.assign(globalThis, { window, document: window.document, getComputedStyle: window.getComputedStyle.bind(window) });
  const $ = (s: string) => window.document.querySelector(s) as Element;
  return { $, code: (s: string) => bestLocator($(s), window.document).code, tier: (s: string) => bestLocator($(s), window.document).tier };
}

test("a unique role and name is the first choice", () => {
  const p = page(`<button>Buy now</button><button>Cancel</button>`);
  assert.equal(p.code("button"), "page.getByRole('button', { name: 'Buy now' })");
  assert.equal(p.tier("button"), "role");
});

test("a name inside a longer name becomes exact", () => {
  const p = page(`<a id="a" href="#">Shipping</a><a href="#">Shipping and returns</a>`);
  assert.equal(p.code("#a"), "page.getByRole('link', { name: 'Shipping', exact: true })");
});

test("pointing at an icon picks its button", () => {
  const p = page(`<button aria-label="Close"><svg aria-hidden="true"><path id="i" d="M0 0"/></svg></button>`);
  const el = pickTarget(p.$("#i"));
  assert.equal(el?.tagName, "BUTTON");
  assert.equal(bestLocator(el!).code, "page.getByRole('button', { name: 'Close' })");
});

test("decoration is not pickable", () => {
  const p = page(`<div aria-hidden="true"><p id="d">Decoration</p></div>`);
  assert.equal(pickTarget(p.$("#d")), null);
});

test("a hidden twin does not spoil a good name", () => {
  const p = page(`<a id="a" href="#">Home</a><div aria-hidden="true"><a href="#">Home</a></div><a href="#" style="display:none">Home</a>`);
  assert.equal(p.code("#a"), "page.getByRole('link', { name: 'Home' })");
});

test("a nameless button uses its test id", () => {
  const p = page(`<button data-testid="add-to-cart"><svg aria-hidden="true"></svg></button><button><svg aria-hidden="true"></svg></button>`);
  assert.equal(p.code("button"), "page.getByTestId('add-to-cart')");
  assert.equal(p.tier("button"), "testid");
});

test("plain text is found by its shortest unique start", () => {
  const p = page(`<p id="a">Free, and it runs on your own computer</p><p>Free delivery for every order</p>`);
  assert.equal(p.code("#a"), "page.getByText('Free, and it')");
  assert.equal(p.tier("#a"), "text");
});

test("text shared with hidden copies is not called unique", () => {
  const p = page(`<p id="a">Jira</p><div aria-hidden="true"><p>Jira</p></div>`);
  assert.notEqual(p.code("#a"), "page.getByText('Jira')");
});

test("two identical links are told apart by position", () => {
  const p = page(`<a href="#1">Visit the website</a><a id="b" href="#2">Visit the website</a>`);
  assert.equal(p.code("#b"), "page.getByRole('link', { name: 'Visit the website' }).nth(1)");
});

test("quotes in a name are escaped", () => {
  const p = page(`<button>Don't stop</button>`);
  assert.equal(p.code("button"), "page.getByRole('button', { name: 'Don\\'t stop' })");
});

test("block children and line breaks count as spaces", () => {
  const p = page(`<h1>Aaryan<br>Kumar Saini</h1><a href="#"><div>See</div><div>more</div></a>`);
  assert.equal(p.code("h1"), "page.getByRole('heading', { name: 'Aaryan Kumar Saini' })");
  assert.equal(p.code("a"), "page.getByRole('link', { name: 'See more' })");
});

test("something with no name at all falls back to CSS", () => {
  const p = page(`<div class="swatch" id="only"></div>`);
  assert.equal(p.tier("#only"), "css");
  assert.equal(p.code("#only"), "page.locator('#only')");
});
