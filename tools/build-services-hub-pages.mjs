#!/usr/bin/env node
/** Generate /services/ hub and /services/<slug>/ pages from services_navigation.json + legacy HTML. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createRequire } from "node:module";
import { loadServicesNavigation } from "./services-nav-resolve.mjs";
import { JSON_SLUG_TO_LEGACY, SERVICES_HUB_SLUGS } from "./services-hub-legacy-map.mjs";

const require = createRequire(import.meta.url);
const { JSDOM } = require("jsdom");

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SHELL_PATH = path.join(root, "channel-letters/index.html");
const shell = fs.readFileSync(SHELL_PATH, "utf8");
const shellMainStart = shell.indexOf("<main id=\"main\">");
const shellMainEnd = shell.indexOf("</main>", shellMainStart) + "</main>".length;
const shellBeforeMain = shell.slice(0, shellMainStart);
const shellAfterMain = shell.slice(shellMainEnd);

const QUOTE_HREF = "/#quote";

const PROCESS_STEPS = [
  ["Intake", "Project details, artwork, landlord criteria, and deadline by email or the quote form."],
  ["Survey", "Site photos, measurements, power locations, and existing conditions."],
  ["Design", "Layouts, message schedules, and shop drawings prepared for licensed partners where required."],
  ["Approvals", "Landlord, architect, and permit coordination with the licensed applicant."],
  ["Fabricate", "Production through Arc's licensed partners; vinyl, window graphics, and sign schedules in-house where noted."],
  ["Install", "Install coordination with licensed sign hangers and electricians where required."],
];

/** @type {Record<string, Partial<{ included: [string,string][], uses: string, materials: [string,string][], faqs: [string,string][], glance: string[], checklist: string[], serviceName: string, serviceDesc: string, title: string, meta: string }>>} */
const OVERRIDES = {
  "/services/ada-braille-signage": {
    included: [
      ["Room identification", "Room numbers and names for offices, conference rooms, and other permanent spaces."],
      ["Restrooms", "Restroom signs with tactile text descriptors where pictograms identify a permanent room."],
      ["Stairs, exits, and floors", "Stair identification, tactile EXIT signs at exit doors, and floor-level signs at stair landings per the drawings."],
      ["Elevators and egress", "Elevator and area-of-rescue signs shown on the architect's schedule."],
    ],
    uses:
      "Office and retail buildouts, multifamily amenity floors, schools, and hospitality interiors across NYC and the tri-state area. Typical clients include general contractors, architects, property managers, and tenant improvement teams closing a TCO or accessibility punch list.",
    materials: [
      ["Tactile characters", "Raised characters at least 1/32 inch, with Grade 2 Braille duplicated below the text on signs that identify permanent rooms and spaces."],
      ["Substrates", "Photopolymer, acrylic, metal, and laminate combinations per the project's finish schedule."],
      ["Visual-only signs", "Directional and informational signs use readable visual characters without Braille where the schedule allows."],
    ],
    faqs: [
      [
        "Which signs need tactile text and Braille?",
        "Signs that identify permanent rooms and spaces, and signs at doors to exit stairways, exit passageways, and exit discharge, generally need raised characters and Grade 2 Braille. Directional and informational signs typically use visual characters only. The architect or code consultant decides sign by sign on the schedule.",
      ],
      [
        "What is Grade 2 Braille?",
        "Grade 2 Braille is contracted Braille used on tactile signs. Characters are raised at least 1/32 inch, with Braille below the corresponding text.",
      ],
      [
        "Can Arc help on a TCO or punch list?",
        "Yes. Arc works from the sign schedule and a field survey, prepares sign-type drawings for review, and coordinates fabrication and installation through licensed partners. The architect and inspector make the final acceptance decision.",
      ],
      [
        "What should I send for a quote?",
        "Email the sign or message schedule, door photos, finish specs, your target date, and the street address to arc@arcsignco.com with the project address in the subject line.",
      ],
    ],
  },
  "/services/lobby-reception-signs": {
    included: [
      ["Dimensional logos", "Lobby logos and tenant marks in metal, acrylic, or laminate."],
      ["Feature walls", "Branded reception walls with layered panels and accent lighting coordination."],
      ["Directories at reception", "Tenant or suite listings sized for the lobby wall and future insert changes."],
      ["Suite and floor markers", "Reception-adjacent suite numbers coordinated with the wayfinding package."],
    ],
    uses:
      "Corporate lobbies, medical and professional offices, coworking entrances, and residential amenity desks in NYC and the tri-state area. General contractors, architects, and property managers send lobby photos and finish schedules.",
    materials: [
      ["Metals and acrylics", "Brushed aluminum, painted metal, clear or frosted acrylic, and laminate backers."],
      ["Illumination", "Front-lit, halo-lit, or non-lit dimensional treatments as the landlord allows."],
      ["Mounting", "Hidden standoffs, raceways, or panel systems detailed on shop drawings."],
    ],
    faqs: [
      [
        "How is a lobby logo different from exterior channel letters?",
        "Lobby signs are planned for interior viewing distances, finish palettes, and landlord interior criteria. They usually do not need the same exterior permit path, but still follow the building's sign standards.",
      ],
      [
        "Can Arc match an existing brand standard?",
        "Send the brand guide, vector artwork, and photos of the reception wall. Arc lays out options on shop drawings for architect or landlord review.",
      ],
      [
        "Do lobby signs need ADA characters?",
        "Signs that identify permanent rooms still follow tactile rules. Pure branding elements may be visual only. The architect's schedule decides which messages need Braille.",
      ],
      [
        "What should I send for a quote?",
        "Lobby photos with measurements, vector logo files, finish samples, landlord criteria if you have them, and the street address to arc@arcsignco.com.",
      ],
    ],
  },
  "/services/wall-murals": {
    included: [
      ["Wall wraps", "Large-format printed graphics on smooth interior walls."],
      ["Environmental branding", "Floor-by-floor color bands, mission statements, and wayfinding backdrops."],
      ["Window-adjacent graphics", "Murals coordinated with glass films so sightlines stay clear where required."],
      ["Install and trim", "Edge sealing, laminate, and punch-list photos after install."],
    ],
    uses:
      "Office commons, retail fit-outs, school corridors, and amenity spaces in New York and the tri-state area. Designers, architects, and GCs send wall dimensions and brand artwork.",
    materials: [
      ["Print media", "Calendered or cast vinyl, wallpaper-style materials, and laminate face films for durability."],
      ["Finishes", "Matte, satin, and textured laminates selected for traffic level."],
      ["Substrates", "Painted drywall, board substrates, and panel systems per the wall prep notes."],
    ],
    faqs: [
      [
        "Do you print in-house?",
        "Arc produces window graphics and many interior prints in-house. Very large runs or specialty materials may go through licensed partners with drawings prepared by Arc.",
      ],
      [
        "What wall prep is needed?",
        "Walls should be clean, cured paint or approved panel. Arc notes prep and seam layout on the shop drawing before print.",
      ],
      [
        "Can murals include tactile or ADA information?",
        "Directional information on a mural is usually visual only. Room identification still happens on separate tactile signs per the schedule.",
      ],
      [
        "What should I send for a quote?",
        "Wall dimensions, photos, vector or high-resolution artwork, finish preferences, install date, and the street address to arc@arcsignco.com.",
      ],
    ],
  },
  "/services/banners-event-signage": {
    title: "Banners & Event Signage NYC | Arc Signage Co",
    meta:
      "Heavy-duty vinyl banners, mesh fence banners, and event displays for New York jobsites and openings. Send artwork and sizes to arc@arcsignco.com for a quote.",
    included: [
      ["Vinyl banners", "Welded hems, grommets, and reinforced corners for short-term installs."],
      ["Mesh fence banners", "Wind-perforated mesh for construction fences and event barricades."],
      ["Event displays", "Step-and-repeat style backdrops and sponsor boards."],
      ["Install hardware", "Tie-offs, bungees, and frame systems noted on the drawing."],
    ],
    uses:
      "Groundbreakings, storefront openings, festivals, and construction PR moments across NYC and the tri-state area. GCs, event producers, and retailers need fast turnaround graphics.",
    materials: [
      ["Banner vinyl", "13 oz and 18 oz scrim vinyl for exterior short-term use."],
      ["Mesh", "Perforated mesh for long fence runs and high wind exposure."],
      ["Hardware", "Grommets, pole pockets, and cable tie-offs as the site requires."],
    ],
    faqs: [
      [
        "How long will an exterior banner last?",
        "Life depends on sun, wind, and install method. Arc quotes the material weight and finishing for the expected duration, not a permanent facade sign.",
      ],
      [
        "Can banners include a building address or permit number?",
        "Yes, when the GC or DOB communication plan calls for it. Send the required text with the order.",
      ],
      [
        "Do you install banners?",
        "Arc coordinates install with the site's crew or licensed partners. Send photos of the fence or rigging points with the quote request.",
      ],
      [
        "What should I send for a quote?",
        "Artwork, finished size, grommet layout, install date, site photos, and the street address to arc@arcsignco.com.",
      ],
    ],
  },
  "/services/vehicle-wraps": {
    included: [
      ["Lettering and decals", "Company name, phone, and service lines on factory paint for vans and box trucks when a full color wrap is not needed."],
      ["Partial wraps", "Color panels and graphics on doors and the lower side body while the factory paint stays visible on the upper panels and roof."],
      ["Full and half wraps", "Scaled layouts for the whole side or the front half, including hood and rear treatments when the vehicle is in frame."],
      ["DOT and carrier markings", "Legal name and USDOT number placement on both sides in contrasting type when the operating carrier provides the required text."],
      ["Fleet packages", "Consistent layouts across multiple units from one master file set, with vehicle-by-vehicle dimension checks."],
      ["Print files and proofs", "Print-ready artwork, laminate specs, and scaled placement proofs from photos and confirmed dimensions before print release."],
    ],
    uses:
      "Commercial vans, box trucks, and service fleets across New York / Tri-State. Arc plans wrap layouts from logo files and vehicle dimensions, prepares print files, and coordinates application through install partners.",
    materials: [
      ["Cast and calendared vinyl", "Outdoor-rated films selected for contour wrapping, with laminate matched to the expected service life and wash routine."],
      ["Laminate finishes", "Gloss, matte, and satin face films for color, abrasion resistance, and UV stability on long fleet deployments."],
      ["Perforated rear window film", "See-out graphics on rear glass where sightlines and local rules allow, laid out from window dimensions you provide."],
    ],
  },
  "/services/3d-printed-custom-parts": {
    glance: [
      "STL, STEP, or sketch-based modeling for small parts",
      "3D-printed prototypes, standoffs, clips, and replacement caps",
      "Finish paint and ship from the Bronx shop for fast fit checks",
    ],
    included: [
      ["Rapid prototypes", "Small 3D-printed samples for fit checks before full fabrication."],
      ["Standoffs and spacers", "Custom standoffs, clips, and brackets for sign mounts."],
      ["Replacement parts", "One-off knobs, caps, and small covers for existing signs."],
      ["CAD to print", "Files prepared from Arc shop drawings or your STEP/STL where provided."],
    ],
    uses:
      "Sign shops, GC punch lists, display makers, and property teams that need a fast custom part in the Bronx shop before metal fabrication. Send a photo of the existing mount or a simple sketch.",
    materials: [
      ["Filaments", "PLA, PETG, and resin prints for indoor mockups and light-duty hardware."],
      ["Finishing", "Sanding, primer, and paint to match surrounding signage."],
      ["Metals later", "Printed parts can inform a later metal or acrylic production run through licensed partners."],
    ],
    faqs: [
      [
        "Is 3D printing a finished exterior sign?",
        "Usually no. Prints are for prototypes, jigs, and small parts. Exterior letters and panels are fabricated in metal, acrylic, or LED modules through licensed partners.",
      ],
      [
        "What file types do you accept?",
        "STL, STEP, or a clear photo with dimensions. Arc can model simple standoffs from a sketch.",
      ],
      [
        "How fast can you turn a part?",
        "Small prints often ship within a few business days once the file is approved. Put URGENT in the subject for active jobsites.",
      ],
      [
        "What should I send for a quote?",
        "Photos, dimensions, material preference, quantity, and the street address or ship-to zip to arc@arcsignco.com.",
      ],
    ],
  },
};

