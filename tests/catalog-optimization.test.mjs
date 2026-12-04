import assert from "node:assert/strict";
import test from "node:test";

const baseUrl = process.env.BASE_URL ?? "http://localhost:3000";

test("home page has catalog metadata and dimensioned product images", async () => {
  const response = await fetch(baseUrl);
  const html = await response.text();

  assert.equal(response.status, 200);
  assert.match(html, /<title>ShipYard \| Product Catalog<\/title>/);
  assert.match(html, /<meta name="description" content="Browse the ShipYard product catalog\."/);
  assert.match(html, /<img(?=[^>]*alt="Wave Runner Sneakers")(?=[^>]*width="[^"]+")(?=[^>]*height="[^"]+")[^>]*>/);
  assert.equal((html.match(/<img\b/g) ?? []).length, 7);
});

test("product page has product-specific metadata and a lazy reviews trigger", async () => {
  const response = await fetch(`${baseUrl}/products/wave-runner`);
  const html = await response.text();

  assert.equal(response.status, 200);
  assert.match(html, /<title>Wave Runner Sneakers \| ShipYard<\/title>/);
  assert.match(html, /<meta name="description" content="Lightweight running shoes with a grippy sole\."/);
  assert.match(html, /<img(?=[^>]*alt="Wave Runner Sneakers")(?=[^>]*width="[^"]+")(?=[^>]*height="[^"]+")[^>]*>/);
  assert.match(html, /Read customer reviews/);
  assert.doesNotMatch(html, /Sample review: comfortable, lightweight, and supportive on long walks/);
});

test("unknown product routes render the custom not-found page", async () => {
  const response = await fetch(`${baseUrl}/products/does-not-exist`);
  const html = await response.text();

  assert.match(html, /Product not found/);
});

test("each product image is available as a local SVG asset", async () => {
  for (const id of [
    "wave-runner",
    "trail-pack",
    "summit-bottle",
    "field-jacket",
    "pulse-watch",
    "canvas-cap",
    "desk-lamp",
  ]) {
    const response = await fetch(`${baseUrl}/products/${id}.svg`);
    const svg = await response.text();

    assert.equal(response.status, 200, `${id}.svg should be available`);
    assert.match(response.headers.get("content-type") ?? "", /image\/svg\+xml/);
    assert.match(svg, /<svg\b/);
  }
});
