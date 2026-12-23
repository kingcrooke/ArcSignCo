import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import {
  alignMatchupsToBracketPairs,
  bracketPairsForWeek,
  finalizedMatchupKeysForWeek,
  groupMatchupPairs,
  isMatchupPairFinal,
  isPairedMatchupId,
  nflTeamsWithOpenGames,
} from './matchupBoard'
import type {
  NflWeekGame,
  PlayersMap,
  SleeperBracketMatch,
  SleeperMatchup,
} from './types'

const fixtureDir = dirname(fileURLToPath(import.meta.url))

function loadBracket(name: string): SleeperBracketMatch[] {
  return JSON.parse(
    readFileSync(join(fixtureDir, '../test/fixtures', name), 'utf-8'),
  ) as SleeperBracketMatch[]
}

const players: PlayersMap = {
  '100': {
    first_name: 'A',
    last_name: 'One',
    full_name: 'A One',
    position: 'RB',
    team: 'BUF',
  },
  '200': {
    first_name: 'B',
    last_name: 'Two',
    full_name: 'B Two',
    position: 'WR',
    team: 'KC',
  },
  '201': {
    first_name: 'C',
    last_name: 'Three',
    full_name: 'C Three',
    position: 'WR',
    team: 'NO',
  },
}

const nflAllComplete: NflWeekGame[] = [
  {
    status: 'complete',
    week: 4,
    metadata: { home_team: 'BUF', away_team: 'KC' },
  },
]

const nflMnfOpen: NflWeekGame[] = [
  ...nflAllComplete,
  {
    status: 'pre_game',
    week: 4,
    metadata: { home_team: 'NO', away_team: 'ATL' },
  },
]

describe('matchup finalization', () => {
  it('flags open NFL teams from scoreboard', () => {
    expect(nflTeamsWithOpenGames(nflMnfOpen)).toEqual(new Set(['NO', 'ATL']))
    expect(nflTeamsWithOpenGames(nflAllComplete).size).toBe(0)
  })

  it('treats matchup as final when neither side has starters on open teams', () => {
    const home: SleeperMatchup = {
      roster_id: 1,
      matchup_id: 1,
      points: 163.91,
      starters: ['100'],
      starters_points: [20],
      players_points: { '100': 20 },
    }
    const away: SleeperMatchup = {
      roster_id: 8,
      matchup_id: 1,
      points: 121.27,
      starters: ['200'],
      starters_points: [10],
      players_points: { '200': 10 },
    }
    const awayMnf: SleeperMatchup = {
      ...away,
      starters: ['201'],
      players_points: { '201': 10 },
    }
    expect(isMatchupPairFinal(home, away, players, nflAllComplete)).toBe(true)
    expect(isMatchupPairFinal(home, awayMnf, players, nflMnfOpen)).toBe(false)
  })

  it('builds finalized keys for a week', () => {
    const matchups: SleeperMatchup[] = [
      {
        roster_id: 1,
        matchup_id: 1,
        points: 163.91,
        starters: ['100'],
        starters_points: [20],
        players_points: { '100': 20 },
      },
      {
        roster_id: 8,
        matchup_id: 1,
        points: 121.27,
        starters: ['200'],
        starters_points: [10],
        players_points: { '200': 10 },
      },
      {
        roster_id: 2,
        matchup_id: 2,
        points: 90,
        starters: ['201'],
        starters_points: [5],
        players_points: { '201': 5 },
      },
      {
        roster_id: 3,
        matchup_id: 2,
        points: 80,
        starters: ['100'],
        starters_points: [4],
        players_points: { '100': 4 },
      },
    ]
    const keys = finalizedMatchupKeysForWeek(4, matchups, players, nflMnfOpen)
    expect(keys).toEqual(new Set(['4-1']))
  })
})

describe('groupMatchupPairs bye rows', () => {
  const row = (
    roster_id: number,
    matchup_id: number | null,
    points: number,
  ): SleeperMatchup => ({
    roster_id,
    matchup_id,
    points,
    starters: [],
    starters_points: [],
    players_points: {},
  })

  it('never pairs Sleeper bye rows whose matchup_id is null', () => {
    expect(isPairedMatchupId(null)).toBe(false)
    expect(isPairedMatchupId(undefined)).toBe(false)
    const week15: SleeperMatchup[] = [
      row(9, 1, 153.9),
      row(2, 1, 153.38),
      row(12, 2, 199.33),
      row(5, 2, 126.51),
      row(4, null, 82.64),
      row(6, null, 161.81),
      row(7, null, 161.24),
      row(11, null, 138.12),
      row(3, 4, 126.71),
      row(1, 4, 112.59),
      row(10, 5, 157.71),
      row(8, 5, 119.85),
    ]
    const pairs = groupMatchupPairs(week15)
    expect(pairs.map((p) => p.matchupId)).toEqual([1, 2, 4, 5])
    expect(
      pairs.some((p) => p.home.roster_id === 4 || p.away?.roster_id === 6),
    ).toBe(false)
  })

  it('returns no pairs when every Week 16 row has a null matchup_id', () => {
    const week16 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((id) =>
      row(id, null, 0),
    )
    expect(groupMatchupPairs(week16)).toEqual([])
  })
})

