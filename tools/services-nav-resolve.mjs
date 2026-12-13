/** Resolve services_navigation.json slugs to on-site marketing URLs. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

export function resolveNavHref(jsonSlug) {
  if (!jsonSlug.startsWith("/services/")) {
    throw new Error(`Expected /services/ slug, got ${jsonSlug}`);
  }
  const leaf = jsonSlug.replace(/^\/services\//, "").replace(/\/$/, "");
  return `/services/${leaf}/`;
}

/** @returns {{ mismatches: { slug: string, href: string, note?: string }[] }} */
export function listSlugMismatches() {
  const nav = loadServicesNavigation();
  const mismatches = [];
  for (const cat of nav.categories) {
    for (const item of cat.items) {
      const href = resolveNavHref(item.slug);
      const file = path.join(root, href.replace(/^\//, ""), "index.html");
      if (!fs.existsSync(file)) {
        mismatches.push({ slug: item.slug, href, note: `Missing page file ${file}` });
      }
    }
  }
  return { mismatches };
}

export function loadServicesNavigation() {
  const raw = fs.readFileSync(path.join(root, "assets/data/services_navigation.json"), "utf8");
  return JSON.parse(raw).navigation;
}