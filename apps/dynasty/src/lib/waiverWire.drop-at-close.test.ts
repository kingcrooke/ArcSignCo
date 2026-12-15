import { describe, expect, it } from 'vitest'
import { buildTeamMap } from './teams'
import {
  buildRosterPlayerAcquisitionTimeline,
  computeWaiverBoard,
  latestWaiverPickupForWeekScoring,
} from './waiverWire'
import type { SleeperMatchup, SleeperRoster, SleeperTransaction, SleeperUser } from './types'

describe('waiver drop at week close', () => {
  it('keeps started credit when dropped in the waiver run at close instant', () => {
    const closeInstant = 1_000
    const timeline = buildRosterPlayerAcquisitionTimeline([
      {
        status: 'complete',
        type: 'waiver',
        leg: 13,
        status_updated: 500,
        adds: { perine: 12 },
        drops: null,
        roster_ids: [12],
        creator: 'u',
        created: 500,
        draft_picks: [],
        consenter_ids: [],
        settings: null,
        transaction_id: 'add-perine',
      },
      {
        status: 'complete',
        type: 'waiver',
        leg: 13,
        status_updated: closeInstant,
        adds: null,
        drops: { perine: 12 },
        roster_ids: [12],
        creator: 'u',
        created: closeInstant,
        draft_picks: [],
        consenter_ids: [],
        settings: null,
        transaction_id: 'drop-perine',
      },
    ])
    const events = timeline.get('12:perine') ?? []
    expect(latestWaiverPickupForWeekScoring(events, closeInstant)?.transactionId).toBe(
      'add-perine',
    )

    const users: SleeperUser[] = [
      { user_id: 'u12', display_name: 'NutCrusher', metadata: { team_name: 'Rubuilding' } },
    ]
    const rosters: SleeperRoster[] = [
      {
        roster_id: 12,
        owner_id: 'u12',
        players: ['perine'],
        starters: ['perine'],
        settings: {},
      },
    ]
    const teams = buildTeamMap(users, rosters)
    const matchupsByWeek = new Map<number, SleeperMatchup[]>([
      [
        13,
        [
          {
            roster_id: 12,
            matchup_id: 1,
            points: 4.7,
            starters: ['perine'],
            starters_points: [4.7],
            players: ['perine'],
            players_points: { perine: 4.7 },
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
    const transactions: SleeperTransaction[] = [
      {
        status: 'complete',
        type: 'waiver',
        leg: 13,
        status_updated: 500,
        adds: { perine: 12 },
        drops: null,
        roster_ids: [12],
        creator: 'u',
        created: 500,
        draft_picks: [],
        consenter_ids: [],
        settings: null,
        transaction_id: 'add-perine',
      },
      {
        status: 'complete',
        type: 'waiver',
        leg: 13,
        status_updated: closeInstant,
        adds: null,
        drops: { perine: 12 },
        roster_ids: [12],
        creator: 'u',
        created: closeInstant,
        draft_picks: [],
        consenter_ids: [],
        settings: null,
        transaction_id: 'drop-perine',
      },
    ]
    const board = computeWaiverBoard({
      transactions,
      matchupsByWeek,
      teams,
      rosters,
      scoringThrough: 13,
      selectedWeek: 13,
      selectedWeekComplete: true,
    })
    const row = board.managers.find((m) => m.rosterId === 12)
    expect(row?.startedPoints).toBeCloseTo(4.7, 5)
    expect(row?.rosteredPickups).toBe(1)
  })
})