// Prompt text for the image model. The uploaded logo is composited later, so the model is
// told not to draw one and not to leave a blank box. Lettering is only what the visitor typed.

import { vehiclePhrase } from "./body.mjs";

const ZONES = {
  vehicle: { x: 0.78, y: 0.56, w: 0.11, h: 0.14, name: "rear cargo-door panel only" },
  sign: { x: 0.78, y: 0.16, w: 0.14, h: 0.16, name: "right end of the sign face" },
  window: { x: 0.7, y: 0.58, w: 0.14, h: 0.16, name: "lower-right window pane" },
};

const COVERAGE = {
  lettering: "lettering",
  partial: "partial",
  half: "half",
  full: "full",
};

const COVERAGE_DETAIL = {
  lettering: "words only on the factory paint, with no extra color panels",
  partial: "color and lettering on the doors and the panel beside them, with the rest of the body left in the vehicle color",
  half: "the front half of the side, from the nose through the front doors, with the rear half left in the vehicle color",
  full: "the whole side, including the doors, the rear quarter, and any hood or rear in frame",
};

const STYLES = {
  clean: "Style direction: clean and minimal, open space, one type family.",
  bold: "Style direction: bold and sporty, strong diagonals, large type.",
  tech: "Style direction: tech and futuristic, thin lines, a precise grid.",
  classic: "Style direction: classic and professional, calm alignment.",
};

const SIGNS = {
  "channel-letters": "channel letters",
  lightbox: "lightbox cabinet",
  blade: "blade projecting",
  "flat-panel": "flat panel",
  awning: "awning",
};

const WINDOWS = {
  perforated: "perforated one-way",
  "cut-vinyl": "cut vinyl lettering",
  frosted: "frosted privacy film",
  "full-print": "full print",
};

const PHOTO = "Photorealistic photograph from a real camera. Real paint, glass, metal, and rubber, with natural shadows. Not an illustration, not a cartoon, not a vector drawing, not a diagram, and not a 3D render.";
const CLEAN =
  "Do not draw a logo, icon, emblem, or brand mark. A separate logo file is added later in the lower-rear door area — keep that zone empty of words and icons. Do not draw blank rectangles, white boxes, empty frames, or placeholder panels. Do not invent services, slogans, taglines, phone numbers, websites, or any other text. If phone or website are not listed in the lettering above, omit them entirely — never use placeholder numbers like 555-0190.";

export function zoneFor(category) {
  return { ...(ZONES[category] || ZONES.vehicle) };
}

