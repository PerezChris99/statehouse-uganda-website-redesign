import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const routes = [
  "index.html",
  "presidency.html",
  "state-house.html",
  "public-records.html",
  "about-concept.html",
  "accessibility.html",
  "privacy.html"
];

test("all primary routes exist and contain accessible document structure", async () => {
  for (const route of routes) {
    const source = await readFile(resolve(root, route), "utf8");
    assert.match(source, /<!doctype html>/i, `${route} declares HTML5`);
    assert.match(source, /<html lang="en">/i, `${route} declares its language`);
    assert.match(source, /<title>[^<]+<\/title>/i, `${route} has a title`);
    assert.match(source, /name="description"/i, `${route} has a description`);
    assert.match(source, /name="viewport"/i, `${route} has a viewport`);
    assert.match(source, /class="skip-link"/i, `${route} has a skip link`);
    assert.match(source, /id="main-content"/i, `${route} has a main landmark target`);
    assert.match(source, /not the official State House website/i, `${route} identifies the independent concept`);
    assert.match(source, /assets\/css\/site\.css/i, `${route} loads the shared stylesheet`);
  }
});

test("local navigation destinations resolve to files", async () => {
  for (const route of routes) {
    const source = await readFile(resolve(root, route), "utf8");
    const links = [...source.matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
    for (const href of links) {
      if (!href || href.startsWith("#") || href.startsWith("https://") || href.startsWith("http://") || href.startsWith("mailto:") || href.startsWith("tel:")) continue;
      const path = href.split("#")[0].split("?")[0];
      if (!path || path === "/") continue;
      assert.ok(existsSync(resolve(root, path.replace(/^\.\//, ""))), `${route} links to missing local path: ${href}`);
    }
  }
});

test("public-facing pages do not implement data-submission forms", async () => {
  for (const route of routes) {
    const source = await readFile(resolve(root, route), "utf8");
    assert.doesNotMatch(source, /<form\b/i, `${route} must not collect submissions`);
    assert.doesNotMatch(source, /<input\b/i, `${route} must not expose data-entry controls`);
  }
});

test("shared navigation script and styles are present", async () => {
  const script = await readFile(resolve(root, "assets/js/site.js"), "utf8");
  const styles = await readFile(resolve(root, "assets/css/site.css"), "utf8");
  assert.match(script, /aria-expanded/);
  assert.match(script, /Escape/);
  assert.match(styles, /:focus-visible/);
  assert.match(styles, /prefers-reduced-motion/);
  assert.match(styles, /forced-colors/);
});
