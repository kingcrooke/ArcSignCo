import { describe, expect, it } from 'vitest'
import {
  computeAllPlayThroughWeek,
  formatAllPlayRecord,
  playoffSeedHint,
  playoffSeedLine,
} from './allPlay'
import type { SleeperMatchup } from './types'

describe('allPlay', () => {
  it('counts weekly all-play wins across the window', () => {
    const w1: SleeperMatchup[] = [
      { roster_id: 1, matchup_id: 1, points: 100, starters: [], starters_points: [] },
      { roster_id: 2, matchup_id: 1, points: 90, starters: [], starters_points: [] },
      { roster_id: 3, matchup_id: 2, points: 80, starters: [], starters_points: [] },
      { roster_id: 4, matchup_id: 2, points: 70, starters: [], starters_points: [] },
    ]
    const map = new Map([[1, w1]])
    const records = computeAllPlayThroughWeek(map, 1)
    expect(formatAllPlayRecord(records.get(1)!)).toBe('3-0')
    expect(formatAllPlayRecord(records.get(4)!)).toBe('0-3')
  })

  it('formats playoff seed hints', () => {
    expect(playoffSeedHint(3, 6)).toContain('3rd seed')
    expect(playoffSeedHint(8, 6)).toContain('outside')
  })

  it('locks seed lines once the regular season is complete', () => {
    expect(playoffSeedLine(1, 6, true)).toBe(
      'Locked in as the 1st seed. Top-2 seed: first-round bye.',
    )
    expect(playoffSeedLine(2, 6, true)).toContain('first-round bye')
    expect(playoffSeedLine(3, 6, true)).toBe('Locked in as the 3rd seed.')
    expect(playoffSeedLine(6, 6, true)).toBe('Locked in as the 6th seed.')
    expect(playoffSeedLine(7, 6, true)).toBe(
      'Missed the playoffs (7th overall).',
    )
    expect(playoffSeedLine(12, 6, true)).toBe(
      'Missed the playoffs (12th overall).',
    )
    expect(playoffSeedLine(3, 6, false)).toContain('if the season ended today')
    expect(playoffSeedLine(0, 6, true)).toBeNull()
  })
})