const norm = s => s.replace(/\s+/g, " ").trim();

function leafPath(jsonSlug) {
  return jsonSlug.replace(/^\/services\//, "").replace(/\/$/, "");
}

function pageUrl(jsonSlug) {
  return `https://arcsignco.com/services/${leafPath(jsonSlug)}/`;
}

function extractLegacy(legacySlug) {
  const file = path.join(root, legacySlug, "index.html");
  if (!fs.existsSync(file)) return null;
  const { document } = new JSDOM(fs.readFileSync(file, "utf8")).window;
  const title = document.title;
  const meta = document.querySelector('meta[name="description"]')?.content || "";
  const glance = [...document.querySelectorAll(".glance ul li")].map(li => norm(li.textContent));
  const cards = [...document.querySelectorAll(".info-card")]
    .slice(0, 6)
    .map(card => [norm(card.querySelector("h3")?.textContent || ""), norm(card.querySelector("p")?.textContent || "")])
    .filter(([h]) => h);
  const faqs = [...document.querySelectorAll(".faq-item")]
    .slice(0, 4)
    .map(el => [norm(el.querySelector("h3")?.textContent || ""), norm(el.querySelector("p")?.textContent || "")])
    .filter(([q, a]) => q && a);
  const checklist = [...document.querySelectorAll(".checklist li")].map(li => norm(li.textContent));
  const whoFor = document.querySelector(".who-for")?.textContent;
  const answer = norm(document.querySelector(".page-hero .answer, .page-hero .hero-summary")?.textContent || "");
  const serviceLd = [...document.querySelectorAll('script[type="application/ld+json"]')]
    .map(s => {
      try {
        return JSON.parse(s.textContent);
      } catch {
        return null;
      }
    })
    .find(b => b?.["@type"] === "Service");
  return {
    title,
    meta,
    glance,
    included: cards,
    faqs,
    checklist,
    uses: whoFor ? norm(whoFor) : answer.split(".")[0] + ".",
    materials: cards.slice(0, 4),
    serviceName: serviceLd?.name || title.split("|")[0].trim(),
    serviceDesc: serviceLd?.description || meta,
  };
}

function buildPageData(navItem, category, siblings) {
  const jsonSlug = navItem.slug;
  const legacyKey = JSON_SLUG_TO_LEGACY[jsonSlug];
  const legacy = legacyKey ? extractLegacy(legacyKey) : null;
  const over = OVERRIDES[jsonSlug] || {};
  const url = pageUrl(jsonSlug);
  const name = navItem.name;
  const oneLine = navItem.description;

  const included = over.included || legacy?.included || [[name, oneLine]];
  const materials = over.materials || legacy?.materials || included.slice(0, 3);
  const uses =
    over.uses ||
    (legacy?.uses && !legacy.uses.startsWith("For ")
      ? `Storefronts, jobsites, and interiors across NYC and the tri-state area. ${legacy.uses}`
      : legacy?.uses) ||
    "Retail storefronts, commercial buildouts, and jobsites across NYC and the tri-state area. General contractors, architects, and property managers send photos and drawings to start.";
  const faqs = (over.faqs || legacy?.faqs || []).slice(0, 4);
  while (faqs.length < 3) {
    faqs.push([
      "What should I send for a quote?",
      "Email photos or drawings with measurements, artwork, landlord criteria if known, your target date, and the street address to arc@arcsignco.com with the project address in the subject line.",
    ]);
  }
  const glance =
    over.glance ||
    included.slice(0, 3).map(([h, t]) => (t.length > 72 ? `${h} — ${t.slice(0, 69).trim()}…` : `${h}: ${t}`));
  while (glance.length < 3) glance.push("Layouts and shop drawings for your scope");
  const checklist = over.checklist || legacy?.checklist || [
    "Photos or drawings with measurements",
    "Logo or message artwork",
    "Landlord or agency criteria if known",
    "Target date",
    "Street address of the project",
  ];

  const title = over.title || `${name} | Arc Signage Co`;
  const meta =
    over.meta ||
    `${oneLine} New York and tri-state storefronts, buildouts, and jobsites — send photos or drawings to arc@arcsignco.com for a quote.`;

  const related = siblings
    .filter(s => s.slug !== jsonSlug)
    .map(s => ({
      href: `/services/${leafPath(s.slug)}/`,
      title: s.name,
      desc: s.description,
    }));

  return {
    jsonSlug,
    url,
    name,
    oneLine,
    title,
    meta,
    glance,
    included,
    uses,
    materials,
    faqs: faqs.slice(0, 4),
    checklist,
    related,
    serviceName: over.serviceName || legacy?.serviceName || name,
    serviceDesc: over.serviceDesc || legacy?.serviceDesc || meta,
    crumb: name.replace(/ & /g, " and "),
  };
}

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/"/g, "&quot;");
}