function clean(value, max) {
  return String(value ?? "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

function colorsOf(colors) {
  const list = Array.isArray(colors) ? colors : [];
  const hex = list.map(item => clean(item, 7)).filter(item => /^#[0-9a-fA-F]{6}$/.test(item));
  return hex.length ? hex.join(", ") : "navy and gold";
}

function layoutLine(variant, services) {
  if (variant === 1 && services) return "Layout B: a short column listing only the services written above, with the company name as the headline.";
  if (variant === 1) return "Layout B: the company name as the headline, with the phone and website underneath. There is no services column.";
  if (variant === 2) return "Layout C: company name on the front hood and front door only — never a continuous side wordmark into the rear half. Phone and website in a lower band on the front door.";
  return "Layout A: company name as the largest line, phone and website smaller beneath it.";
}

export function coverageClause(coverage) {
  const key = COVERAGE[coverage] ? coverage : "partial";
  return `Wrap coverage is ${COVERAGE[key]}: ${COVERAGE_DETAIL[key]}. Keep this exact coverage in this layout. Do not reduce a full or half wrap to lettering, and do not expand a smaller wrap.`;
}

function lettering(business) {
  const name = clean(business.name, 120);
  const phone = clean(business.phone, 40);
  const web = clean(business.web, 180);
  const services = clean(business.services, 400);
  const bits = [];
  if (name) bits.push(`company name '${name}'`);
  if (phone) bits.push(`phone '${phone}'`);
  if (web) bits.push(`website '${web}'`);
  if (services) bits.push(`services '${services}'`);
  if (!bits.length) return "Do not add any words or numbers on the vehicle.";
  const omit = [];
  if (!phone) omit.push("phone numbers");
  if (!web) omit.push("websites");
  const guard = omit.length ? ` Do not show ${omit.join(" or ")}.` : "";
  return `Render only this lettering, spelled exactly: ${bits.join(", ")}.${guard} Place the company name on the hood and front door (front half of the side only). Do not letter the rear half of the side or rear quarter — that area stays open for a logo added later. Long names must not extend past the front door line.`;
}

function styleLine(style) {
  return STYLES[style] || "";
}

function placementLine(subject) {
  const bits = [];
  if (subject.namePlaces?.length) bits.push(`Place the business name on the ${subject.namePlaces.join(" and ")}.`);
  if (subject.phonePlaces?.length) bits.push(`Place the phone on the ${subject.phonePlaces.join(" and ")}.`);
  if (subject.webPlaces?.length) bits.push(`Place the website on the ${subject.webPlaces.join(" and ")}.`);
  return bits.join(" ");
}

function exactLine(subject) {
  const phrase = vehiclePhrase(subject);
  const named = [clean(subject.year, 4), clean(subject.make, 40), clean(subject.model, 40)].filter(Boolean).join(" ");
  if (!named) return `The vehicle is a ${phrase}. Keep that body style.`;
  return `The vehicle must be a ${phrase}. Match that model's real body, proportions, glass, lights, and wheels. Do not replace it with a different kind of vehicle.`;
}

export function vehiclePrompt(subject = {}, { hasPhoto = false } = {}) {
  const phrase = vehiclePhrase(subject);
  const color = clean(subject.color, 40) || "white";
  const ask = `${phrase}, ${color} paint, exact side profile facing right, the full vehicle in frame. ${PHOTO} No wrap, no lettering, no logo, no people.`;
  if (!hasPhoto) return `Photorealistic side-view photograph of a ${ask}`;
  return `Edit the supplied photograph so the vehicle reads as a ${ask} Keep the photograph real. Do not redraw the vehicle as a cartoon.`;
}

export function renderPrompt({ category, business = {}, subject = {}, variant = 0 }) {
  const name = clean(business.name, 120) || "the business";
  const phone = clean(business.phone, 40);
  const web = clean(business.web, 180);
  const services = clean(business.services, 400);
  const colors = colorsOf(business.colors);
  const tagline = clean(business.tagline, 180);
  const brief = [tagline, layoutLine(variant, services)].filter(Boolean).join(" ");
  const words = lettering(business);
  let body;
  if (category === "sign") {
    const kind = SIGNS[subject.signType] || "storefront";
    const size = subject.widthFt && subject.heightFt ? `about ${subject.widthFt} by ${subject.heightFt} ft, ` : "";
    const light = subject.illuminated ? "internally illuminated, evening glow" : "non-illuminated";
    const lines = [name, phone, web].filter(Boolean).join(" / ");
    body = `Edit this storefront photograph. ${PHOTO} Add a ${kind} sign, ${size}above the entrance on the fascia, ${light}. The sign shows only these exact lines: ${lines}. Copy every character, including the phone digits and the website. Do not invent a different number or domain. Colors: ${colors}. Keep the building, perspective, and surroundings unchanged. Realistic mounting, shadows, and scale. Keep this same sign type. ${words}`;
  } else if (category === "window") {
    const kind = WINDOWS[subject.windowType] || "window vinyl";
    const panes = clean(subject.panes, 80) || "the main storefront windows";
    const content = [name, phone, web, services].filter(Boolean).join(", ");
    body = `Edit this storefront photograph. ${PHOTO} Apply ${kind} vinyl to the ${panes} windows: ${content}. Keep glass reflections and the interior visible where appropriate. Realistic scale. Nothing outside the glass changes. Keep this same window graphic. ${words}`;
  } else {
    const coverage = coverageClause(subject.coverage);
    if (subject.photo) {
      body = `Edit this photograph. Keep the same vehicle, wheels, glass, camera angle, and background. ${PHOTO} Apply a commercial vinyl wrap onto the photograph. Do not redraw the vehicle. ${exactLine(subject)} ${coverage} ${words} Style: ${brief}.`;
    } else {
      const color = clean(subject.color, 40) || "white";
      body = `Photorealistic side-view photograph of a ${vehiclePhrase(subject)}, ${color} paint, plain light-gray background, the full vehicle in frame. ${PHOTO} Apply a commercial vinyl wrap. ${exactLine(subject)} ${coverage} ${words} Style: ${brief}.`;
    }
  }
  const extra = [styleLine(subject.style), placementLine(subject), CLEAN].filter(Boolean).join(" ");
  return `${body} ${extra} No watermark text, no mockup frame.`.replace(/[ \t]{2,}/g, " ").trim();
}

export function variantPrompt({ category, business = {}, subject = {}, variant = 1 }) {
  const services = clean(business.services, 400);
  const colors = colorsOf(business.colors);
  const keep = category === "vehicle"
    ? `Keep the identical vehicle, body shape, wheels, glass, lights, camera angle, and background. ${exactLine(subject)}`
    : "Keep the identical building, perspective, and surroundings.";
  const coverage = category === "vehicle" ? coverageClause(subject.coverage) : "";
  const extra = [coverage, styleLine(subject.style), placementLine(subject), lettering(business), layoutLine(variant, services), CLEAN].filter(Boolean).join(" ");
  return `Edit this image. ${PHOTO} ${keep} Change only the graphic layout. Colors stay ${colors}. ${extra}`.replace(/[ \t]{2,}/g, " ").trim();
}

export function editPrompt(request) {
  const ask = clean(request, 400);
  return `Modify the previous photograph only as follows: ${ask}. Keep everything else identical, including the wrap coverage. Keep it a photograph. Do not turn it into an illustration. Do not draw a logo. Do not add blank rectangles, white boxes, or text that was not requested.`;
}

export function scrapePrompt(text) {
  return [
    "Extract public business details from this web page text.",
    "Return JSON only with keys name, phone, email, services, brand_colors, tagline, logo_url.",
    "services is an array of short strings. brand_colors is an array of #rrggbb values.",
    "Use empty strings or empty arrays when the page does not say. Do not invent a phone number or email.",
    "",
    text.slice(0, 8000),
  ].join("\n");
}