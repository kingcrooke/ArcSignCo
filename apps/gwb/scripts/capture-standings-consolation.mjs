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
  const section = page.locator('[data-bracket="consolation-bracket"]')
  await section.waitFor({ state: 'visible', timeout: 120_000 })
  await section.scrollIntoViewIfNeeded()

  const path = join(OUT, 'gwb-standings-consolation-fix.png')
  await section.screenshot({ path })
  console.log('wrote', path)

  const text = await section.innerText()
  if (text.includes('Winner: Danny') || text.includes('Winner: Crooke')) {
    throw new Error('Still showing Winner label for Sacko advancers')
  }
  if (!text.includes('Advances in Sacko bracket')) {
    throw new Error('Missing Advances in Sacko bracket label')
  }

  await browser.close()
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})