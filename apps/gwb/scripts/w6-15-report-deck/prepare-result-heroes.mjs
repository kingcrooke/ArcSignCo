/**
 * Build winner/loser JPG panels for report decks from result card PNGs.
 */
import { mkdirSync, existsSync, copyFileSync, readdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const SLIDE_SOURCES = path.join(__dirname, '../slide-sources')
const OUT = path.join(__dirname, 'result-heroes')
mkdirSync(OUT, { recursive: true })

const WIN = { left: 8, top: 300, width: 472, height: 680 }
const LOSE = { left: 520, top: 348, width: 472, height: 620 }

function findResultPng(basename) {
  const exact = path.join(SLIDE_SOURCES, `${basename}.png`)
  if (existsSync(exact)) return exact
  const hit = readdirSync(SLIDE_SOURCES).find(
    (f) => f.startsWith(`${basename}`) && f.endsWith('.png'),
  )
  return hit ? path.join(SLIDE_SOURCES, hit) : null
}

async function fromPng(basename) {
  const src = findResultPng(basename)
  if (!src) {
    console.error('missing', basename)
    return false
  }
  const winOut = path.join(OUT, `${basename}-winner.jpg`)
  const loseOut = path.join(OUT, `${basename}-loser.jpg`)
  await sharp(src).extract(WIN).jpeg({ quality: 90, mozjpeg: true }).toFile(winOut)
  await sharp(src).extract(LOSE).jpeg({ quality: 90, mozjpeg: true }).toFile(loseOut)
  return true
}

async function fromWeekAssets(week) {
  const dir = path.join(__dirname, `../w${week}-result-cards/assets`)
  if (!existsSync(dir)) return
  const matchups = week === 15 ? [1, 2, 4, 5] : [1, 2, 3, 4, 5, 6]
  for (const m of matchups) {
    const base = `results-w${week}-m${m}`
    for (const side of ['winner', 'loser']) {
      const src = path.join(dir, `${base}-${side}.jpg`)
      const dest = path.join(OUT, `${base}-${side}.jpg`)
      if (existsSync(src)) copyFileSync(src, dest)
    }
  }
}

const weeks = process.argv
  .find((a) => a.startsWith('--weeks='))
  ?.slice('--weeks='.length)
  .split(',')
  .map((s) => Number(s.trim()))
  .filter((n) => n >= 6 && n <= 16) ?? [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]

for (const week of weeks) {
  await fromWeekAssets(week)
  const matchups = week === 15 ? [1, 2, 4, 5] : [1, 2, 3, 4, 5, 6]
  for (const m of matchups) {
    const base = `results-w${week}-m${m}`
    const win = path.join(OUT, `${base}-winner.jpg`)
    if (!existsSync(win)) await fromPng(base)
  }
}
console.log('result heroes in', OUT)