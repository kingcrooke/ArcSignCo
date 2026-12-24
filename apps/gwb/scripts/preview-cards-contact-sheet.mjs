import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const SLIDES = path.join(__dirname, '../public/slides')
const ARTIFACTS = '/opt/cursor/artifacts'

const weeks = process.argv.slice(2).map(Number).filter(Boolean)
if (!weeks.length) weeks.push(14, 16)

async function sheetForWeek(week) {
  const tiles = []
  for (let m = 1; m <= 6; m++) {
    const id = `vs-w${week}-m${m}`
    const img = path.join(SLIDES, `${id}.full.jpg`)
    const label = Buffer.from(
      `<svg width="320" height="40"><text x="160" y="28" font-family="sans-serif" font-size="18" fill="white" text-anchor="middle">${id}</text></svg>`,
    )
    const tile = await sharp(img)
      .resize(320, 448, { fit: 'cover' })
      .extend({ top: 0, bottom: 40, background: '#111' })
      .composite([{ input: label, top: 448, left: 0 }])
      .png()
      .toBuffer()
    tiles.push(tile)
  }
  const cols = 3
  const rows = []
  for (let r = 0; r < 2; r++) {
    rows.push(
      await sharp({
        create: { width: 960, height: 488, channels: 3, background: '#111' },
      })
        .composite(
          tiles.slice(r * cols, r * cols + cols).map((t, c) => ({
            input: t,
            left: c * 320,
            top: 0,
          })),
        )
        .png()
        .toBuffer(),
    )
  }
  const out = path.join(ARTIFACTS, `gwb-w${week}-preview-cards-contact-sheet.png`)
  await sharp({
    create: { width: 960, height: 976, channels: 3, background: '#111' },
  })
    .composite(rows.map((row, i) => ({ input: row, top: i * 488, left: 0 })))
    .png()
    .toFile(out)
  console.log('wrote', out)
}

await mkdir(ARTIFACTS, { recursive: true })
for (const w of weeks) await sheetForWeek(w)