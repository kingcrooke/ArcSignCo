/** JSON navigation slug → legacy folder name (null = write from brief). */
export const JSON_SLUG_TO_LEGACY = {
  "/services/channel-letters-illuminated": "channel-letters",
  "/services/blade-projecting-signs": "blade-signs",
  "/services/awnings-canopies": "awnings",
  "/services/window-graphics": "window-graphics",
  "/services/ada-braille-signage": "ada-signs",
  "/services/lobby-reception-signs": null,
  "/services/wayfinding-directories": "wayfinding-signs",
  "/services/wall-murals": null,
  "/services/construction-site-signs": "construction-signs",
  "/services/code-submittal-packages": "sign-permits-shop-drawings",
  "/services/traffic-parking-signs": "traffic-signs",
  "/services/winter-enclosures-temporary": "winter-enclosures",
  "/services/vehicle-wraps": "vehicle-wraps",
  "/services/banners-event-signage": "construction-signs",
  "/services/3d-printed-custom-parts": null,
  "/services/design-consulting": "design-consulting",
};

/** For 301 planning (legacy public URL → new canonical URL). */
export const REDIRECT_CANDIDATES = [
  ["/channel-letters/", "/services/channel-letters-illuminated/"],
  ["/blade-signs/", "/services/blade-projecting-signs/"],
  ["/awnings/", "/services/awnings-canopies/"],
  ["/window-graphics/", "/services/window-graphics/"],
  ["/ada-signs/", "/services/ada-braille-signage/"],
  ["/wayfinding-signs/", "/services/wayfinding-directories/"],
  ["/construction-signs/", "/services/construction-site-signs/"],
  ["/sign-permits-shop-drawings/", "/services/code-submittal-packages/"],
  ["/traffic-signs/", "/services/traffic-parking-signs/"],
  ["/winter-enclosures/", "/services/winter-enclosures-temporary/"],
  ["/vehicle-wraps/", "/services/vehicle-wraps/"],
  ["/design-consulting/", "/services/design-consulting/"],
];

export const SERVICES_HUB_SLUGS = Object.keys(JSON_SLUG_TO_LEGACY).map(s =>
  s.replace(/^\/services\//, "").replace(/\/$/, ""),
);