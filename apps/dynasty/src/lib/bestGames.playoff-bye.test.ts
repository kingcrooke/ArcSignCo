import { describe, expect, it } from 'vitest'
import { groupMatchupPairs } from './matchupBoard'
import { rankBestGamesForWeek } from './bestGames'
import type { NflState, SleeperLeague, SleeperMatchup } from './types'

function row(
  rosterId: number,
  matchupId: number | null,
  points: number,
): SleeperMatchup {
  return {
    roster_id: rosterId,
    matchup_id: matchupId as number,
    points,
    starters: [],
    starters_points: [],
    players: [],
  }
}

/** Sleeper week 15 shape: four head-to-head games plus bye scores under null matchup_id. */
const WEEK_15_MATCHUPS: SleeperMatchup[] = [
  row(1, 1, 143.7),
  row(3, 1, 108.5),
  row(2, 2, 123.2),
  row(11, 2, 166.8),
  row(9, 4, 138.1),
  row(12, 4, 143.6),
  row(4, 5, 92.8),
  row(7, 5, 117.2),
  row(5, null, 124.6),
  row(6, null, 170.5),
  row(8, null, 95.4),
  row(10, null, 160.9),
]

const league = {
  league_id: '1',
  season: '2026',
  roster_positions: [],
  settings: { last_scored_leg: 15, leg: 15, playoff_week_start: 15 },
} as SleeperLeague

const nfl: NflState = {
  week: 16,
  display_week: 16,
  season: '2026',
  season_type: 'regular',
}

describe('best games playoff byes', () => {
  it('does not pair roster ids that share null matchup_id on a bye week', () => {
    const pairs = groupMatchupPairs(WEEK_15_MATCHUPS)
    const ids = pairs.flatMap((p) => [p.home.roster_id, p.away.roster_id])
    expect(ids).not.toContain(5)
    expect(ids).not.toContain(6)
    expect(pairs).toHaveLength(4)
  })

  it('excludes phantom bye pairings from ranked week 15 best games', () => {
    const map = new Map([[15, WEEK_15_MATCHUPS]])
    const games = rankBestGamesForWeek(15, map, league, nfl)
    for (const g of games) {
      const rosters = [g.home.roster_id, g.away.roster_id].sort((a, b) => a - b)
      expect(rosters).not.toEqual([5, 6])
    }
  })
})