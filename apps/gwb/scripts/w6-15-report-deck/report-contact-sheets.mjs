import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const SLIDES = path.join(__dirname, '../../public/slides')
const ARTIFACTS = '/opt/cursor/artifacts'

const weeks =
  process.argv
    .find((a) => a.startsWith('--weeks='))
    ?.slice('--weeks='.length)
    .split(',')
    .map((s) => Number(s.trim()))
    .filter((n) => n >= 6 && n <= 15) ?? [6, 7, 8, 9, 10, 11, 12, 13, 14, 15]

async function sheet(week) {
  const tiles = []
  for (let i = 1; i <= 16; i++) {
    const id = `w${week}-slide-${String(i).padStart(2, '0')}`
    const img = path.join(SLIDES, `${id}.full.jpg`)
    const label = Buffer.from(
      `<svg width="270" height="36"><text x="135" y="24" font-family="sans-serif" font-size="14" fill="white" text-anchor="middle">${id}</text></svg>`,
    )
    const tile = await sharp(img)
      .resize(270, 338, { fit: 'cover' })
      .extend({ top: 0, bottom: 36, background: '#111' })
      .composite([{ input: label, top: 338, left: 0 }])
      .png()
      .toBuffer()
    tiles.push(tile)
  }
  const cols = 4
  const rowH = 374
  const rows = []
  for (let r = 0; r < 4; r++) {
    rows.push(
      await sharp({
        create: { width: 1080, height: rowH, channels: 3, background: '#111' },
      })
        .composite(
          tiles.slice(r * cols, r * cols + cols).map((t, c) => ({
            input: t,
            left: c * 270,
            top: 0,
          })),
        )
        .png()
        .toBuffer(),
    )
  }
  const out = path.join(ARTIFACTS, `gwb-w${week}-report-contact-sheet.png`)
  await sharp({
    create: { width: 1080, height: rowH * 4, channels: 3, background: '#111' },
  })
    .composite(rows.map((row, i) => ({ input: row, top: i * rowH, left: 0 })))
    .png()
    .toFile(out)
  console.log('wrote', out)
}

await mkdir(ARTIFACTS, { recursive: true })
for (const w of weeks) await sheet(w)