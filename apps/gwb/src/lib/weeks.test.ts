import { describe, expect, it } from 'vitest'
import {
  currentNflWeek,
  defaultBestGamesWeek,
  isWeekComplete,
  lastCompletedWeek,
  cumulativeDeferralNote,
  regularSeasonRecordThroughWeek,
  standingsDeferralNote,
} from './weeks'
import type { NflState, SleeperLeague } from './types'

function league(lastScored: number): SleeperLeague {
  return {
    league_id: '1',
    season: '2025',
    roster_positions: [],
    settings: { last_scored_leg: lastScored, leg: lastScored },
  } as SleeperLeague
}

function nfl(week: number): NflState {
  return { week, display_week: week, season: '2025', season_type: 'regular' }
}

describe('defaultBestGamesWeek', () => {
  it('uses current NFL week when that week is complete', () => {
    const lg = league(5)
    const state = nfl(5)
    expect(isWeekComplete(5, lg, state)).toBe(true)
    expect(defaultBestGamesWeek(lg, state)).toBe(5)
  })

  it('uses last completed week while current week is live', () => {
    const lg = league(4)
    const state = nfl(5)
    expect(currentNflWeek(state)).toBe(5)
    expect(lastCompletedWeek(lg, state)).toBe(4)
    expect(defaultBestGamesWeek(lg, state)).toBe(4)
  })
})

describe('regularSeasonRecordThroughWeek', () => {
  it('leaves Weeks 1-14 unchanged and caps playoff weeks at Week 14', () => {
    expect(regularSeasonRecordThroughWeek(10, 15)).toBe(10)
    expect(regularSeasonRecordThroughWeek(14, 15)).toBe(14)
    expect(regularSeasonRecordThroughWeek(15, 15)).toBe(14)
    expect(regularSeasonRecordThroughWeek(16, 15)).toBe(14)
  })
})

describe('standings deferral notes', () => {
  it('keeps Weeks 1-14 notes on the last completed week', () => {
    const lg = league(9)
    const state = nfl(10)
    expect(standingsDeferralNote(10, lg, state)).toBe(
      'Week 10 in progress, standings through Week 9.',
    )
  })

  it('caps playoff-week notes at the last regular-season week', () => {
    const lg = {
      ...league(15),
      settings: { last_scored_leg: 15, leg: 16, playoff_week_start: 15 },
    }
    const state = nfl(16)
    expect(standingsDeferralNote(16, lg, state)).toBe(
      'Week 16 in progress, standings through Week 14.',
    )
    expect(cumulativeDeferralNote(16, lg, state, 'standings')).toBe(
      'Week 16 in progress, standings through Week 14.',
    )
  })
})
