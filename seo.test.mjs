// Run with node --test seo.test.mjs after npm run build.
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import test from "node:test";

const read = path => readFileSync(path, "utf8");
const metadata = JSON.parse(read("src/metadata.json"));
const site = "https://oendigitals.co.uk";
const output = "dist/public";
const htmlFor = route => read(`${output}${route === "/" ? "" : route}/index.html`);
const escape = text => text.replaceAll("&", "&amp;");

test("sitemap contains only canonical pages and the old complaints URL redirects", () => {
  const urls = [...read(output + "/sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
  assert.deepEqual(urls.sort(), Object.keys(metadata).map(route => site + route).sort());
  assert.ok(urls.includes(site + "/complaints"));
  assert.ok(!existsSync(output + "/complaints-procedure"));
  const rule = JSON.parse(read("vercel.json")).redirects.find(r => r.source === "/complaints-procedure");
  assert.equal(rule.destination, "/complaints");
  assert.equal(rule.statusCode, 301);
});

for (const [route, { title, description }] of Object.entries(metadata)) {
  test(`initial HTML for ${route}`, () => {
    const html = htmlFor(route);
    assert.equal(html.match(/<h1\b/g)?.length, 1);
    assert.equal(html.match(/rel="canonical"/g)?.length, 1);
    assert.ok(html.includes(`rel="canonical" href="${site + route}"`));
    assert.ok(html.includes(`<title>${escape(title)}</title>`));
    assert.ok(html.includes(`name="description" content="${escape(description)}"`));
    assert.ok(html.includes(`property="og:url" content="${site + route}"`));
    assert.match(html, /<footer\b[^]*?href="\/website-design-pembrokeshire"/);
    assert.doesNotMatch(html, /halloween|pumpkin|maximum-scale|complaints-procedure/i);
    for (const [, src] of html.matchAll(/<img [^>]*src="(\/[^"]+)"/g)) {
      assert.ok(existsSync(output + src), src);
    }
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">([^]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
    const business = schemas.find(item => item["@id"] === site + "/#organization");
    assert.equal(business.name, "OEN Digitals");
    assert.equal(business.priceRange, "£150–£3000");
    assert.ok(!business.address.streetAddress && !business.address.postalCode);
  });
}

test("commercial links are available without JavaScript", () => {
  const home = htmlFor("/");
  const nav = home.match(/<nav\b[^]*?<\/nav>/)[0];
  assert.match(nav, /href="\/website-design-pembrokeshire"/);
  assert.match(nav, /href="\/pricing"/);
  assert.match(home, /href="\/website-design-pembrokeshire"[^>]*>Website design for Pembrokeshire businesses</);
  assert.match(htmlFor("/website-design-pembrokeshire"), /Small business websites start at £650[^]*?href="\/pricing"/);
});
