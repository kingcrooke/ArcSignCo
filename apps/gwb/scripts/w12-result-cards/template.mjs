import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const FONTS = path.join(__dirname, '../fonts-local')

export function loadResults() {
  return JSON.parse(readFileSync(path.join(__dirname, 'results.json'), 'utf8'))
}

export function resultHtml(r, winnerImg, loserImg) {
  const total = r.winnerPoints + r.loserPoints
  const barWin = Math.round((r.winnerPoints / total) * 100)
  const wUp = r.winner.toUpperCase()
  const lUp = r.loser.toUpperCase()
  const headline = `${wUp} <span class="beats">BEATS</span> <span class="loser-name">${lUp}</span>`
  const recordLine = `${wUp} (${r.winnerRecord}) BEATS ${lUp} (${r.loserRecord})`
  const scorePill = `${r.winnerPointsDisplay}-${r.loserPointsDisplay}`
  const footerRight = `RESULTS • W12RM${r.matchupNum}`

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8"/>
<style>
@font-face { font-family: 'Anton'; src: url('file://${FONTS}/Anton-Regular.ttf'); }
@font-face { font-family: 'Bebas'; src: url('file://${FONTS}/BebasNeue-Regular.ttf'); }
* { box-sizing: border-box; margin: 0; padding: 0; }
body { background: #080a0e; }
.slide {
  width: 1000px; height: 1400px;
  background: linear-gradient(180deg, #0d1118 0%, #080a0f 55%, #06080c 100%);
  color: #fff;
  font-family: 'Anton', sans-serif;
  position: relative;
  overflow: hidden;
}
.header { padding: 36px 48px 0; text-align: center; }
.kicker {
  font-family: 'Bebas', sans-serif;
  font-size: 26px;
  letter-spacing: 0.14em;
  color: #d4af37;
}
.kicker-line {
  height: 2px; width: 100%; margin: 8px 0 14px;
  background: linear-gradient(90deg, rgba(212,175,55,0.15), #d4af37, rgba(212,175,55,0.15));
}
.final { font-size: 56px; line-height: 1.05; letter-spacing: 0.02em; }
.final .beats { color: #d4af37; font-size: 52px; }
.final .loser-name { color: #9aa3ad; }
.scoreline {
  margin-top: 10px;
  font-family: 'Bebas', sans-serif;
  font-size: 30px;
  color: #d4af37;
  letter-spacing: 0.05em;
}
.cards { position: relative; margin: 22px 40px 0; height: 620px; }
.winner {
  position: absolute; left: 0; top: 0; width: 432px; height: 600px;
  border-radius: 16px; border: 4px solid #d4af37;
  box-shadow: 0 0 24px rgba(212,175,55,0.35);
  overflow: hidden; background: #111; z-index: 2;
}
.loser {
  position: absolute; right: 0; top: 42px; width: 432px; height: 548px;
  border-radius: 16px; border: 3px solid #4a5058;
  overflow: hidden; background: #111; z-index: 1;
}
.panel img {
  width: 100%; height: 100%; object-fit: cover; object-position: center 15%;
  display: block; transform: scale(1.03);
}
.pill {
  position: absolute; top: 14px; left: 14px; z-index: 3;
  font-family: 'Bebas', sans-serif; font-size: 22px; letter-spacing: 0.06em;
  padding: 7px 14px; border-radius: 999px;
  background: rgba(0,0,0,0.75); border: 2px solid #d4af37; color: #d4af37;
}
.pill.dim { border-color: #6a7078; color: #e8e8e8; }
.badge {
  position: absolute; bottom: 14px; right: 14px; z-index: 3;
  font-family: 'Bebas', sans-serif; font-size: 20px; letter-spacing: 0.08em;
  padding: 7px 16px; border-radius: 999px;
}
.badge.win { background: #d4af37; color: #0a0806; }
.badge.lose { background: #3a4450; color: #fff; }
.score-pill {
  position: absolute; left: 50%; top: 268px; transform: translate(-50%, 0);
  z-index: 5;
  font-family: 'Bebas', sans-serif; font-size: 28px; letter-spacing: 0.04em;
  padding: 10px 22px; border-radius: 999px;
  background: #d4af37; color: #0a0806;
  border: 3px solid #1a1408;
  white-space: nowrap;
}
.mid { text-align: center; padding: 20px 48px 0; }
.bowl { font-size: 42px; color: #d4af37; letter-spacing: 0.06em; margin-bottom: 10px; }
.scores {
  display: flex; justify-content: space-between;
  font-family: 'Bebas', sans-serif; font-size: 28px; margin-bottom: 8px;
}
.scores .w { color: #d4af37; }
.bar { height: 12px; border-radius: 8px; overflow: hidden; background: #2a2f38; display: flex; margin: 0 48px; }
.bar-fill { background: linear-gradient(90deg, #e8c547, #b8922a); height: 100%; }
.tagline {
  margin-top: 12px; font-family: 'Bebas', sans-serif; font-size: 22px;
  color: #8a9099; letter-spacing: 0.04em;
}
.footer {
  position: absolute; left: 48px; right: 48px; bottom: 36px;
  display: flex; justify-content: space-between;
  font-family: 'Bebas', sans-serif;
}
.footer-left { font-size: 20px; color: #4a5058; letter-spacing: 0.06em; }
.footer-right { font-size: 24px; color: #6a7078; letter-spacing: 0.12em; }
</style>
</head>
<body>
<div class="slide">
  <div class="header">
    <div class="kicker">GWB • WEEK 12</div>
    <div class="kicker-line"></div>
    <div class="final">${headline}</div>
    <div class="scoreline">${recordLine}</div>
  </div>
  <div class="cards">
    <div class="winner panel">
      <img src="file://${winnerImg}" alt=""/>
      <div class="pill">${wUp} ${r.winnerRecord}</div>
      <div class="badge win">WINNER</div>
    </div>
    <div class="loser panel">
      <img src="file://${loserImg}" alt=""/>
      <div class="pill dim">${lUp} ${r.loserRecord}</div>
      <div class="badge lose">LOSS</div>
    </div>
    <div class="score-pill">${scorePill}</div>
  </div>
  <div class="mid">
    <div class="bowl">${r.bowlTitle}</div>
    <div class="scores">
      <span class="w">${wUp} ${r.winnerPointsDisplay}</span>
      <span>${r.loserPointsDisplay} ${lUp}</span>
    </div>
    <div class="bar"><div class="bar-fill" style="width:${barWin}%"></div></div>
    <div class="tagline">FINAL • ${r.topScorerLine} TOP SCORE</div>
  </div>
  <div class="footer">
    <div class="footer-left">GWB_FANTASY_FOOTBALL</div>
    <div class="footer-right">${footerRight}</div>
  </div>
</div>
</body>
</html>`
}