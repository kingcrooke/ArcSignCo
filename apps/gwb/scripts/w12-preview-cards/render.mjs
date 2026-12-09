/**
 * Week 12 preview cards, drawn by the renderer that produced main's vs-w13-* cards
 * (PR #184, headless Chrome + Barlow Condensed). CSS and chrome flags match that
 * script. Only the card inputs change.
 */
import { writeFileSync, mkdirSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { loadMatchups } from './matchups.mjs'

const require = createRequire(path.join(path.dirname(fileURLToPath(import.meta.url)), '../../package.json'))
const sharp = require('sharp')

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const FONT = path.join(__dirname, '../fonts-local/BarlowCondensed-ExtraBold.ttf')
const FONT2 = path.join(__dirname, '../fonts-local/BarlowCondensed-Bold.ttf')
const ASSETS = path.join(__dirname, 'assets')
const OUT = path.join(__dirname, 'output')
const SLIDE_SOURCES = path.join(__dirname, '../slide-sources')

function cardsFromMatchups() {
  return loadMatchups().map((m) => ({
    id: `vs-w12-m${m.matchupNum}`,
    week: 12,
    n: m.matchupNum,
    left: m.left.name,
    right: m.right.name,
    leftRec: m.left.record,
    rightRec: m.right.record,
    leftImg: path.join(ASSETS, m.left.panel),
    rightImg: path.join(ASSETS, m.right.panel),
    hook: m.title,
    stakes: m.tagline,
    barLeftPct: m.barLeftPct ?? 50,
  }))
}

function html(card) {
  const preview = `PREVIEW · W${card.week}M${card.n}`
  const bar = card.barLeftPct
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<style>
@font-face { font-family: "BarlowX"; src: url("file://${FONT}"); font-weight: 800; }
@font-face { font-family: "BarlowB"; src: url("file://${FONT2}"); font-weight: 700; }
* { margin: 0; padding: 0; box-sizing: border-box; }
html, body { width: 1000px; height: 1400px; overflow: hidden; background: #0B0E13; }
.card { position: relative; width: 1000px; height: 1400px; background: #0B0E13; font-family: "BarlowX", "Arial Narrow", Impact, sans-serif; }
.kicker {
  position: absolute; left: 62px; top: 46px;
  color: #E6B81C; font-size: 22px; letter-spacing: 1.6px;
  line-height: 1; text-transform: uppercase;
}
.rule {
  position: absolute; left: 62px; top: 98px; width: 876px; height: 3px;
  background: #E6B81C;
}
.title {
  position: absolute; left: 62px; top: 128px; right: 40px;
  color: #fff; font-size: 92px; line-height: 0.92; letter-spacing: 0.5px;
  white-space: nowrap;
}
.title .vs {
  font-size: 58px; letter-spacing: 0; margin: 0 10px; position: relative; top: -6px;
  font-family: "BarlowB", sans-serif;
}
.sub {
  position: absolute; left: 62px; top: 246px;
  color: #E6B81C; font-size: 34px; letter-spacing: 0.4px; line-height: 1;
  white-space: nowrap;
}
.panel {
  position: absolute; top: 316px; width: 426px; height: 648px;
  border: 5px solid #E6B81C; border-radius: 22px; overflow: hidden;
  background: #111;
}
.panel.left { left: 56px; }
.panel.right { left: 536px; }
.panel img {
  width: 100%; height: 100%; object-fit: cover; object-position: center 18%;
  display: block;
}
.chip {
  position: absolute; top: 18px; left: 50%; transform: translateX(-50%);
  background: #0B0E13; color: #E6B81C;
  border: 3px solid #E6B81C; border-radius: 999px;
  padding: 6px 16px 4px;
  font-size: 22px; letter-spacing: 0.6px; line-height: 1;
  white-space: nowrap;
}
.vsdisc {
  position: absolute; left: 458px; top: 588px; width: 104px; height: 104px;
  border-radius: 50%; background: #E6B81C; color: #0B0E13;
  display: flex; align-items: center; justify-content: center;
  font-size: 40px; letter-spacing: 0.5px; line-height: 1;
  box-shadow: 0 6px 16px rgba(0,0,0,0.45);
  z-index: 3;
}
.hook {
  position: absolute; left: 62px; top: 988px; right: 40px;
  color: #E6B81C; font-size: 48px; letter-spacing: 0.4px; line-height: 1;
  white-space: nowrap;
}
.names {
  position: absolute; left: 62px; top: 1072px; width: 876px;
  display: flex; justify-content: space-between; align-items: flex-end;
}
.name-l { color: #E6B81C; font-size: 34px; letter-spacing: 0.6px; line-height: 1; }
.name-r { color: #fff; font-size: 34px; letter-spacing: 0.6px; line-height: 1; }
.bar {
  position: absolute; left: 60px; top: 1128px; width: 880px; height: 14px;
  border-radius: 2px; overflow: hidden; display: flex; background: #2C3749;
}
.bar .gold { width: ${bar}%; background: #E6B81C; }
.bar .slate { width: ${100 - bar}%; background: #2C3749; }
.stakes {
  position: absolute; left: 62px; top: 1162px; right: 40px;
  color: #A3A7B2; font-family: "BarlowB", sans-serif;
  font-size: 22px; letter-spacing: 0.6px; line-height: 1;
  white-space: nowrap;
}
.foot {
  position: absolute; left: 62px; top: 1320px; width: 876px;
  display: flex; justify-content: space-between;
  color: #A3A7B2; font-family: "BarlowB", sans-serif;
  font-size: 20px; letter-spacing: 1.2px; line-height: 1;
}
</style>
</head>
<body>
<div class="card">
  <div class="kicker">GWB · WEEK ${card.week}</div>
  <div class="rule"></div>
  <div class="title">${card.left.toUpperCase()} <span class="vs">vs</span> ${card.right.toUpperCase()}</div>
  <div class="sub">${card.left.toUpperCase()} (${card.leftRec}) VS ${card.right.toUpperCase()} (${card.rightRec})</div>
  <div class="panel left">
    <img src="file://${card.leftImg}" alt="" />
    <div class="chip">${card.left.toUpperCase()} ${card.leftRec}</div>
  </div>
  <div class="panel right">
    <img src="file://${card.rightImg}" alt="" />
    <div class="chip">${card.right.toUpperCase()} ${card.rightRec}</div>
  </div>
  <div class="vsdisc">VS</div>
  <div class="hook">${card.hook}</div>
  <div class="names">
    <div class="name-l">${card.left.toUpperCase()}</div>
    <div class="name-r">${card.right.toUpperCase()}</div>
  </div>
  <div class="bar"><div class="gold"></div><div class="slate"></div></div>
  <div class="stakes">${card.stakes}</div>
  <div class="foot"><span>GWB_FANTASY_FOOTBALL</span><span>${preview}</span></div>
</div>
</body>
</html>`
}

const onlyArg = process.argv.find((a) => a.startsWith('--only='))
const only = onlyArg
  ? new Set(
      onlyArg
        .slice('--only='.length)
        .split(',')
        .map((s) => parseInt(s.trim(), 10))
        .filter((n) => !Number.isNaN(n)),
    )
  : null

mkdirSync(OUT, { recursive: true })

for (const card of cardsFromMatchups()) {
  if (only && !only.has(card.n)) continue
  const htmlPath = path.join(OUT, `${card.id}.html`)
  const shot = path.join(OUT, `${card.id}.shot.png`)
  const out = path.join(OUT, `${card.id}.png`)
  writeFileSync(htmlPath, html(card))
  const r = spawnSync('timeout', [
    '12',
    'google-chrome',
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-sandbox',
    '--force-device-scale-factor=1',
    '--default-background-color=0B0E13',
    `--screenshot=${shot}`,
    '--window-size=1000,1400',
    `file://${htmlPath}`,
  ], { stdio: 'inherit' })
  if (r.status !== 0 && r.status !== 124) {
    console.error('chrome failed', r.status)
    process.exit(r.status ?? 1)
  }
  const meta = await sharp(shot).metadata()
  console.log(card.id, 'shot', meta.width, meta.height, 'chrome', r.status)
  if (meta.width !== 1000 || meta.height !== 1400) {
    throw new Error(`${card.id} shot is ${meta.width}x${meta.height}`)
  }
  await sharp(shot).png().toFile(out)
  await sharp(shot).png().toFile(path.join(SLIDE_SOURCES, `${card.id}.png`))
  console.log('wrote', out)
}
