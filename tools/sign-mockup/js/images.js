// Turns a user-picked file into a canvas. Safari decodes HEIC natively; other browsers fall back
// to libheif (vendor/heic-to), loaded only when it is needed.
const HEIC_BRANDS = ["heic", "heix", "hevc", "hevx", "heim", "heis", "hevm", "hevs", "mif1", "msf1"];
const HEIC_LIB = new URL("../vendor/heic-to-1.6.5.min.js", import.meta.url).href;

export async function isHeic(file) {
  if (/\.(heic|heif)$/i.test(file.name || "") || /image\/hei[cf]/i.test(file.type || "")) return true;
  const head = new Uint8Array(await file.slice(0, 16).arrayBuffer());
  const text = String.fromCharCode(...head);
  return text.slice(4, 8) === "ftyp" && HEIC_BRANDS.includes(text.slice(8, 12));
}

function decodeWithImg(blob) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      const done = () => { URL.revokeObjectURL(url); resolve(img); };
      img.decode ? img.decode().then(done, done) : done();
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error("decode")); };
    img.src = url;
  });
}

async function decodeHeic(file, onStatus) {
  onStatus?.("Converting the iPhone photo…");
  const { heicTo } = await import(HEIC_LIB);
  return heicTo({ blob: file, type: "bitmap" });
}

export function toCanvas(source, maxSide) {
  const w = source.naturalWidth || source.width || 1024, h = source.naturalHeight || source.height || 1024;
  const k = Math.min(1, maxSide / Math.max(w, h));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(w * k));
  canvas.height = Math.max(1, Math.round(h * k));
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
  return canvas;
}

