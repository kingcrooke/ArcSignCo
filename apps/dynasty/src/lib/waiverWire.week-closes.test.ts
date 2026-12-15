import { describe, expect, it } from 'vitest'
import { computeWaiverBoard, weekCloses } from './waiverWire'
import type { SleeperMatchup, SleeperRoster, SleeperTransaction } from './types'

function weekClosesMain(
  transactions: SleeperTransaction[],
  scoringThrough: number,
): Map<number, number> {
  const closes = new Map<number, number>()
  for (let leg = 1; leg <= scoringThrough; leg++) {
    let max = -1
    for (const t of transactions) {
      if (t.type !== 'waiver' || t.leg !== leg) continue
      if (typeof t.status_updated === 'number' && t.status_updated > max) {
        max = t.status_updated
      }
    }
    if (max >= 0) closes.set(leg, max)
  }
  return closes
}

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
  it('matches main for legs that have a waiver close', () => {
    const transactions: SleeperTransaction[] = [
      tx(1, 'waiver', 1000, { p1: 1 }),
      tx(2, 'free_agent', 2000, { p2: 1 }),
      tx(2, 'waiver', 1500, { p3: 2 }),
    ]
    const main = weekClosesMain(transactions, 2)
    const next = weekCloses(transactions, 2)
    expect(next.get(1)).toBe(main.get(1))
    expect(next.get(2)).toBe(main.get(2))
  })

  it('fills FA-only legs and carries the prior close forward', () => {
    const transactions: SleeperTransaction[] = [
      tx(1, 'waiver', 1000, { p1: 1 }),
      tx(2, 'free_agent', 2000, { p2: 1 }),
      tx(4, 'free_agent', 4000, { p3: 2 }),
    ]
    const closes = weekCloses(transactions, 4)
    expect(closes.get(1)).toBe(1000)
    expect(closes.get(2)).toBe(2001)
    expect(closes.get(3)).toBe(2001)
    expect(closes.get(4)).toBe(4001)
  })

  it('scores a last week that has only free_agent moves', () => {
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
    expect(weekCloses(transactions, 2).get(2)).toBe(501)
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