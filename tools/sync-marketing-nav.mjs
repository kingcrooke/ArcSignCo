#!/usr/bin/env node
/** Sync service nav/footer lists and common footer strings across marketing HTML. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const buildPartial = spawnSync(process.execPath, ["tools/build-services-nav-partial.mjs"], {
  cwd: root,
  stdio: "inherit",
});
if (buildPartial.status !== 0) process.exit(buildPartial.status ?? 1);
const ADDRESS_LINE = "1974 Crotona Ave A, Bronx, NY 10457";
const FORM_PRIVACY = '<p class="form-note">By submitting, you agree to our <a href="/privacy/">Privacy Policy</a>.</p>';

const FOOTER_DISCLAIMER =
  "Design, shop drawings, ADA packages, and vinyl/window graphics are handled in-house. Large-scale fabrication, permit filing, PE stamping, and licensed electrical or structural installation are executed through licensed trade partners.";

const MEGA_INNER = fs.readFileSync(path.join(root, "assets/partials/nav-services-mega.html"), "utf8").trim();

const FOOTER_NAV = fs.readFileSync(path.join(root, "assets/partials/footer-services-links.html"), "utf8").trimEnd();

const NAV_ASSETS = `<link rel="stylesheet" href="/assets/css/nav-services-mega.css">
<script src="/assets/js/nav-services.js" defer></script>`;

const files = [
  "index.html",
  "portfolio.html",
  "thank-you.html",
  "404.html",
  "about/index.html",
  "contact/index.html",
  "privacy/index.html",
  "terms/index.html",
  "tools/sign-mockup/index.html",
  "tools/sign-mockup/proof/index.html",
  ...[
    "sign-permits-shop-drawings",
    "ada-signs",
    "channel-letters",
    "construction-signs",
    "wayfinding-signs",
    "digital-signage",
    "awnings",
    "winter-enclosures",
    "window-graphics",
    "vehicle-wraps",
    "traffic-signs",
    "blade-signs",
    "sign-repair-maintenance",
    "restaurant-storefront-signs",
    "design-consulting",
    "agencies-institutions",
  ].map((s) => `${s}/index.html`),
  "services/index.html",
  ...[
    "channel-letters-illuminated",
    "blade-projecting-signs",
    "awnings-canopies",
    "window-graphics",
    "ada-braille-signage",
    "lobby-reception-signs",
    "wayfinding-directories",
    "wall-murals",
    "construction-site-signs",
    "code-submittal-packages",
    "traffic-parking-signs",
    "winter-enclosures-temporary",
    "vehicle-wraps",
    "banners-event-signage",
    "3d-printed-custom-parts",
    "design-consulting",
  ].map((s) => `services/${s}/index.html`),
];

function ensureLegalFooterLinks(html) {
  if (html.includes('href="/privacy/"')) return html;
  return html.replace(/(<a href="\/contact\/"[^>]*>Contact<\/a>\n)/, `$1      <a href="/privacy/">Privacy</a>\n      <a href="/terms/">Terms</a>\n`);
}

function ensureFormPrivacy(html) {
  if (html.includes('href="/privacy/"') && html.includes("form-note") && html.includes("Privacy Policy")) return html;
  return html.replace(
    /(<button[^>]*type="submit"[^>]*>[^<]+<\/button>\s*\n)(\s*<p class="form-note">)/g,
    `$1            ${FORM_PRIVACY}\n$2`,
  );
}

function ensureNavAssets(html) {
  if (html.includes("nav-services-mega.css")) return html;
  if (html.includes("</head>")) return html.replace("</head>", `${NAV_ASSETS}\n</head>`);
  return html;
}

for (const rel of files) {
  const fp = path.join(root, rel);
  if (!fs.existsSync(fp)) continue;
  let html = fs.readFileSync(fp, "utf8");
  const orig = html;
  html = html.replace(/Arc Signage Co LLC/g, "Arc Signage Co. LLC");
  html = html.replace(
    /<div class="nav-services-group">[\s\S]*?<\/div>\s*(?=<a href="[^"]*#work"|<a href="\/#work"|<a href="#work")/,
    `<div class="nav-services-group">\n          <a href="${rel === "index.html" ? "#services" : "/#services"}" class="nav-services-label">Services</a>\n          ${MEGA_INNER}\n        </div>\n        `,
  );
  html = html.replace(
    /<nav class="wrap footer-services" aria-label="Service pages">\s*<span>Services<\/span>[\s\S]*?<\/nav>/,
    `<nav class="wrap footer-services" aria-label="Service pages">\n    <span>Services</span>\n${FOOTER_NAV}\n  </nav>`,
  );
  html = html.replace(
    /<div class="wrap footer-grid">([\s\S]*?)<p>[^<]*(?:does not file permits|licensed trade partners)[^<]*<\/p>/,
    `<div class="wrap footer-grid">$1<p>${FOOTER_DISCLAIMER}</p>`,
  );
  html = html.replace(
    /<div class="wrap footer-meta">[\s\S]*?<\/div>\s*<\/footer>/,
    `  <div class="wrap footer-meta">
    <span>&copy; 2026 Arc Signage Co. LLC &mdash; New York / Tri-State</span>
    <span>${ADDRESS_LINE}</span>
    <span><a href="tel:+13474502110">(347) 450-2110</a> &nbsp;|&nbsp; <a href="sms:+13474502110">Text</a> &nbsp;|&nbsp; <a href="mailto:arc@arcsignco.com">arc@arcsignco.com</a> &nbsp;|&nbsp; <a href="https://www.instagram.com/arcsignco" target="_blank" rel="noopener">@arcsignco</a></span>
    <span><a href="/privacy/">Privacy</a> &nbsp;|&nbsp; <a href="/terms/">Terms</a></span>
  </div>
</footer>`,
  );
  html = ensureLegalFooterLinks(html);
  html = ensureNavAssets(html);
  if (/data-netlify="true"/.test(html) && /type="submit"/.test(html)) html = ensureFormPrivacy(html);
  if (!html.includes("arc-site-config.js") && html.includes('id="gbpLink"')) {
    html = html.replace("</head>", `<script src="/assets/js/arc-site-config.js"></script>\n</head>`);
    html = html.replace(
      /const gbpLink = document\.getElementById\("gbpLink"\);[\s\S]*?gbpLink\.hidden = false;/,
      `const cfg = window.ARC_SITE_CONFIG || {};
const gbpLink = document.getElementById("gbpLink");
const gbpUrl = (cfg.gbpUrl || "").trim();
if (gbpLink && /^https:\\/\\//.test(gbpUrl)) { gbpLink.href = gbpUrl; gbpLink.hidden = false; }`,
    );
  }
  if (html !== orig) {
    fs.writeFileSync(fp, html);
    console.log("patched", rel);
  }
}