import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'
import { join } from 'node:path'

const OUT = '/opt/cursor/artifacts'
const BASE =
  process.env.PREVIEW_URL || 'http://127.0.0.1:4317/gwb-fe006a16/'

async function main() {
  await mkdir(OUT, { recursive: true })
  const browser = await chromium.launch()
  const page = await browser.newPage()
  await page.setViewportSize({ width: 1280, height: 900 })
  await page.goto(BASE, { waitUntil: 'networkidle', timeout: 120_000 })
  await page.getByRole('button', { name: 'Standings' }).click()
  await page.waitForSelector('#playoff-bracket-panel', { timeout: 120_000 })
  const panel = page.locator('#playoff-picture-panel')
  await panel.waitFor({ state: 'visible' })
  await panel.scrollIntoViewIfNeeded()
  await page.locator('#playoff-bracket-panel').waitFor({ state: 'visible' })

  const path = join(OUT, 'gwb-standings-playoff-sections.png')
  await panel.screenshot({ path })
  console.log('wrote', path)

  const text = await page.locator('section[data-workflow="standings"]').innerText()
  if (!text.includes('Playoff picture')) throw new Error('missing Playoff picture')
  if (!text.includes('Playoff bracket')) throw new Error('missing Playoff bracket')
  if (text.includes('Hadi')) throw new Error('Hadi visible in standings')

  await browser.close()
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})