function ldJson(obj) {
  return JSON.stringify(obj, null, 2);
}

function buildMain(p) {
  const faqHtml = p.faqs
    .map(([q, a]) => `        <article class="faq-item"><h3>${esc(q)}</h3><p>${a}</p></article>`)
  .join("\n");
  const faqLd = p.faqs
    .map(([q, a]) => `    {\n      "@type": "Question",\n      "name": ${JSON.stringify(q)},\n      "acceptedAnswer": { "@type": "Answer", "text": ${JSON.stringify(a)} }\n    }`)
    .join(",\n");

  const includedCards = p.included
    .map(([h, t]) => `        <article class="info-card"><h3>${esc(h)}</h3><p>${t}</p></article>`)
    .join("\n");
  const materialCards = p.materials
    .map(([h, t]) => `        <article class="info-card"><h3>${esc(h)}</h3><p>${t}</p></article>`)
    .join("\n");
  const relatedHtml = p.related
    .map(r => `        <a href="${r.href}"><strong>${esc(r.title)}</strong><span>${esc(r.desc)}</span></a>`)
    .join("\n");
  const checklist = p.checklist.map(li => `          <li>${li}</li>`).join("\n");
  const processHtml = PROCESS_STEPS.map(
    ([h, t], i) =>
      `        <li class="step"><b>${String(i + 1).padStart(2, "0")}</b><h3>${esc(h)}</h3><p>${t}</p></li>`,
  ).join("\n");

  return `<main id="main">
  <section class="page-hero">
    <div class="wrap">
      <nav class="crumbs" aria-label="Breadcrumb">
        <ol>
          <li><a href="/">Home</a></li>
          <li><a href="/services/">Services</a></li>
          <li><span aria-current="page">${esc(p.name)}</span></li>
        </ol>
      </nav>
      <div>
        <span class="eyebrow">New York / Tri-State</span>
        <h1>${esc(p.name)}</h1>
        <p class="answer">${esc(p.oneLine)}</p>
        <div class="hero-actions" id="heroActions">
          <a class="btn gold lg" href="${QUOTE_HREF}">Request a quote</a>
          <a class="btn ghost lg" href="tel:+13474502110">Call or text (347) 450-2110</a>
        </div>
      </div>
      <aside class="glance" aria-labelledby="glance-title">
        <h2 id="glance-title">What Arc handles</h2>
        <ul>
          ${p.glance.map(li => `          <li>${li}</li>`).join("\n")}
        </ul>
      </aside>
    </div>
  </section>

  <section class="section" id="included">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Scope</span>
        <h2>What's included</h2>
      </div>
      <div class="card-grid three">
${includedCards}
      </div>
    </div>
  </section>

  <section class="section alt" id="clients">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Clients</span>
        <h2>Typical uses and clients</h2>
      </div>
      <div class="prose"><p>${p.uses}</p></div>
    </div>
  </section>

  <section class="section" id="materials">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Options</span>
        <h2>Materials and options</h2>
      </div>
      <div class="card-grid three">
${materialCards}
      </div>
    </div>
  </section>

  <section class="section dark" id="process">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Process</span>
        <h2>How Arc works</h2>
      </div>
      <ol class="process">
${processHtml}
      </ol>
    </div>
  </section>

  <section class="section alt" id="what-to-send">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Quote</span>
        <h2>What to send for a quote</h2>
      </div>
      <div class="send-grid">
        <ul class="checklist">
${checklist}
        </ul>
        <div class="send-card">
          <h3>Send it to Arc</h3>
          <p>Email your files to arc@arcsignco.com with the project address in the subject line. Put URGENT in the subject for active jobsites.</p>
          <div class="contact-strip">
            <a href="tel:+13474502110">(347) 450-2110</a> (call or text) · <a href="mailto:arc@arcsignco.com">arc@arcsignco.com</a>
            <span class="hours">Hours: Mon–Fri 8 AM–6 PM</span>
          </div>
          <div class="contact-links">
            <a href="mailto:arc@arcsignco.com">arc@arcsignco.com</a>
            <a href="tel:+13474502110">(347) 450-2110</a>
          </div>
          <a class="btn gold" href="${QUOTE_HREF}">Request a quote</a>
        </div>
      </div>
    </div>
  </section>

  <section class="section" id="faq">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">FAQ</span>
        <h2>Questions about ${esc(p.name)}</h2>
      </div>
      <div class="faq">
${faqHtml}
      </div>
    </div>
  </section>

  <section class="section alt" id="related">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Related services</span>
        <h2>More in this category</h2>
      </div>
      <div class="related">
${relatedHtml}
      </div>
    </div>
  </section>

  <section class="cta-band" id="pageCta">
    <div class="wrap">
      <div>
        <span class="eyebrow">Request a quote</span>
        <h2>Ready to scope ${esc(p.name)}?</h2>
        <p>Email photos, drawings, or a short project description to arc@arcsignco.com with the street address in the subject line, or use the quote form.</p>
      </div>
      <div class="hero-actions">
        <a class="btn gold" href="${QUOTE_HREF}">Request a quote</a>
        <a class="btn ghost" href="mailto:arc@arcsignco.com">Email arc@arcsignco.com</a>
      </div>
    </div>
  </section>
</main>`;
}

