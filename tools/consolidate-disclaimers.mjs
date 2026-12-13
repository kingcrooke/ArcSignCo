#!/usr/bin/env node
/** Remove scattered permit-filing boilerplate on marketing service pages; keep consolidated footer copy. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const SERVICE_SLUGS = [
  "sign-permits-shop-drawings",
  "ada-signs",
  "channel-letters",
  "construction-signs",
  "wayfinding-signs",
  "digital-signage",
  "awnings",
  "window-graphics",
  "vehicle-wraps",
  "traffic-signs",
  "sign-repair-maintenance",
  "restaurant-storefront-signs",
  "blade-signs",
  "design-consulting",
  "agencies-institutions",
  "winter-enclosures",
];

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const FOOTER_DISCLAIMER =
  "Design, shop drawings, ADA packages, and vinyl/window graphics are handled in-house. Large-scale fabrication, permit filing, PE stamping, and licensed electrical or structural installation are executed through licensed trade partners.";

const OLD_FOOTER_RE =
  /<p>Full-service signage for New York[^<]*Arc does not file permits or stamp drawings\.<\/p>/g;

const TRIM_PATTERNS = [
  /\s*Arc does not file permits or stamp drawings\.?\s*/gi,
  /\s*Arc does not file permits or stamp drawings;[^.]*\.\s*/gi,
  /\s*Arc does not file permits; licensed partners file\.?\s*/gi,
  /\s*Arc does not file permits\.?\s*/gi,
  /\s*Larger fabrication and installation are through Arc's licensed partners\. Arc does not file permits or stamp drawings\.?\s*/gi,
  /\s*Arc prints vinyl in-house and coordinates install; electrical or structural work goes through licensed partners\. Arc does not file permits or stamp drawings\.?\s*/gi,
];

const files = [
  "index.html",
  "about/index.html",
  ...SERVICE_SLUGS.map((s) => `${s}/index.html`),
];

function trimBoilerplate(html, label) {
  let out = html;
  for (const re of TRIM_PATTERNS) {
    const before = out;
    out = out.replace(re, " ");
    if (out !== before && label) console.log("trimmed boilerplate in", label);
  }
  out = out.replace(/(<p[^>]*>)\s+/g, "$1");
  out = out.replace(/\s+<\/p>/g, "</p>");
  return out;
}

for (const rel of files) {
  const fp = path.join(root, rel);
  if (!fs.existsSync(fp)) continue;
  let html = fs.readFileSync(fp, "utf8");
  const orig = html;

  html = html.replace(OLD_FOOTER_RE, `<p>${FOOTER_DISCLAIMER}</p>`);
  html = html.replace(
    /<p>Design, shop drawings, ADA packages, and vinyl\/window graphics are handled in-house\. Large-scale fabrication, permit filing, PE stamping, and licensed electrical or structural installation are executed through licensed trade partners\.<\/p>/g,
    `<p>${FOOTER_DISCLAIMER}</p>`,
  );

  if (rel !== "index.html") {
    html = trimBoilerplate(html, rel);
  }

  if (html !== orig) {
    fs.writeFileSync(fp, html);
    console.log("patched disclaimers", rel);
  }
}