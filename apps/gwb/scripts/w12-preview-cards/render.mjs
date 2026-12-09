import { chromium } from 'playwright'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { loadMatchups, previewHtml } from './template.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ASSETS = path.join(__dirname, 'assets')
const OUT = path.join(__dirname, 'output')
const SLIDE_SOURCES = path.join(__dirname, '../slide-sources')

async function renderOne(page, m) {
  const leftImg = path.join(ASSETS, m.left.panel)
  const rightImg = path.join(ASSETS, m.right.panel)
  const html = previewHtml(m, leftImg, rightImg)
  const id = `vs-w12-m${m.matchupNum}`
  const tmp = path.join(OUT, `.tmp-${id}.html`)
  await writeFile(tmp, html)
  await page.goto(`file://${tmp}`, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(400)
  const png = path.join(OUT, `${id}.png`)
  await page.locator('.slide').screenshot({ path: png, type: 'png', scale: 'css' })
  const dest = path.join(SLIDE_SOURCES, `${id}.png`)
  await sharp(png).resize(1000, 1400, { fit: 'fill' }).png().toFile(dest)
  console.log('rendered', dest)
}

async function main() {
  await mkdir(OUT, { recursive: true })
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
  const browser = await chromium.launch()
  const page = await browser.newPage({ viewport: { width: 1000, height: 1400 } })
  for (const m of loadMatchups()) {
    if (only && !only.has(m.matchupNum)) continue
    await renderOne(page, m)
  }
  await browser.close()
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})