function buildHead(p, faqLdInner) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.meta)}">
<link rel="canonical" href="${p.url}">
<meta name="theme-color" content="#0b1d33">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Arc Signage Co">
<meta property="og:title" content="${esc(p.title)}">
<meta property="og:description" content="${esc(p.meta)}">
<meta property="og:url" content="${p.url}">
<meta property="og:image" content="https://arcsignco.com/assets/img/og-image-1200x630.v1.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Arc Signage Co: full-service signage for New York / Tri-State">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32">
<link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/assets/css/service-page.v6.css">
<script type="application/ld+json">
${ldJson({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${p.url}#service`,
  name: p.serviceName,
  serviceType: p.serviceName,
  description: p.serviceDesc,
  url: p.url,
  provider: {
    "@type": "ProfessionalService",
    "@id": "https://arcsignco.com/#business",
    name: "Arc Signage Co",
    url: "https://arcsignco.com/",
    telephone: "+1-347-450-2110",
    email: "arc@arcsignco.com",
  },
  areaServed: [
    { "@type": "State", name: "New York" },
    { "@type": "State", name: "New Jersey" },
    { "@type": "State", name: "Connecticut" },
  ],
})}
</script>
<script type="application/ld+json">
${ldJson({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://arcsignco.com/" },
    { "@type": "ListItem", position: 2, name: "Services", item: "https://arcsignco.com/services/" },
    { "@type": "ListItem", position: 3, name: p.name, item: p.url },
  ],
})}
</script>
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
${faqLdInner}
  ]
}
</script>
<script>
(function () {
  var GA4_ID = "";
  if (!/^G-[A-Z0-9]+$/.test(GA4_ID)) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", GA4_ID);
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA4_ID;
  document.head.appendChild(s);
})();
</script>
<script src="/assets/js/arc-site-config.js"></script>
<link rel="stylesheet" href="/assets/css/nav-services-mega.css">
<script src="/assets/js/nav-services.js" defer></script>
</head>
<body>
<a class="skip-link" href="#main">Skip to main content</a>`;
}

function extractHeaderFooter() {
  const headerStart = shell.indexOf("<header class=\"topbar\">");
  const headerEnd = shell.indexOf("</header>", headerStart) + "</header>".length;
  const footerStart = shell.indexOf("<footer>");
  const footerEnd = shell.lastIndexOf("</html>");
  const header = shell.slice(headerStart, headerEnd);
  const tail = shell.slice(footerStart, footerEnd);
  return { header, tail };
}

const { header, tail } = extractHeaderFooter();

function patchShellNavQuote(html) {
  return html
    .replace(/href="\/\?type=[^"#]+#quote"/g, `href="${QUOTE_HREF}"`)
    .replace(
      /<li><span aria-current="page">Channel letters<\/span><\/li>/,
      "", // breadcrumb only in main
    )
    .replace(
      /\["heroActions", "what-to-send", "pageCta"\]\.forEach\(id => watch\.observe\(document\.getElementById\(id\)\)\)/,
      '["heroActions", "what-to-send", "pageCta"].forEach(id => { const el = document.getElementById(id); if (el) watch.observe(el); })',
    );
}

const nav = loadServicesNavigation();
const allItems = nav.categories.flatMap(c => c.items.map(item => ({ item, category: c })));

for (const { item, category } of allItems) {
  const siblings = category.items;
  const p = buildPageData(item, category, siblings);
  const main = buildMain(p);
  const faqLdInner = p.faqs
    .map(([q, a]) => `    {\n      "@type": "Question",\n      "name": ${JSON.stringify(q)},\n      "acceptedAnswer": { "@type": "Answer", "text": ${JSON.stringify(a)} }\n    }`)
    .join(",\n");
  const headAndOpen = buildHead(p, faqLdInner);
  const outDir = path.join(root, "services", leafPath(item.slug));
  fs.mkdirSync(outDir, { recursive: true });
  const html = `${headAndOpen}\n${patchShellNavQuote(header)}\n${main}\n${patchShellNavQuote(tail)}`;
  fs.writeFileSync(path.join(outDir, "index.html"), html);
  console.log("wrote", item.slug);
}

// Hub page
const hubUrl = "https://arcsignco.com/services/";
const hubTitle = "Signage Services NYC | Arc Signage Co";
const hubMeta =
  "Browse Arc Signage Co services for New York and the tri-state area: storefront signs, ADA packages, construction signage, wraps, and consulting.";
const hubCategories = nav.categories
  .map(cat => {
    const cards = cat.items
      .map(
        it =>
          `          <article class="info-card"><h3><a class="text-link" href="/services/${leafPath(it.slug)}/">${esc(it.name)}</a></h3><p>${esc(it.description)}</p><p><a class="btn ghost sm" href="/services/${leafPath(it.slug)}/">View service</a></p></article>`,
      )
      .join("\n");
    return `      <section class="section ${cat.id === "interior-ada-wayfinding" || cat.id === "specialty-consulting" ? "alt" : ""}" id="${cat.id}">
    <div class="wrap">
      <div class="section-head">
        <span class="eyebrow">Category</span>
        <h2>${esc(cat.title)}</h2>
        <p class="lead">${esc(cat.summary)}</p>
      </div>
      <div class="card-grid">
