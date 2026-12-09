import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const FONTS = path.join(__dirname, '../fonts-local')

/** Layout matched to main vs-w13-* preview cards (1000×1400). */
export function loadMatchups() {
  return JSON.parse(readFileSync(path.join(__dirname, 'matchups.json'), 'utf8'))
}

function cap(s) {
  return s.charAt(0) + s.slice(1).toLowerCase()
}

export function previewHtml(m, leftImg, rightImg) {
  const recordLine = `${m.left.name.toUpperCase()} (${m.left.record})      vs      ${m.right.name.toUpperCase()} (${m.right.record})`
  const footerRight = `PREVIEW · W12M${m.matchupNum}`
  const leftLabel = `${m.left.name.toUpperCase()} ${m.left.record}`
  const rightLabel = `${m.right.name.toUpperCase()} ${m.right.record}`
  const barLeft = m.barLeftPct ?? 50

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8"/>
<style>
@font-face { font-family: 'Anton'; src: url('file://${FONTS}/Anton-Regular.ttf'); }
@font-face { font-family: 'Bebas'; src: url('file://${FONTS}/BebasNeue-Regular.ttf'); }
@font-face { font-family: 'Montserrat'; src: url('file://${FONTS}/Montserrat-Bold.ttf'); font-weight: 700; }
@font-face { font-family: 'Inter'; src: url('file://${FONTS}/Inter-Regular.ttf'); font-weight: 400; }
@font-face { font-family: 'Inter'; src: url('file://${FONTS}/Inter-SemiBold.ttf'); font-weight: 600; }
@font-face { font-family: 'Inter'; src: url('file://${FONTS}/Inter-Bold.ttf'); font-weight: 700; }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { background: #030406; }
.slide {
  width: 1000px; height: 1400px;
  background: #030406;
  color: #fff;
  font-family: 'Anton', sans-serif;
  position: relative;
  overflow: hidden;
}
.kicker {
  position: absolute; left: 67px; right: 67px; top: 50px;
  font-family: 'Inter', sans-serif;
  font-weight: 800;
  font-size: 29px;
  line-height: 1;
  letter-spacing: 0.202em;
  color: #dfab48;
  text-transform: uppercase;
}
.kicker-line {
  position: absolute; left: 67px; right: 67px; top: 98px;
  height: 2px;
  background: #2a2e34;
}
.headline {
  position: absolute; left: 67px; right: 67px; top: 143px;
  font-family: 'Anton', sans-serif;
  font-size: 84px;
  line-height: 0.85;
  letter-spacing: 0.015em;
  text-transform: uppercase;
  text-align: left;
}
.headline .vs {
  font-size: 86px;
  color: #ffffff;
  margin: 0 3px;
  text-transform: lowercase;
  font-weight: 400;
}
.records {
  position: absolute; left: 67px; right: 67px; top: 252px;
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  font-size: 32px;
  line-height: 0.96;
  letter-spacing: 0.03em;
  white-space: pre;
  color: #e6b14b;
}
.panel {
  position: absolute;
  overflow: hidden;
  background: #0c0e12;
}
.panel-left {
  left: 61px; top: 322px;
  width: 416px; height: 638px;
  border-radius: 15px;
  border: 4px solid #d4af37;
  box-shadow: 0 0 40px rgba(212,175,55,0.45), 0 0 80px rgba(212,175,55,0.18);
}
.panel-right {
  left: 542px; top: 326px;
  width: 439px; height: 672px;
  border-radius: 14px;
  border: 4px solid #3a4048;
  box-shadow: inset 0 0 0 1px rgba(0,0,0,0.55);
}
.panel img {
  position: absolute; inset: 0;
  width: 100%; height: 100%;
  object-fit: cover;
  object-position: center 10%;
  display: block;
}
.pill {
  position: absolute;
  font-family: 'Montserrat', sans-serif;
  font-weight: 700;
  font-size: 26px;
  letter-spacing: 0.14em;
  padding: 8px 18px;
  border-radius: 999px;
  background: rgba(8,8,10,0.88);
  z-index: 2;
  text-transform: uppercase;
}
.pill-left { top: 16px; left: 16px; border: 2px solid #d4af37; color: #d4af37; }
.pill-right { top: 16px; right: 16px; border: 2px solid #e87898; color: #f0b8c8; background: rgba(12,8,10,0.9); }
.vs-badge {
  position: absolute;
  left: 500px; top: 640px;
  transform: translate(-50%, -50%);
  box-sizing: border-box;
  width: 191px; height: 191px;
  border-radius: 50%;
  background: #d4af37;
  box-shadow: inset 0 0 0 2px #1c1608;
  display: flex; align-items: center; justify-content: center;
  font-size: 66px; line-height: 1;
  color: #0a0806;
  z-index: 6;
}
.bowl {
  position: absolute; left: 67px; right: 67px; top: 960px;
  text-align: left;
  font-family: 'Bebas', sans-serif;
  font-size: 51px;
  line-height: 0.98;
  letter-spacing: 0.05em;
  color: #d4af37;
}
.pct-left {
  position: absolute; left: 67px; top: 998px;
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  font-size: 38px;
  line-height: 1;
  letter-spacing: 0.02em;
  color: #d4af37;
}
.pct-right {
  position: absolute; right: 67px; top: 998px;
  white-space: nowrap;
  font-family: 'Inter', sans-serif;
  font-weight: 700;
  font-size: 38px;
  line-height: 1;
  letter-spacing: 0.02em;
  color: #f0f2f5;
  text-align: right;
}
.bar {
  position: absolute; left: 67px; right: 67px; top: 1015px;
  height: 32px;
  border-radius: 4px;
  overflow: hidden;
  background: #1e242c;
  display: flex;
}
.bar-fill { background: #d4af37; height: 100%; }
.tagline {
  position: absolute; left: 67px; right: 67px; top: 1062px;
  text-align: center;
  font-family: 'Inter', sans-serif;
  font-weight: 600;
  font-size: 22px;
  letter-spacing: 0.02em;
  color: #afb0b5;
}
.footer-left {
  position: absolute; left: 67px; bottom: 38px;
  font-family: 'Bebas', sans-serif;
  font-size: 22px;
  color: #5a5f68;
  letter-spacing: 0.04em;
}
.footer-right {
  position: absolute; right: 67px; bottom: 38px;
  font-family: 'Bebas', sans-serif;
  font-size: 26px;
  color: #8a9099;
  letter-spacing: 0.1em;
}
</style>
</head>
<body>
<div class="slide">
  <div class="kicker">GWB • WEEK 12</div>
  <div class="kicker-line"></div>
  <div class="headline">${cap(m.left.name)} <span class="vs">vs</span> ${cap(m.right.name)}</div>
  <div class="records">${recordLine}</div>
  <div class="panel panel-left">
    <div class="pill pill-left">${leftLabel}</div>
    <img src="file://${leftImg}" alt=""/>
  </div>
  <div class="panel panel-right">
    <div class="pill pill-right">${rightLabel}</div>
    <img src="file://${rightImg}" alt=""/>
  </div>
  <div class="vs-badge">VS</div>
  <div class="bowl">${m.title}</div>
  <div class="pct-left">${cap(m.left.name)} 50%</div>
  <div class="pct-right">${cap(m.right.name)} 50%</div>
  <div class="bar"><div class="bar-fill" style="width: ${barLeft}%"></div></div>
  <div class="tagline">${m.tagline}</div>
  <div class="footer-left">gwb_fantasy_football</div>
  <div class="footer-right">${footerRight}</div>
</div>
</body>
</html>`
}