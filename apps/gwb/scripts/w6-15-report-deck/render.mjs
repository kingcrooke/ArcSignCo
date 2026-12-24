import { chromium } from 'playwright'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { loadReport, slideHtml } from './templates.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const OUT = path.join(__dirname, 'output')
const SLIDE_SOURCES = path.join(__dirname, '../slide-sources')

async function main() {
  const weekArg = process.argv.find((a) => a.startsWith('--week='))
  const week = weekArg ? Number(weekArg.slice('--week='.length)) : 6
  if (!weekArg || Number.isNaN(week)) {
    console.error('Pass --week=6..15')
    process.exit(1)
  }
  const { ordered } = loadReport(week)
  const onlyArg = process.argv.find((a) => a.startsWith('--only='))
  const only = onlyArg
    ? new Set(onlyArg.slice('--only='.length).split(',').map((s) => s.trim()).filter(Boolean))
    : null
  const slides = only ? ordered.filter((s) => only.has(s.id)) : ordered
  if (!slides.length) {
    console.error('No slides matched', only ? [...only] : 'all')
    process.exit(1)
  }
  await mkdir(OUT, { recursive: true })
  const browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 } })
  for (let i = 0; i < ordered.length; i++) {
    const slide = ordered[i]
    if (only && !only.has(slide.id)) continue
    const html = slideHtml(slide, i + 1)
    const tmp = path.join(OUT, `.tmp-${slide.id}.html`)
    await writeFile(tmp, html)
    await page.goto(`file://${tmp}`, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(200)
    const png = path.join(OUT, `${slide.id}.png`)
    await page.locator('.slide').screenshot({ path: png, type: 'png', scale: 'css' })
    const dest = path.join(SLIDE_SOURCES, `${slide.id}.png`)
    await sharp(png).resize(1080, 1350, { fit: 'fill' }).png().toFile(dest)
    console.log('rendered', dest)
  }
  await browser.close()
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