${cards}
      </div>
    </div>
  </section>`;
  })
  .join("\n");

const hubMain = `<main id="main">
  <section class="page-hero">
    <div class="wrap">
      <nav class="crumbs" aria-label="Breadcrumb">
        <ol>
          <li><a href="/">Home</a></li>
          <li><span aria-current="page">Services</span></li>
        </ol>
      </nav>
      <div>
        <span class="eyebrow">New York / Tri-State</span>
        <h1>Signage services</h1>
        <p class="answer">Arc plans and produces commercial signage for New York City and the tri-state area: storefront facades, interior wayfinding and ADA packages, construction jobsite graphics, wraps, and specialty work. Browse by category below, or email arc@arcsignco.com with photos and the street address for a quote.</p>
        <div class="hero-actions" id="heroActions">
          <a class="btn gold lg" href="${QUOTE_HREF}">Request a quote</a>
          <a class="btn ghost lg" href="tel:+13474502110">Call or text (347) 450-2110</a>
        </div>
      </div>
    </div>
  </section>
${hubCategories}
  <section class="cta-band" id="pageCta">
    <div class="wrap">
      <div>
        <span class="eyebrow">Request a quote</span>
        <h2>Not sure which service fits?</h2>
        <p>Email arc@arcsignco.com with photos and the street address, or use the quote form on the homepage.</p>
      </div>
      <div class="hero-actions">
        <a class="btn gold" href="${QUOTE_HREF}">Request a quote</a>
        <a class="btn ghost" href="mailto:arc@arcsignco.com">Email arc@arcsignco.com</a>
      </div>
    </div>
  </section>
