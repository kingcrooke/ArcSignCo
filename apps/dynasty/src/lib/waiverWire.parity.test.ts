import { execSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { describe, expect, it } from 'vitest'
import { buildTeamMap } from './teams'
import { LEAGUE_ID, SLEEPER_API } from './constants'
import { computeWaiverBoard } from './waiverWire'
import type { SleeperMatchup, SleeperRoster, SleeperTransaction, SleeperUser } from './types'
import type { WaiverBoard } from './waiverWire'

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), '../..')
const parityCache = join(dirname(fileURLToPath(import.meta.url)), '.parity-cache')

async function loadMainCompute(): Promise<
  typeof import('./waiverWire').computeWaiverBoard
> {
  mkdirSync(parityCache, { recursive: true })
  const mainPath = join(parityCache, 'waiverWire.main.ts')
  const src = execSync(
    'git show origin/main:apps/dynasty/src/lib/waiverWire.ts',
    { cwd: repoRoot, encoding: 'utf8' },
  )
  writeFileSync(mainPath, src)
  const mod = await import(pathToFileURL(mainPath).href)
  return mod.computeWaiverBoard as typeof computeWaiverBoard
}

async function fetchLiveBundle(through: number) {
  const getJson = async <T,>(path: string): Promise<T> => {
    const res = await fetch(`${SLEEPER_API}${path}`, { cache: 'no-store' })
    if (!res.ok) throw new Error(`${path} ${res.status}`)
    return res.json() as Promise<T>
  }
  const users = await getJson<SleeperUser[]>(`/league/${LEAGUE_ID}/users`)
  const rosters = await getJson<SleeperRoster[]>(`/league/${LEAGUE_ID}/rosters`)
  const teams = buildTeamMap(users, rosters)
  const transactions: SleeperTransaction[] = []
  const matchupsByWeek = new Map<number, SleeperMatchup[]>()
  for (let w = 1; w <= through; w++) {
    transactions.push(
      ...(await getJson<SleeperTransaction[]>(
        `/league/${LEAGUE_ID}/transactions/${w}`,
      )),
    )
    matchupsByWeek.set(
      w,
      await getJson<SleeperMatchup[]>(`/league/${LEAGUE_ID}/matchups/${w}`),
    )
  }
  return { transactions, matchupsByWeek, teams, rosters }
}

function serializeBoard(board: WaiverBoard) {
  const managers = [...board.managers]
    .sort((a, b) => a.rosterId - b.rosterId)
    .map((m) => ({
      rosterId: m.rosterId,
      displayName: m.displayName,
      teamName: m.teamName,
      faabBudget: m.faabBudget,
      faabSpent: m.faabSpent,
      faabRemaining: m.faabRemaining,
      waiverPriority: m.waiverPriority,
      pickupCount: m.pickupCount,
      rosteredPickups: m.rosteredPickups,
      pendingPickups: m.pendingPickups,
      startedPoints: m.startedPoints,
      benchPoints: m.benchPoints,
      pointsPerPickup: m.pointsPerPickup,
      hitHits: m.hitHits,
      hitWeeks: m.hitWeeks,
      hitRate: m.hitRate,
      netWaiverPoints: m.netWaiverPoints,
      dropRegret: m.dropRegret,
      failedClaims: m.failedClaims,
      wes: m.wes,
      eligible: m.eligible,
      poolRank: m.poolRank,
      bestPickup: m.bestPickup,
      weeklyStarted: m.weeklyStarted,
      weeklyRegret: m.weeklyRegret,
      weeklyNet: m.weeklyNet,
      cumulativeStarted: m.cumulativeStarted,
    }))
  const moves = [...board.moves]
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((m) => ({
      id: m.id,
      leg: m.leg,
      rosterId: m.rosterId,
      type: m.type,
      status: m.status,
      statusUpdated: m.statusUpdated,
      adds: m.adds,
      drops: m.drops,
      notes: m.notes,
      startedPoints: m.startedPoints,
      pending: m.pending,
    }))
  return {
    scoringThrough: board.scoringThrough,
    selectedWeek: board.selectedWeek,
    selectedWeekComplete: board.selectedWeekComplete,
    managers,
    champion: board.champion?.rosterId ?? null,
    cellar: board.cellar?.rosterId ?? null,
    pickupOfWeek: board.pickupOfWeek,
    worstDropOfWeek: board.worstDropOfWeek,
    moves,
    weeklyRanking: board.weeklyRanking.map((r) => r.rosterId),
  }
}

describe('waiverWire parity vs main (live Sleeper)', () => {
  it('matches main computeWaiverBoard output for horizons 1–13', async () => {
    const computeMain = await loadMainCompute()
    const { transactions, matchupsByWeek, teams, rosters } =
      await fetchLiveBundle(14)

    for (let through = 1; through <= 13; through++) {
      const input = {
        transactions,
        matchupsByWeek,
        teams,
        rosters,
        scoringThrough: through,
        selectedWeek: through,
        selectedWeekComplete: true,
      }
      const mainBoard = serializeBoard(computeMain(input))
      const nextBoard = serializeBoard(computeWaiverBoard(input))
      expect(nextBoard, `horizon week ${through}`).toEqual(mainBoard)
    }
  }, 120_000)
})