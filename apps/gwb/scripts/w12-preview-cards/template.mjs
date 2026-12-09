import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const FONTS = path.join(__dirname, '../fonts-local')

export function loadMatchups() {
  return JSON.parse(readFileSync(path.join(__dirname, 'matchups.json'), 'utf8'))
}

function cap(s) {
  return s.charAt(0) + s.slice(1).toLowerCase()
}

export function previewHtml(m, leftImg, rightImg) {
  const recordLine = `${m.left.name.toUpperCase()} (${m.left.record})   VS   ${m.right.name.toUpperCase()} (${m.right.record})`
  const footerRight = `PREVIEW · W12M${m.matchupNum}`
  const leftLabel = `${m.left.name.toUpperCase()} ${m.left.record}`
  const rightLabel = `${m.right.name.toUpperCase()} ${m.right.record}`

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8"/>
<style>
@font-face { font-family: 'Anton'; src: url('file://${FONTS}/Anton-Regular.ttf'); }
@font-face { font-family: 'Bebas'; src: url('file://${FONTS}/BebasNeue-Regular.ttf'); }
@font-face { font-family: 'InterSemi'; src: url('file://${FONTS}/Inter-SemiBold.ttf'); }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { background: #000; }
.slide {
  width: 1000px; height: 1400px;
  background: linear-gradient(180deg, #0c1018 0%, #06080c 100%);
  color: #fff;
  font-family: 'Anton', sans-serif;
  position: relative;
  overflow: hidden;
}
.header { padding: 44px 52px 0; }
.kicker {
  font-family: 'Bebas', sans-serif;
  font-size: 28px;
  letter-spacing: 0.14em;
  color: #d4af37;
  margin-bottom: 6px;
}
.kicker-line {
  height: 2px;
  width: 100%;
  background: linear-gradient(90deg, #d4af37 0%, rgba(212,175,55,0.15) 100%);
  margin-bottom: 16px;
}
.headline {
  font-size: 64px;
  line-height: 1.05;
  letter-spacing: 0.02em;
  text-transform: uppercase;
}
.headline .vs {
  font-size: 48px;
  color: #d4af37;
  margin: 0 0.12em;
}
.records {
  font-family: 'Bebas', sans-serif;
  font-size: 30px;
  letter-spacing: 0.05em;
  color: #d4af37;
  margin-top: 14px;
}
.panels {
  position: relative;
  margin: 32px 52px 0;
  height: 700px;
}
.panel {
  position: absolute;
  top: 0;
  width: 416px;
  height: 638px;
  border-radius: 16px;
  border: 3px solid #d4af37;
  overflow: hidden;
  background: #111;
}
.panel.left { left: 0; }
.panel.right { right: 0; }
.panel img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 8%;
  display: block;
}
.pill {
  position: absolute;
  top: 16px;
  font-family: 'Bebas', sans-serif;
  font-size: 26px;
  padding: 8px 16px;
  border-radius: 999px;
  background: rgba(0,0,0,0.72);
  border: 2px solid #d4af37;
  color: #d4af37;
  z-index: 2;
}
.pill.left { left: 16px; }
.pill.right { right: 16px; }
.vs-disc {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 132px;
  height: 132px;
  border-radius: 50%;
  background: #0a0c10;
  border: 6px solid #0a0c10;
  z-index: 4;
}
.vs-badge {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  width: 92px;
  height: 92px;
  border-radius: 50%;
  background: #d4af37;
  border: 4px solid #1a1408;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'Bebas', sans-serif;
  font-size: 38px;
  color: #111;
  z-index: 5;
  box-shadow: 0 0 0 6px #0a0c10;
}
.mid {
  text-align: center;
  margin-top: 36px;
  padding: 0 52px;
}
.bowl {
  font-size: 42px;
  letter-spacing: 0.04em;
  color: #d4af37;
  font-family: 'Bebas', sans-serif;
  margin-bottom: 20px;
}
.bar-labels {
  display: flex;
  justify-content: space-between;
  font-family: 'Bebas', sans-serif;
  font-size: 30px;
  margin-bottom: 8px;
}
.bar-labels .l { color: #d4af37; }
.bar-labels .r { color: #eee; }
.bar {
  height: 34px;
  display: flex;
  border-radius: 2px;
  overflow: hidden;
}
.bar-fill { background: #d4af37; flex: 1; }
.bar-rest { background: #2d343c; flex: 1; }
.tagline {
  margin-top: 18px;
  font-family: 'InterSemi', sans-serif;
  font-size: 22px;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: #afb0b5;
}
.footer {
  position: absolute;
  left: 52px;
  right: 52px;
  bottom: 38px;
  display: flex;
  justify-content: space-between;
  font-family: 'Bebas', sans-serif;
}
.footer-left { font-size: 22px; color: #5a5f68; letter-spacing: 0.04em; }
.footer-right { font-size: 26px; color: #8a9099; letter-spacing: 0.1em; }
</style>
</head>
<body>
<div class="slide">
  <div class="header">
    <div class="kicker">GWB • WEEK 12</div>
    <div class="kicker-line"></div>
    <div class="headline">${cap(m.left.name)} <span class="vs">vs</span> ${cap(m.right.name)}</div>
    <div class="records">${recordLine}</div>
  </div>
  <div class="panels">
    <div class="panel left">
      <div class="pill left">${leftLabel}</div>
      <img src="file://${leftImg}" alt=""/>
    </div>
    <div class="vs-disc" aria-hidden="true"></div>
    <div class="vs-badge">VS</div>
    <div class="panel right">
      <div class="pill right">${rightLabel}</div>
      <img src="file://${rightImg}" alt=""/>
    </div>
  </div>
  <div class="mid">
    <div class="bowl">${m.title}</div>
    <div class="bar-labels"><span class="l">${m.left.name.toUpperCase()}</span><span class="r">${m.right.name.toUpperCase()}</span></div>
    <div class="bar"><div class="bar-fill"></div><div class="bar-rest"></div></div>
    <div class="tagline">${m.tagline}</div>
  </div>
  <div class="footer">
    <span class="footer-left">gwb_fantasy_football</span>
    <span class="footer-right">${footerRight}</span>
  </div>
</div>
</body>
</html>`
}