</main>`;

const hubHead = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${hubTitle}</title>
<meta name="description" content="${esc(hubMeta)}">
<link rel="canonical" href="${hubUrl}">
<meta name="theme-color" content="#0b1d33">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Arc Signage Co">
<meta property="og:title" content="${hubTitle}">
<meta property="og:description" content="${esc(hubMeta)}">
<meta property="og:url" content="${hubUrl}">
<meta property="og:image" content="https://arcsignco.com/assets/img/og-image-1200x630.v1.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Arc Signage Co: full-service signage for New York / Tri-State">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32">
<link rel="icon" href="/icon-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="stylesheet" href="/assets/css/service-page.v6.css">
<script type="application/ld+json">
${ldJson({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://arcsignco.com/" },
    { "@type": "ListItem", position: 2, name: "Services", item: hubUrl },
  ],
})}
</script>
<script src="/assets/js/arc-site-config.js"></script>
<link rel="stylesheet" href="/assets/css/nav-services-mega.css">
<script src="/assets/js/nav-services.js" defer></script>
</head>
<body>
<a class="skip-link" href="#main">Skip to main content</a>`;

fs.mkdirSync(path.join(root, "services"), { recursive: true });
fs.writeFileSync(
  path.join(root, "services/index.html"),
  `${hubHead}\n${patchShellNavQuote(header)}\n${hubMain}\n${patchShellNavQuote(tail)}`,
);
console.log("wrote /services/ hub");

export { SERVICES_HUB_SLUGS };