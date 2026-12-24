import { readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const wgPath = path.join(__dirname, '../../src/lib/weekGraphics.ts')
let src = readFileSync(wgPath, 'utf8')

function slideTitle(slide) {
  if (slide.layout === 'table' && slide.titleGold) {
    return `${slide.title} ${slide.titleGold}`
  }
  if (slide.titleGold && slide.layout === 'matchup') {
    return `${slide.title.replace(/ DEF\..*/i, '')}`
  }
  return [slide.title, slide.titleGold].filter(Boolean).join(' ')
}

const blocks = []
for (let week = 6; week <= 15; week++) {
  const data = JSON.parse(
    readFileSync(path.join(__dirname, 'report-data', `w${week}.json`), 'utf8'),
  )
  const lines = data.ordered.map(
    (s) => `  w4('${s.id}', ${JSON.stringify(slideTitle(s))}),`,
  )
  blocks.push(`const WEEK_${week}_REPORT: PublishedSlide[] = [\n${lines.join('\n')}\n]`)
}

const marker = 'const WEEK_5_REPORT: PublishedSlide[] = ['
const idx = src.indexOf(marker)
if (idx < 0) throw new Error('marker not found')
const endWeek5 = src.indexOf('\n]\n\nconst RESULTS_W1', idx)
const insert = `\n\n${blocks.join('\n\n')}\n`
src = src.slice(0, endWeek5 + 2) + insert + src.slice(endWeek5 + 2)

const reportBlock = `  const reportByWeek: Record<number, PublishedSlide[]> = {
    1: publish(WEEK_1_REPORT),
    2: publish(WEEK_2_REPORT),
    3: publish(WEEK_3_REPORT),
    4: publish(WEEK_4_REPORT),
    5: publish(WEEK_5_REPORT),
  }`
const newReportBlock = `  const reportByWeek: Record<number, PublishedSlide[]> = {
    1: publish(WEEK_1_REPORT),
    2: publish(WEEK_2_REPORT),
    3: publish(WEEK_3_REPORT),
    4: publish(WEEK_4_REPORT),
    5: publish(WEEK_5_REPORT),
    6: publish(WEEK_6_REPORT),
    7: publish(WEEK_7_REPORT),
    8: publish(WEEK_8_REPORT),
    9: publish(WEEK_9_REPORT),
    10: publish(WEEK_10_REPORT),
    11: publish(WEEK_11_REPORT),
    12: publish(WEEK_12_REPORT),
    13: publish(WEEK_13_REPORT),
    14: publish(WEEK_14_REPORT),
    15: publish(WEEK_15_REPORT),
  }`
src = src.replace(reportBlock, newReportBlock)

if (!src.includes('WEEK_14_MATCHUPS')) {
  const w15Matchups = `const WEEK_15_MATCHUPS: PublishedSlide[] = [`
  const insertMatchups = `

const WEEK_14_MATCHUPS: PublishedSlide[] = [
  vs('vs-w14-m1', 'Narking vs Crooke'),
  vs('vs-w14-m2', 'Danny vs Hady'),
  vs('vs-w14-m3', 'Mauricio vs Steven'),
  vs('vs-w14-m4', 'Kayser vs Manny'),
  vs('vs-w14-m5', 'Eric vs Matt'),
  vs('vs-w14-m6', 'Jamil vs Frankie'),
]

const WEEK_16_MATCHUPS: PublishedSlide[] = [
  vs('vs-w16-m1', 'Hady vs Manny'),
  vs('vs-w16-m2', 'Steven vs Matt'),
  vs('vs-w16-m3', 'Mauricio vs Eric'),
  vs('vs-w16-m4', 'Danny vs Kayser'),
  vs('vs-w16-m5', 'Crooke vs Frankie'),
  vs('vs-w16-m6', 'Narking vs Jamil'),
]

${w15Matchups}`
  src = src.replace(w15Matchups, insertMatchups)
}

const matchupsBlock = `    13: publish(WEEK_13_MATCHUPS),
    15: publish(WEEK_15_MATCHUPS),`
const newMatchups = `    13: publish(WEEK_13_MATCHUPS),
    14: publish(WEEK_14_MATCHUPS),
    15: publish(WEEK_15_MATCHUPS),
    16: publish(WEEK_16_MATCHUPS),`
src = src.replace(matchupsBlock, newMatchups)

writeFileSync(wgPath, src)
console.log('patched weekGraphics.ts')