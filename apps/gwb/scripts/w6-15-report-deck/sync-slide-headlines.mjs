import { readFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const headlinesPath = path.join(__dirname, '../../src/content/slide-headlines.json')
const headlines = JSON.parse(readFileSync(headlinesPath, 'utf8'))

for (let week = 6; week <= 15; week++) {
  const data = JSON.parse(
    readFileSync(path.join(__dirname, 'report-data', `w${week}.json`), 'utf8'),
  )
  for (const slide of data.ordered) {
    const title =
      slide.titleGold && slide.layout !== 'table'
        ? `${slide.title} ${slide.titleGold}`.replace(/\s+/g, ' ').trim()
        : slide.title
    headlines[slide.id] = title.slice(0, 80)
  }
}

writeFileSync(headlinesPath, `${JSON.stringify(headlines, null, 2)}\n`)
console.log('updated slide-headlines.json')