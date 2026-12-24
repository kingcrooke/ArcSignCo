import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { chromium } from 'playwright'

const OUT = '/opt/cursor/artifacts/dynasty-fixes-review'
const BASE = process.env.DYNASTY_URL ?? 'http://127.0.0.1:4173/dynasty-1581d86a/'
const QUERY = 'season=2026&week=16&tab='

const checks = []

async function loadTab(page, tab, viewport) {
  await page.setViewportSize(viewport)
  const errors = []
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text())
  })
  await page.goto(`${BASE}?${QUERY}${tab}`, { waitUntil: 'domcontentloaded' })
  await page.waitForTimeout(14_000)
  return errors
}

async function main() {
  await mkdir(OUT, { recursive: true })
  const browser = await chromium.launch()
  const page = await browser.newPage()

  const desktop = { width: 1440, height: 900 }
  const mobile = { width: 390, height: 844 }

  const standingsText = async (viewport) => {
    await loadTab(page, 'standings', viewport)
    return (await page.locator('section').first().textContent()) ?? ''
  }

  const waiverText = async (viewport) => {
    await loadTab(page, 'waiver', viewport)
    return (await page.locator('section').first().textContent()) ?? ''
  }

  const standingsDesktop = await standingsText(desktop)
  checks.push({
    name: 'standings heading week 14 desktop',
    ok: /Standings\s+through Week 14/.test(standingsDesktop),
  })
  checks.push({
    name: 'standings deferral week 14 desktop',
    ok: /standings through Week 14/.test(standingsDesktop),
  })

  const waiverDesktop = await waiverText(desktop)
  checks.push({
    name: 'waiver heading week 15 desktop',
    ok: /Waiver Wire Champion\s+through Week 15/.test(waiverDesktop),
  })
  checks.push({
    name: 'waiver deferral week 15 desktop',
    ok: /waiver scores through Week 15/.test(waiverDesktop),
  })

  await loadTab(page, 'bestgames', desktop)
  const bestBody = (await page.locator('#best-games-panel').textContent()) ?? ''
  checks.push({
    name: 'no phantom week 15 chase vs lamb pairing',
    ok: !bestBody.includes("Chase'n Dubs") || !bestBody.match(/Week 15[\s\S]*A-Lamb-e/),
  })

  await loadTab(page, 'standings', desktop)
  const playoffPanel = (await page.locator('#playoff-picture-panel').textContent()) ?? ''
  checks.push({
    name: 'no duplicate ramonguaraguao parenthetical',
    ok: !/ramonguaraguao\s*\(ramonguaraguao\)/i.test(playoffPanel),
  })
  checks.push({
    name: 'consolation final not labeled championship',
    ok:
      playoffPanel.includes('Consolation final') ||
      !playoffPanel.match(/Consolation[\s\S]*CHAMPIONSHIP/i),
  })

  await page.screenshot({
    path: path.join(OUT, 'standings-desktop-1440.png'),
    fullPage: true,
  })
  await loadTab(page, 'standings', mobile)
  await page.screenshot({
    path: path.join(OUT, 'standings-mobile-390.png'),
    fullPage: true,
  })
  await loadTab(page, 'bestgames', desktop)
  await page.screenshot({
    path: path.join(OUT, 'bestgames-desktop-1440.png'),
    fullPage: true,
  })
  await loadTab(page, 'waiver', desktop)
  const waiverScroll =
    (await page
      .locator('#waiver-panel .overflow-x-auto')
      .count()
      .catch(() => 0)) === 0
  checks.push({ name: 'waiver season table no horizontal scroll wrapper', ok: waiverScroll })
  await page.screenshot({
    path: path.join(OUT, 'waiver-desktop-1440.png'),
    fullPage: true,
  })

  const tabs = ['standings', 'waiver', 'bestgames', 'awards', 'live', 'drafts']
  let consoleErrors = []
  for (const tab of tabs) {
    const errs = await loadTab(page, tab, desktop)
    consoleErrors = consoleErrors.concat(errs)
  }
  checks.push({
    name: 'no console errors across tabs',
    ok: consoleErrors.filter((e) => !e.includes('favicon')).length === 0,
    detail: consoleErrors.slice(0, 5).join(' | '),
  })

  await browser.close()

  const failed = checks.filter((c) => !c.ok)
  console.log(JSON.stringify({ checks, failed: failed.length }, null, 2))
  if (failed.length) process.exit(1)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})