// SVGs with no width/height report 0x0 (or 150x150 in some browsers); give them a usable raster size.
async function svgSize(file) {
  const text = await file.text();
  const vb = text.match(/viewBox\s*=\s*["']\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/i);
  return vb ? { w: Number(vb[1]), h: Number(vb[2]) } : null;
}

export async function loadImageFile(file, { maxSide = 3200, onStatus } = {}) {
  const heic = await isHeic(file);
  let source = null;
  try {
    source = await decodeWithImg(file);
  } catch (err) {
    if (!heic) throw new Error("This file couldn't be opened as an image. Try a JPEG, PNG, WebP, SVG, or an iPhone photo.");
  }
  if (!source) {
    try {
      source = await decodeHeic(file, onStatus);
    } catch (err) {
      console.error(err);
      throw new Error("This iPhone photo couldn't be converted. On the iPhone, go to Settings, then Camera, then Formats, and choose Most Compatible, or send it as a JPEG.");
    }
  }
  if (/svg/i.test(file.type) || /\.svg$/i.test(file.name || "")) {
    const vb = await svgSize(file).catch(() => null);
    const ratio = vb && vb.w && vb.h ? vb.h / vb.w : (source.naturalHeight || 1) / (source.naturalWidth || 1);
    const canvas = document.createElement("canvas");
    canvas.width = 2048;
    canvas.height = Math.max(1, Math.round(2048 * ratio));
    canvas.getContext("2d").drawImage(source, 0, 0, canvas.width, canvas.height);
    return { canvas, heic };
  }
  const canvas = toCanvas(source, maxSide);
  if (source.close) source.close();
  return { canvas, heic };
}

// Sign typefaces, self-hosted from ../fonts (SIL Open Font License, see fonts/LICENSE.txt).
// Each file is a Latin-1 subset at one weight. The system stack after it covers the moment
// before the file loads and any character outside the subset.
const font = (family, file, weight, fallback) => ({ family, file, weight, css: (px) => `${weight} ${px}px "${family}", ${fallback}` });
export const FONTS = {
  sans: { label: "Bold sans", ...font("Arc Montserrat", "montserrat-800.v1.woff2", 800, `"Arial Black", Arial, sans-serif`) },
  wide: { label: "Wide sans", ...font("Arc Archivo Wide", "archivo-wide-800.v1.woff2", 800, `"Arial Black", Arial, sans-serif`) },
  condensed: { label: "Condensed", ...font("Arc Oswald", "oswald-600.v1.woff2", 600, `"Arial Narrow", Impact, sans-serif`) },
  grotesque: { label: "Condensed grotesque", ...font("Arc Barlow Condensed", "barlow-condensed-700.v1.woff2", 700, `"Arial Narrow", Impact, sans-serif`) },
  block: { label: "Tall block", ...font("Arc Anton", "anton-400.v1.woff2", 400, `Impact, "Arial Narrow", sans-serif`) },
  slab: { label: "Bold slab", ...font("Arc Roboto Slab", "roboto-slab-700.v1.woff2", 700, `Georgia, "Times New Roman", serif`) },
  serif: { label: "Classic serif", ...font("Arc Source Serif", "sourceserif4-700.v1.woff2", 700, `Georgia, "Times New Roman", serif`) },
  architectural: { label: "Architectural serif", ...font("Arc Cormorant", "cormorant-garamond-700.v1.woff2", 700, `Georgia, "Times New Roman", serif`) },
  geometric: { label: "Modern geometric", ...font("Arc Work Sans", "work-sans-800.v1.woff2", 800, `"Arial Black", Arial, sans-serif`) },
  marquee: { label: "Retro marquee", ...font("Arc Bebas Neue", "bebas-neue-400.v1.woff2", 400, `Impact, "Arial Narrow", sans-serif`) },
  display: { label: "Tall display", ...font("Arc Alumni Sans", "alumni-sans-800.v1.woff2", 800, `"Arial Narrow", Impact, sans-serif`) },
  script: { label: "Script", ...font("Arc Pacifico", "pacifico-400.v1.woff2", 400, `"Brush Script MT", cursive`) },
};

let fontsReady = null;
// Loads every sign font once. Resolves when all have loaded or failed; a failed font falls back
// to its system stack, so the promise never rejects.
export function loadSignFonts() {
  if (fontsReady) return fontsReady;
  if (typeof FontFace === "undefined" || !document.fonts) return (fontsReady = Promise.resolve());
  fontsReady = Promise.all(Object.values(FONTS).map(async (f) => {
    try {
      const face = new FontFace(f.family, `url(${new URL(`../fonts/${f.file}`, import.meta.url)}) format("woff2")`, { weight: String(f.weight), display: "swap" });
      document.fonts.add(await face.load());
    } catch { /* system fallback */ }
  }));
  return fontsReady;
}

// Renders a one-line text sign. Returns a canvas whose size defines the sign's aspect ratio.
// Only the letters are drawn: no shadow or glow, since depth and lighting come from the renderer.
export function renderTextSign({ text, font = "sans", color = "#ffffff", lineColors, background = "#0b1d33", transparent = false }) {
  const raw = (text || "").trim() || "Your Business";
  const lines = raw.split(/\n/).map(l => l.trim()).filter((l, i, a) => l || a.length === 1);
  if (!lines.length) lines.push("Your Business");
  const colors = Array.isArray(lineColors) && lineColors.length ? lineColors : [color];
  const px = 220;
  const lineGap = Math.round(px * 0.2);
  const pad = Math.round(px * 0.42);
  const measure = document.createElement("canvas").getContext("2d");
  const fontCss = (FONTS[font] || FONTS.sans).css(px);
  measure.font = fontCss;
  let maxW = 0, totalH = 0;
  const metrics = lines.map(line => {
    const m = measure.measureText(line || " ");
    const ascent = m.actualBoundingBoxAscent || px * 0.75;
    const descent = m.actualBoundingBoxDescent || px * 0.2;
    const tw = Math.ceil(Math.max(m.width, (m.actualBoundingBoxLeft || 0) + (m.actualBoundingBoxRight || 0)));
    maxW = Math.max(maxW, tw);
    totalH += ascent + descent;
    return { line, ascent, descent, tw };
  });
  totalH += lineGap * Math.max(0, lines.length - 1);
  const canvas = document.createElement("canvas");
  canvas.width = Math.min(4096, maxW + pad * 2);
  canvas.height = Math.ceil(totalH + pad * 1.4);
  const ctx = canvas.getContext("2d");
  if (!transparent) {
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  ctx.font = fontCss;
  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "center";
  let y = pad + metrics[0].ascent;
  for (let i = 0; i < metrics.length; i++) {
    const { line, ascent, descent, tw } = metrics[i];
    const scaleX = Math.min(1, (canvas.width - pad * 2) / tw);
    ctx.save();
    ctx.translate(canvas.width / 2, y);
    ctx.scale(scaleX, 1);
    ctx.fillStyle = colors[i] || colors[0] || color;
    ctx.fillText(line, 0, 0);
    ctx.restore();
    if (i < metrics.length - 1) y += ascent + descent + lineGap;
  }
  return canvas;
}
