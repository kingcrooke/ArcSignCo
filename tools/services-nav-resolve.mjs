/** Map services_navigation.json slugs to existing marketing page URLs (no new routes). */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/** @type {Record<string, string>} */
export const JSON_SLUG_TO_HREF = {
  "/services/channel-letters-illuminated": "/channel-letters/",
  "/services/blade-projecting-signs": "/blade-signs/",
  "/services/awnings-canopies": "/awnings/",
  "/services/window-graphics": "/window-graphics/",
  "/services/ada-braille-signage": "/ada-signs/",
  "/services/lobby-reception-signs": "/wayfinding-signs/",
  "/services/wayfinding-directories": "/wayfinding-signs/",
  "/services/wall-murals": "/wayfinding-signs/",
  "/services/construction-site-signs": "/construction-signs/",
  "/services/code-submittal-packages": "/sign-permits-shop-drawings/",
  "/services/traffic-parking-signs": "/traffic-signs/",
  "/services/winter-enclosures-temporary": "/winter-enclosures/",
  "/services/vehicle-wraps": "/vehicle-wraps/",
  "/services/banners-event-signage": "/construction-signs/",
  "/services/3d-printed-custom-parts": "/#quote",
  "/services/design-consulting": "/design-consulting/",
};

export function resolveNavHref(jsonSlug) {
  const href = JSON_SLUG_TO_HREF[jsonSlug];
  if (!href) throw new Error(`No href mapping for navigation slug ${jsonSlug}`);
  return href;
}

/** @returns {{ mismatches: { slug: string, href: string, note?: string }[] }} */
export function listSlugMismatches() {
  const mismatches = [];
  for (const [slug, href] of Object.entries(JSON_SLUG_TO_HREF)) {
    const leaf = slug.replace(/^\/services\//, "");
    const expectedLegacy = `/${leaf}/`;
    let note;
    if (href === "/#quote") {
      note = "No dedicated service page; links to homepage quote form.";
    } else if (href === expectedLegacy) {
      note = `No page at ${slug} (site uses ${href}, not /services/* routes).`;
    } else {
      const hrefPath = href.replace(/^\//, "").replace(/\/$/, "");
      const legacyFile = path.join(root, hrefPath, "index.html");
      note = fs.existsSync(legacyFile)
        ? `No page at ${slug}; linked to existing ${href}`
        : `Mapped to ${href} but target file missing`;
    }
    mismatches.push({ slug, href, note });
  }
  return { mismatches };
}

export function loadServicesNavigation() {
  const raw = fs.readFileSync(path.join(root, "assets/data/services_navigation.json"), "utf8");
  return JSON.parse(raw).navigation;
}