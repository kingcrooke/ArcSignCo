#!/usr/bin/env node
/** Fail if marketing HTML links to legacy service URLs or off-site 404s on same deploy paths. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { REDIRECT_CANDIDATES } from "./services-hub-legacy-map.mjs";

const require = createRequire(import.meta.url);
const { JSDOM } = require("jsdom");

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LEGACY = new Set(
  REDIRECT_CANDIDATES.flatMap(([from]) => [from, from.replace(/\/$/, "")]),
);

const FILES = [
  "index.html",
  "portfolio.html",
  "services/index.html",
  ...fs
    .readdirSync(path.join(root, "services"))
    .filter(d => fs.existsSync(path.join(root, "services", d, "index.html")))
    .map(d => `services/${d}/index.html`),
  "about/index.html",
  "contact/index.html",
  "digital-signage/index.html",
  "sign-repair-maintenance/index.html",
  "restaurant-storefront-signs/index.html",
  "agencies-institutions/index.html",
];

let failures = 0;
const fail = msg => {
  failures++;
  console.log(`FAIL ${msg}`);
};
const pass = msg => console.log(`ok   ${msg}`);

for (const rel of FILES) {
  const fp = path.join(root, rel);
  if (!fs.existsSync(fp)) {
    fail(`${rel} missing`);
    continue;
  }
  const html = fs.readFileSync(fp, "utf8");
  const { document } = new JSDOM(html).window;
  const hrefs = [...document.querySelectorAll("a[href]")].map(a => a.getAttribute("href"));
  for (const href of hrefs) {
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("sms:")) continue;
    if (href.startsWith("http") && !href.includes("arcsignco.com")) continue;
    let pathOnly = href;
    if (pathOnly.includes("arcsignco.com")) {
      try {
        pathOnly = new URL(pathOnly).pathname;
      } catch {
        continue;
      }
    }
    const bare = pathOnly.endsWith("/") && pathOnly.length > 1 ? pathOnly : pathOnly.endsWith("/") ? pathOnly : `${pathOnly}`;
    const bareNo = bare.replace(/\/$/, "") || "/";
    if (LEGACY.has(bare) || LEGACY.has(bareNo) || LEGACY.has(`${bareNo}/`)) {
      fail(`${rel} links to legacy URL ${href}`);
    }
  }
  pass(`${rel} has no legacy service hrefs`);
}

// Redirect target files must exist
for (const [, to] of REDIRECT_CANDIDATES) {
  const file = path.join(root, to.replace(/^\//, ""), "index.html").replace(/\/index\.html\/index\.html/, "/index.html");
  const fixed = path.join(root, to.replace(/^\//, "").replace(/\/$/, ""), "index.html");
  if (!fs.existsSync(fixed)) fail(`redirect target missing file ${to}`);
  else pass(`target exists ${to}`);
}

console.log(failures ? `\n${failures} link check(s) failed` : "\nAll link checks passed");
process.exit(failures ? 1 : 0);