function box(rosterId: number, matchupId: number, points = 10): SleeperMatchup {
  return {
    roster_id: rosterId,
    matchup_id: matchupId,
    points,
    starters: [],
    starters_points: [],
    players_points: {},
  }
}

function pairKeys(rows: ReturnType<typeof groupMatchupPairs>): string[] {
  return rows
    .filter((row) => row.away)
    .map((row) => {
      const a = row.home.roster_id
      const b = row.away!.roster_id
      return a < b ? `${a}-${b}` : `${b}-${a}`
    })
}

describe('playoff bracket pairing', () => {
  const winners = loadBracket('winners_bracket.json')
  const losers = loadBracket('losers_bracket.json')
  const pairs = bracketPairsForWeek(15, 15, winners, losers)

  const regularSeasonStyle: SleeperMatchup[] = [
    box(1, 1),
    box(8, 1),
    box(3, 2),
    box(7, 2),
    box(6, 3),
    box(9, 3),
    box(2, 4),
    box(5, 4),
    box(4, 5),
    box(11, 5),
    box(10, 6),
    box(12, 6),
  ]

  it('reads round 1 games and ignores unfilled later rounds', () => {
    expect(pairs).toEqual([
      { a: 9, b: 2, bracket: 'winners', match: 1 },
      { a: 5, b: 12, bracket: 'winners', match: 2 },
      { a: 1, b: 3, bracket: 'losers', match: 1 },
      { a: 8, b: 10, bracket: 'losers', match: 2 },
    ])
    expect(bracketPairsForWeek(16, 15, winners, losers)).toBeNull()
    expect(bracketPairsForWeek(14, 15, winners, losers)).toBeNull()
    expect(bracketPairsForWeek(15, 15, null, null)).toBeNull()
  })

  it('keeps Sleeper pairs when no bracket is passed', () => {
    const grouped = groupMatchupPairs(regularSeasonStyle)
    expect(pairKeys(grouped).sort()).toEqual([
      '1-8',
      '10-12',
      '2-5',
      '3-7',
      '4-11',
      '6-9',
    ])
    expect(grouped.some((row) => row.isBye)).toBe(false)
  })

  it('pairs week 15 by the bracket and lists byes when Sleeper still has regular-season pairs', () => {
    const grouped = groupMatchupPairs(regularSeasonStyle, pairs)
    expect(pairKeys(grouped).sort()).toEqual(['1-3', '2-9', '5-12', '8-10'])
    expect(
      grouped.filter((row) => row.isBye).map((row) => row.home.roster_id).sort((a, b) => a - b),
    ).toEqual([4, 6, 7, 11])
    const aligned = alignMatchupsToBracketPairs(regularSeasonStyle, pairs)
    const recapPairs = groupMatchupPairs(aligned)
    expect(pairKeys(recapPairs).sort()).toEqual(['1-3', '2-9', '5-12', '8-10'])
  })

  it('keeps a re-seeded Sleeper board and still shows bye cards', () => {
    const reseeded: SleeperMatchup[] = [
      box(9, 1, 20),
      box(2, 1, 18),
      box(5, 2, 11),
      box(12, 2, 14),
      box(1, 3, 9),
      box(3, 3, 12),
      box(8, 4, 15),
      box(10, 4, 8),
      box(6, 101, 0),
      box(7, 102, 0),
      box(4, 103, 0),
      box(11, 104, 0),
    ]
    const grouped = groupMatchupPairs(reseeded, pairs)
    expect(pairKeys(grouped).sort()).toEqual(['1-3', '2-9', '5-12', '8-10'])
    const manny = grouped.find(
      (row) =>
        row.home.roster_id === 9 || row.away?.roster_id === 9,
    )
    expect(manny?.matchupId).toBe(1)
    expect(manny?.isBye).toBeFalsy()
    expect(
      grouped.filter((row) => row.isBye).map((row) => row.home.roster_id).sort((a, b) => a - b),
    ).toEqual([4, 6, 7, 11])
  })

  it('keeps null matchup_id byes as Bye cards when the bracket is available', () => {
    const week15: SleeperMatchup[] = [
      box(9, 1, 153.9),
      box(2, 1, 153.38),
      box(12, 2, 199.33),
      box(5, 2, 126.51),
      { ...box(4, 0, 82.64), matchup_id: null },
      { ...box(6, 0, 161.81), matchup_id: null },
      { ...box(7, 0, 161.24), matchup_id: null },
      { ...box(11, 0, 138.12), matchup_id: null },
      box(3, 4, 126.71),
      box(1, 4, 112.59),
      box(10, 5, 157.71),
      box(8, 5, 119.85),
    ]
    const grouped = groupMatchupPairs(week15, pairs)
    expect(pairKeys(grouped).sort()).toEqual(['1-3', '2-9', '5-12', '8-10'])
    expect(
      grouped.filter((row) => row.isBye).map((row) => row.home.roster_id).sort((a, b) => a - b),
    ).toEqual([4, 6, 7, 11])
  })
})
