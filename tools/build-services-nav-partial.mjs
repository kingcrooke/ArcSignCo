#!/usr/bin/env node
/** Build nav mega-menu partial + footer link list from assets/data/services_navigation.json */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadServicesNavigation, resolveNavHref, listSlugMismatches } from "./services-nav-resolve.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/"/g, "&quot;");
}

/** Footer uses short labels; duplicate hrefs collapse to one link. */
const FOOTER_LABEL_BY_SLUG = {
  "/services/channel-letters-illuminated": "Channel letters",
  "/services/blade-projecting-signs": "Blade signs",
  "/services/awnings-canopies": "Awnings",
  "/services/window-graphics": "Window graphics",
  "/services/ada-braille-signage": "ADA signs",
  "/services/lobby-reception-signs": "Lobby signs",
  "/services/wayfinding-directories": "Wayfinding",
  "/services/wall-murals": "Wall graphics",
  "/services/construction-site-signs": "Construction signs",
  "/services/code-submittal-packages": "Code submittals",
  "/services/traffic-parking-signs": "Traffic signs",
  "/services/winter-enclosures-temporary": "Winter enclosures",
  "/services/vehicle-wraps": "Vehicle wraps",
  "/services/banners-event-signage": "Banners",
  "/services/3d-printed-custom-parts": "3D-printed parts",
  "/services/design-consulting": "Design consulting",
};

const nav = loadServicesNavigation();
const lines = [];
lines.push(`          <button type="button" class="nav-services-mega-toggle" aria-expanded="false" aria-controls="nav-services-mega" id="navServicesMegaToggle">`);
lines.push(`            <span class="nav-services-mega-toggle-text">Browse categories</span>`);
lines.push(`          </button>`);
lines.push(`          <div class="nav-services-sub nav-services-mega" id="nav-services-mega" aria-label="Services by category" role="region">`);
lines.push(`            <div class="nav-mega-grid">`);

nav.categories.forEach((cat, ci) => {
  const panelId = `nav-mega-${cat.id}`;
  const btnId = `${panelId}-btn`;
  lines.push(`              <section class="nav-mega-col">`);
  lines.push(
    `                <button type="button" class="nav-mega-cat-toggle" aria-expanded="true" aria-controls="${panelId}" id="${btnId}">${esc(cat.title)}</button>`,
  );
  lines.push(
    `                <div class="nav-mega-cat-panel" id="${panelId}" role="region" aria-labelledby="${btnId}">`,
  );
  lines.push(`                  <p class="nav-mega-cat-lead">${esc(cat.summary)}</p>`);
  lines.push(`                  <ul class="nav-mega-list">`);
  for (const item of cat.items) {
    const href = resolveNavHref(item.slug);
    lines.push(
      `                    <li><a href="${esc(href)}"><span class="nav-mega-item-title">${esc(item.name)}</span><span class="nav-mega-item-desc">${esc(item.description)}</span></a></li>`,
    );
  }
  lines.push(`                  </ul>`);
  lines.push(`                </div>`);
  lines.push(`              </section>`);
});

lines.push(`            </div>`);
lines.push(`          </div>`);

const partial = `${lines.join("\n")}\n`;
const partialPath = path.join(root, "assets/partials/nav-services-mega.html");
fs.writeFileSync(partialPath, partial);

const footerLines = [];
const seenHref = new Set();
for (const cat of nav.categories) {
  for (const item of cat.items) {
    const href = resolveNavHref(item.slug);
    if (seenHref.has(href)) continue;
    seenHref.add(href);
    footerLines.push(`    <a href="${href}">${esc(FOOTER_LABEL_BY_SLUG[item.slug] || item.name)}</a>`);
  }
}
// Pages not in the 16-item nav but still on the site
for (const extra of [
  ["/digital-signage/", "Digital signage"],
  ["/sign-repair-maintenance/", "Sign repair"],
  ["/restaurant-storefront-signs/", "Restaurant storefronts"],
  ["/agencies-institutions/", "Agencies &amp; institutions"],
]) {
  if (!seenHref.has(extra[0])) footerLines.push(`    <a href="${extra[0]}">${extra[1]}</a>`);
}

const footerPath = path.join(root, "assets/partials/footer-services-links.html");
fs.writeFileSync(footerPath, `${footerLines.join("\n")}\n`);

const { mismatches } = listSlugMismatches();
const reportPath = path.join(root, "tools/services-nav-slug-mismatches.json");
fs.writeFileSync(reportPath, JSON.stringify({ generatedAt: new Date().toISOString(), mismatches }, null, 2));

console.log(`Wrote ${partialPath}`);
console.log(`Wrote ${footerPath}`);
console.log(`Wrote ${reportPath} (${mismatches.length} slug mismatches)`);