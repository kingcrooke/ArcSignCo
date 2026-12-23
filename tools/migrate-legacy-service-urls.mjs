#!/usr/bin/env node
/** Replace legacy service paths with /services/* equivalents across marketing HTML. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { REDIRECT_CANDIDATES } from "./services-hub-legacy-map.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function bareLoc(p) {
  return p.endsWith("/") ? p.slice(0, -1) : p;
}

const PAIRS = [];
for (const [from, to] of REDIRECT_CANDIDATES) {
  const bare = bareLoc(from);
  PAIRS.push([from, to]);
  PAIRS.push([bare, to]);
  PAIRS.push([`${bare}/`, to]);
}

const SKIP_DIRS = new Set(["node_modules", ".git", "apps", "gwb-fe006a16", "dynasty-1581d86a", "guarderia-dfe200bb", "novastage-2c397e45", "crooke-7c3a9e12", "quote-engine"]);

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const fp = path.join(dir, name);
    const st = fs.statSync(fp);
    if (st.isDirectory()) walk(fp, out);
    else if (/\.(html|xml|mjs|js|md)$/.test(name) && !name.includes("migrate-legacy")) out.push(fp);
  }
  return out;
}

let filesPatched = 0;
for (const fp of walk(root)) {
  if (fp.includes(`${path.sep}tools${path.sep}`) && !fp.endsWith(".mjs")) continue;
  let text = fs.readFileSync(fp, "utf8");
  const orig = text;
  for (const [from, to] of PAIRS) {
    const fromBare = bareLoc(from);
    text = text.split(`href="${from}"`).join(`href="${to}"`);
    text = text.split(`href='${from}'`).join(`href='${to}'`);
    text = text.split(`"${from}#`).join(`"${to}#`);
    text = text.split(`item": "https://arcsignco.com${fromBare}"`).join(`item": "https://arcsignco.com${bareLoc(to)}"`);
    text = text.split(`"url": "https://arcsignco.com${fromBare}"`).join(`"url": "https://arcsignco.com${bareLoc(to)}"`);
    text = text.split(`<loc>https://arcsignco.com${from}</loc>`).join(`<loc>https://arcsignco.com${to}</loc>`);
    text = text.split(`<loc>https://arcsignco.com${fromBare}</loc>`).join(`<loc>https://arcsignco.com${to}</loc>`);
  }
  if (text !== orig) {
    fs.writeFileSync(fp, text);
    filesPatched++;
    console.log("patched", path.relative(root, fp));
  }
}

// Canonical / og:url on legacy pages still on disk for deploy fallback
for (const [from, to] of REDIRECT_CANDIDATES) {
  const legacyDir = from.replace(/^\//, "").replace(/\/$/, "");
  const fp = path.join(root, legacyDir, "index.html");
  if (!fs.existsSync(fp)) continue;
  let html = fs.readFileSync(fp, "utf8");
  const canon = `https://arcsignco.com${to}`;
  const orig = html;
  html = html.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${canon}">`);
  html = html.replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${canon}">`);
  if (html !== orig) {
    fs.writeFileSync(fp, html);
    console.log("canonical", legacyDir);
  }
}

console.log(`${filesPatched} file(s) updated`);