import { spawn } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const renderOne = path.join(__dirname, 'render.mjs')

const weeks =
  process.argv
    .find((a) => a.startsWith('--weeks='))
    ?.slice('--weeks='.length)
    .split(',')
    .map((s) => Number(s.trim()))
    .filter((n) => n >= 6 && n <= 16) ?? [6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]

function runWeek(week) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [renderOne, `--week=${week}`], {
      stdio: 'inherit',
    })
    child.on('exit', (code) => (code ? reject(new Error(`week ${week} exit ${code}`)) : resolve()))
  })
}

for (const week of weeks) {
  await runWeek(week)
  console.log('done week', week)
}