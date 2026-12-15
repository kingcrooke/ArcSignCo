import { describe, expect, it } from 'vitest'
import { computeWaiverBoard, weekCloses } from './waiverWire'
import type { SleeperMatchup, SleeperRoster, SleeperTransaction } from './types'

function tx(
  leg: number,
  type: 'free_agent' | 'waiver',
  statusUpdated: number,
  adds: Record<string, number>,
): SleeperTransaction {
  return {
    status: 'complete',
    type,
    leg,
    status_updated: statusUpdated,
    adds,
    drops: {},
    roster_ids: [Object.values(adds)[0]],
    creator: 'u',
    created: statusUpdated,
    draft_picks: [],
    consenter_ids: [],
    settings: null,
  }
}

describe('weekCloses', () => {
  it('uses free_agent moves and carries the close forward when a leg has no transactions', () => {
    const transactions: SleeperTransaction[] = [
      tx(1, 'waiver', 1000, { p1: 1 }),
      tx(2, 'free_agent', 2000, { p2: 1 }),
      tx(4, 'free_agent', 4000, { p3: 2 }),
    ]
    const closes = weekCloses(transactions, 4)
    expect(closes.get(1)).toBe(1000)
    expect(closes.get(2)).toBe(2000)
    expect(closes.get(3)).toBe(2000)
    expect(closes.get(4)).toBe(4000)
  })

  it('scores the last week when it has only free_agent adds', () => {
    const transactions: SleeperTransaction[] = [
      tx(1, 'waiver', 100, { a: 10 }),
      tx(2, 'free_agent', 500, { sanders: 10 }),
    ]
    const matchupsByWeek = new Map<number, SleeperMatchup[]>([
      [
        2,
        [
          {
            roster_id: 10,
            matchup_id: 1,
            points: 18,
            starters: ['sanders'],
            starters_points: [18],
            players: ['sanders'],
            players_points: { sanders: 18 },
          },
          {
            roster_id: 99,
            matchup_id: 1,
            points: 0,
            starters: [],
            starters_points: [],
            players: [],
          },
        ],
      ],
    ])
    const rosters: SleeperRoster[] = [
      {
        roster_id: 10,
        owner_id: 'u',
        players: [],
        starters: [],
        settings: {},
      },
    ]
    const board = computeWaiverBoard({
      transactions,
      matchupsByWeek,
      teams: new Map(),
      rosters,
      scoringThrough: 2,
      selectedWeek: 2,
      selectedWeekComplete: true,
    })
    expect(weekCloses(transactions, 2).get(2)).toBe(500)
    const row = board.managers.find((m) => m.rosterId === 10)
    expect(row?.startedPoints).toBeCloseTo(18, 5)
    expect(row?.rosteredPickups).toBe(1)
    expect(board.pickupOfWeek).toMatchObject({
      week: 2,
      playerId: 'sanders',
      rosterId: 10,
      points: 18,
    })
  })
})