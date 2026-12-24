/**
 * Build w6–w15 report-data.json files from sleeper-verified-data.json
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const SLEEPER = JSON.parse(
  readFileSync(path.join(__dirname, 'sleeper-verified-data.json'), 'utf8'),
)
const FACTS = SLEEPER.weeks_6_15_report_facts
const OUT_DIR = path.join(__dirname, 'report-data')
mkdirSync(OUT_DIR, { recursive: true })

const COVERS = {
  6: { title: 'NO MORE UNDEFEATEDS', gold: 'AFTER WEEK 6' },
  7: { title: 'STEVEN HITS 187', gold: 'WEEK 7 FINAL' },
  8: { title: 'FRANKIE EXPLODES', gold: '234.85 WEEK 8' },
  9: { title: 'CROOKE GOES OFF', gold: '212.03 WEEK 9' },
  10: { title: 'MATT DROPS 198', gold: 'WEEK 10 FINAL' },
  11: { title: 'ERIC WINS THE WEEK', gold: '170.68 FINAL' },
  12: { title: 'JAMIL RESURRECTED', gold: 'WEEK 12 FINAL' },
  13: { title: 'THE STREAK DIES', gold: 'AT ELEVEN WINS' },
  14: { title: 'REGULAR SEASON', gold: 'LOCKED' },
  15: { title: 'PLAYOFF ROUND 1', gold: '0.52 MARGIN' },
}

function fmt(n) {
  return Number(n).toFixed(2).replace(/\.?0+$/, (m) => (m === '.' ? '' : m))
}

function fmt2(n) {
  return Number(n).toFixed(2)
}

function playerLabel(p) {
  if (!p) return '—'
  const inj = p.injury_status ? ` (${p.injury_status})` : ''
  return `${p.name} #${p.jersey}${inj}`
}

function playerSub(p) {
  if (!p) return '—'
  return `${p.name} #${p.jersey} — ${fmt2(p.points)} (${p.manager})`
}

function buildWeek(week) {
  const w = String(week)
  const f = FACTS[w]
  if (!f) throw new Error(`No facts for week ${week}`)

  const games = [...f.games].sort((a, b) => a.sleeper_matchup_id - b.sleeper_matchup_id)
  const highGame = [...games].sort((a, b) => b.winner_points - a.winner_points)[0]
  const cover = COVERS[week]

  const slides = []
  const slide = (index, data) => ({ id: `w${week}-slide-${String(index).padStart(2, '0')}`, ...data })

  const coverBody = [
    `Week ${week} is OFFICIALLY over.`,
    'Sleeper scores reviewed. Monday night reviewed.',
    `${f.high_score.manager} posted ${fmt2(f.high_score.points)} — top score of the week.`,
    '',
    `${cover.title} ${cover.gold}`,
  ]

  slides.push(
    slide(1, {
      layout: 'cover',
      title: cover.title,
      titleGold: cover.gold,
      body: coverBody,
      hero: `results-w${week}-m${highGame.sleeper_matchup_id}`,
      heroManager: highGame.winner,
    }),
  )

  let slideIdx = 2
  const matchupSlides =
    week === 15
      ? games.sort((a, b) => a.sleeper_matchup_id - b.sleeper_matchup_id)
      : games

  for (const g of matchupSlides) {
    const m = g.sleeper_matchup_id
    const isHigh =
      g.winner_points === f.high_score.points && g.winner === f.high_score.manager
    const top = g.winner_top_starter
    slides.push(
      slide(slideIdx++, {
        layout: 'matchup',
        kicker: isHigh ? `WEEK ${week} HIGH SCORE` : `MATCHUP ${m}`,
        title: `${g.winner.toUpperCase()} ${fmt2(g.winner_points)}`,
        titleGold: `DEF. ${g.loser.toUpperCase()} ${fmt2(g.loser_points)}`,
        body: [
          `Margin: ${fmt2(g.margin)} points.`,
          top ? `${top.name} #${top.jersey} — ${fmt2(top.points)}.` : '',
          `${g.winner} over ${g.loser}.`,
        ].filter(Boolean),
        hero: `results-w${week}-m${m}`,
        heroManager: g.winner,
      }),
    )
  }

  if (week === 15 && f.bye_or_unpaired?.length) {
    const byes = [...f.bye_or_unpaired].sort((a, b) => b.points - a.points)
    slides.push(
      slide(slideIdx++, {
        layout: 'stat',
        kicker: 'FIRST-ROUND BYES',
        title: 'FOUR TEAMS',
        titleGold: 'NO MATCHUP',
        statBoxes: byes.slice(0, 2).map((b, i) => ({
          label: i === 0 ? 'BYE #1' : 'BYE #2',
          value: `${b.manager} ${fmt2(b.points)}`,
          sub: 'Sleeper points this week',
        })),
        body: byes.slice(2).map((b) => `${b.manager} — ${fmt2(b.points)}`),
        footnote: 'PLAYOFF ROUND 1 · SLEEPER VERIFIED',
      }),
    )
    while (slides.length < 7) {
      slides.push(
        slide(slideIdx++, {
          layout: 'stat',
          kicker: 'PLAYOFF NOTE',
          title: 'REGULAR SEASON',
          titleGold: 'RECORDS HELD',
          body: [
            'Standings unchanged from Week 14.',
            'Semifinals set for Week 16.',
          ],
          footnote: f.standings_note ?? '',
        }),
      )
    }
  }

  const bench = f.top_bench ?? []
  slides.push(
    slide(8, {
      layout: 'stat',
      kicker: 'BENCH WATCH',
      title: 'LEFT ON THE',
      titleGold: 'PINE',
      statBoxes: [
        {
          label: 'TOP BENCH',
          value: bench[0] ? `${bench[0].name} #${bench[0].jersey}` : '—',
          sub: bench[0] ? `${fmt2(bench[0].points)} (${bench[0].manager})` : '',
        },
        {
          label: 'RUNNER UP',
          value: bench[1] ? `${bench[1].name} #${bench[1].jersey}` : '—',
          sub: bench[1] ? `${fmt2(bench[1].points)} (${bench[1].manager})` : '',
        },
      ],
      body: bench[2] ? [`#3 ${playerSub(bench[2])}`] : [],
      footnote: `BENCH POINTS FROM SLEEPER WEEK ${week}`,
    }),
  )

  const frankie = f.scoring_table?.find((r) => r.manager === 'Frankie')
  const frankieLow =
    frankie && f.low_score.manager === 'Frankie'
  slides.push(
    slide(9, {
      layout: 'stat',
      kicker: 'FRANKIE ZONE',
      title: frankieLow ? 'NEW FLOOR' : 'STILL',
      titleGold: frankieLow ? 'ALERT' : 'OPEN',
      body: frankie
        ? [
            `Frankie scored ${fmt2(frankie.points)} this week.`,
            f.low_score.manager === 'Frankie'
              ? 'Lowest score of the week.'
              : 'The zone signage remains operational.',
          ]
        : ['Frankie Zone check-in.'],
      hero: frankie
        ? `results-w${week}-m${
            games.find((g) => g.winner === 'Frankie' || g.loser === 'Frankie')?.sleeper_matchup_id ?? 6
          }`
        : undefined,
      heroSide: frankieLow ? 'loser' : 'winner',
      heroManager: 'Frankie',
    }),
  )

  const starters = f.top_starters?.slice(0, 4) ?? []
  slides.push(
    slide(10, {
      layout: 'stat',
      kicker: 'TOP SCORERS',
      title: `WEEK ${week}`,
      titleGold: 'LEADERS',
      statBoxes: starters.slice(0, 2).map((p, i) => ({
        label: `#${i + 1}`,
        value: `${p.name} #${p.jersey}`,
        sub: `${fmt2(p.points)} (${p.manager})`,
      })),
      body: starters.slice(2).map((p, i) => `#${i + 3} ${playerSub(p)}`),
      footnote: `STARTERS ONLY · SLEEPER WEEK ${week}`,
    }),
  )

  slides.push(
    slide(11, {
      layout: 'table',
      title: `FINAL WEEK ${week}`,
      titleGold: 'SCORING',
      table: (f.scoring_table ?? []).map((r) => ({
        rank: r.rank,
        name: r.manager,
        pts: fmt2(r.points),
      })),
      footnote: `High: ${f.high_score.manager} ${fmt2(f.high_score.points)} · Low: ${f.low_score.manager} ${fmt2(f.low_score.points)}`,
    }),
  )

  slides.push(
    slide(12, {
      layout: 'stat',
      kicker: 'STAT OF THE WEEK',
      title: `CLOSEST: ${fmt2(f.closest_game.margin)}`,
      titleGold: `BLOWOUT: ${fmt2(f.biggest_blowout.margin)}`,
      body: [
        `${f.closest_game.winner} over ${f.closest_game.loser}`,
        `${f.biggest_blowout.winner} over ${f.biggest_blowout.loser}`,
        `Low score: ${f.low_score.manager} ${fmt2(f.low_score.points)}.`,
      ],
      footnote: 'ALL MARGINS FROM SLEEPER FINALS',
    }),
  )

  const standings = f.standings_after_week ?? []
  slides.push(
    slide(13, {
      layout: 'table',
      title: 'STANDINGS AFTER',
      titleGold: `WEEK ${week}`,
      table: standings.map((s) => ({
        rank: s.rank,
        name: s.manager,
        pf: `${s.record} · ${fmt2(s.pf)} PF`,
      })),
      footnote: f.standings_note ?? `Sorted wins, then points for · Week ${week}`,
    }),
  )

  const blow = f.biggest_blowout
  const blowGame = games.find((g) => g.sleeper_matchup_id === blow.sleeper_matchup_id)
  slides.push(
    slide(14, {
      layout: 'stat',
      kicker: 'BIGGEST BLOWOUT',
      title: `${blow.winner.toUpperCase()} ${fmt2(blow.winner_points)}`,
      titleGold: `${blow.loser.toUpperCase()} ${fmt2(blow.loser_points)}`,
      statBoxes: blowGame
        ? [
            {
              label: blowGame.winner_top_starter?.name?.split(' ').pop()?.toUpperCase() ?? 'WIN',
              value: fmt2(blowGame.winner_top_starter?.points ?? 0),
              sub: `${blow.winner} starter`,
            },
            {
              label: blowGame.loser_top_starter?.name?.split(' ').pop()?.toUpperCase() ?? 'LOSE',
              value: fmt2(blowGame.loser_top_starter?.points ?? 0),
              sub: `${blow.loser} starter`,
            },
          ]
        : [],
      body: [`Margin: ${fmt2(blow.margin)} points.`],
      footnote: `SLEEPER WEEK ${week} MATCHUP ${blow.sleeper_matchup_id}`,
    }),
  )

  slides.push(
    slide(15, {
      layout: 'stat',
      kicker: `WEEK ${week} AWARDS`,
      title: 'HIGH / LOW',
      titleGold: 'MARKS',
      statBoxes: [
        {
          label: 'HIGH',
          value: fmt2(f.high_score.points),
          sub: f.high_score.manager,
        },
        {
          label: 'LOW',
          value: fmt2(f.low_score.points),
          sub: f.low_score.manager,
        },
      ],
      body: [
        `Closest: ${f.closest_game.winner} by ${fmt2(f.closest_game.margin)}.`,
        `Runner-up score: ${f.runner_up_score.manager} ${fmt2(f.runner_up_score.points)}.`,
      ],
    }),
  )

  const next = f.next_week_matchups_with_entering_records ?? []
  const nextWeek = week + 1
  slides.push(
    slide(16, {
      layout: 'cover',
      title: `WEEK ${nextWeek}`,
      titleGold: week === 14 ? 'PLAYOFFS BEGIN' : 'WE RUN IT BACK',
      body: next.map((m) => m.teams.join(' vs ')),
      footnote: next[0]?.records_basis
        ? `ENTERING RECORDS · ${next[0].records_basis}`
        : 'ENTERING RECORDS FROM SLEEPER',
    }),
  )

  const ordered = slides.slice(0, 16)
  if (ordered.length !== 16) {
    throw new Error(`Week ${week}: expected 16 slides, got ${ordered.length}`)
  }

  return { week, ordered }
}

const weeksArg = process.argv.find((a) => a.startsWith('--week='))
const weeks = weeksArg
  ? weeksArg
      .slice('--week='.length)
      .split(',')
      .map((s) => Number(s.trim()))
  : [6, 7, 8, 9, 10, 11, 12, 13, 14, 15]

for (const week of weeks) {
  const data = buildWeek(week)
  const out = path.join(OUT_DIR, `w${week}.json`)
  writeFileSync(out, JSON.stringify(data, null, 2))
  console.log('wrote', out)
}