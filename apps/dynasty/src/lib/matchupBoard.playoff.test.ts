import { describe, expect, it } from 'vitest'
import { buildPlayoffWeekBoard } from './matchupBoard'
import type { SleeperBracketMatch, SleeperMatchup } from './types'

/** Dynasty 2026 week 15 brackets (Sleeper league 1312077668782473216). */
const WINNERS_2026: SleeperBracketMatch[] = [
  { m: 1, r: 1, t1: 1, t2: 3 },
  { m: 2, r: 1, t1: 11, t2: 2 },
  { m: 3, r: 2, t1: 10, t2: null, t2_from: { w: 1 } },
  { m: 4, r: 2, t1: 5, t2: null, t2_from: { w: 2 } },
]

const LOSERS_2026: SleeperBracketMatch[] = [
  { m: 1, r: 1, t1: 12, t2: 9 },
  { m: 2, r: 1, t1: 4, t2: 7 },
  { m: 3, r: 2, t1: 6, t2: null, t2_from: { w: 1 } },
  { m: 4, r: 2, t1: 8, t2: null, t2_from: { w: 2 } },
]

function matchup(rosterId: number, points: number): SleeperMatchup {
  return {
    roster_id: rosterId,
    matchup_id: rosterId,
    points,
    starters: [],
    starters_points: [],
    players: [],
  }
}

describe('playoff live scoreboard', () => {
  it('builds winners and consolation pairings for playoff week 15 round 1', () => {
    const ids = [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12]
    const matchups = ids.map((id) => matchup(id, 100 + id))

    const board = buildPlayoffWeekBoard({
      week: 15,
      playoffWeekStart: 15,
      winnersBracket: WINNERS_2026,
      losersBracket: LOSERS_2026,
      matchups,
    })
    expect(board).not.toBeNull()
    const playoffs = board!.sections.find((s) => s.title === 'Playoffs')!
    const consolation = board!.sections.find((s) => s.title === 'Consolation')!

    const playoffPairs = playoffs.pairs.map((p) => [
      p.home.roster_id,
      p.away.roster_id,
    ])
    expect(playoffPairs).toContainEqual([1, 3])
    expect(playoffPairs).toContainEqual([2, 11])
    expect(playoffs.byes).toEqual([5, 10])

    const consolationPairs = consolation.pairs.map((p) => [
      p.home.roster_id,
      p.away.roster_id,
    ])
    expect(consolationPairs).toContainEqual([9, 12])
    expect(consolationPairs).toContainEqual([4, 7])
    expect(consolation.byes).toEqual([6, 8])
  })

  it('keeps regular-season grouping for week 14', () => {
    const board = buildPlayoffWeekBoard({
      week: 14,
      playoffWeekStart: 15,
      winnersBracket: WINNERS_2026,
      losersBracket: LOSERS_2026,
      matchups: [matchup(1, 10), matchup(2, 20)],
    })
    expect(board).toBeNull()
  })
})