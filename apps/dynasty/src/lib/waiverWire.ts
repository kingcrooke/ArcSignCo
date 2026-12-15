import type {
  SleeperMatchup,
  SleeperRoster,
  SleeperTransaction,
  TeamInfo,
} from './types'

/** Championship pool: fewer rostered pickups stays on the board without the badge. */
export const MIN_ROSTERED_PICKUPS = 3
/** A started player-week at or above this line counts as a hit. */
export const HIT_LINE = 10

const COUNTED_TYPES = new Set(['waiver', 'free_agent'])
const EXCLUDED_ACQUISITION_TYPES = new Set(['trade', 'commissioner'])

/** Sleeper moves that belong on the waiver wire tab (not trades / commish). */
export function isWaiverWireTransaction(t: SleeperTransaction): boolean {
  if (EXCLUDED_ACQUISITION_TYPES.has(t.type)) return false
  if (!COUNTED_TYPES.has(t.type)) return false
  return t.status === 'complete' || t.status === 'failed'
}

/** Completed FAAB / free-agent adds only — used for scoring pickups. */
export function isCountableWaiverAcquisition(t: SleeperTransaction): boolean {
  if (!COUNTED_TYPES.has(t.type)) return false
  if (EXCLUDED_ACQUISITION_TYPES.has(t.type)) return false
  return t.status === 'complete'
}

type AcquisitionSource = 'waiver' | 'free_agent' | 'trade' | 'commissioner' | 'drop'

interface AcquisitionEvent {
  time: number
  source: AcquisitionSource
  transactionId: string
  leg: number
}

function rosterPlayerKey(rosterId: number, playerId: string): string {
  return `${rosterId}:${playerId}`
}

function pushAcquisitionEvent(
  map: Map<string, AcquisitionEvent[]>,
  rosterId: number,
  playerId: string,
  event: AcquisitionEvent,
): void {
  const key = rosterPlayerKey(rosterId, playerId)
  const list = map.get(key)
  if (list) list.push(event)
  else map.set(key, [event])
}

/** Chronological join/leave events for every roster–player pair (all complete txs). */
export function buildRosterPlayerAcquisitionTimeline(
  transactions: SleeperTransaction[],
): Map<string, AcquisitionEvent[]> {
  const map = new Map<string, AcquisitionEvent[]>()

  transactions.forEach((t, index) => {
    if (t.status !== 'complete') return
    const id = t.transaction_id ?? `${t.leg}-${t.status_updated}-${index}`
    const time = t.status_updated
    const leg = t.leg
    const rosterId = txRosterId(t)

    const recordDrop = (playerId: string, dropRosterId: number | null) => {
      if (dropRosterId == null) return
      pushAcquisitionEvent(map, dropRosterId, playerId, {
        time,
        source: 'drop',
        transactionId: id,
        leg,
      })
    }

    const recordAdd = (playerId: string, source: AcquisitionSource, addRosterId: number | null) => {
      if (addRosterId == null) return
      pushAcquisitionEvent(map, addRosterId, playerId, {
        time,
        source,
        transactionId: id,
        leg,
      })
    }

    if (EXCLUDED_ACQUISITION_TYPES.has(t.type)) {
      for (const playerId of Object.keys(t.adds ?? {})) {
        recordAdd(
          playerId,
          t.type as 'trade' | 'commissioner',
          rosterIdFromPlayerMap(t.adds, playerId, rosterId),
        )
      }
      for (const playerId of Object.keys(t.drops ?? {})) {
        recordDrop(playerId, rosterIdFromPlayerMap(t.drops, playerId, rosterId))
      }
      return
    }

    if (!isCountableWaiverAcquisition(t)) return
    for (const playerId of Object.keys(t.adds ?? {})) {
      recordAdd(
        playerId,
        t.type === 'free_agent' ? 'free_agent' : 'waiver',
        rosterIdFromPlayerMap(t.adds, playerId, rosterId),
      )
    }
    for (const playerId of Object.keys(t.drops ?? {})) {
      recordDrop(playerId, rosterIdFromPlayerMap(t.drops, playerId, rosterId))
    }
  })

  for (const list of map.values()) {
    list.sort((a, b) => a.time - b.time || a.leg - b.leg || a.transactionId.localeCompare(b.transactionId))
  }
  return map
}

export function latestAcquisitionBefore(
  events: AcquisitionEvent[],
  before: number,
): AcquisitionEvent | null {
  let last: AcquisitionEvent | null = null
  for (const e of events) {
    if (e.time >= before) break
    last = e
  }
  return last
}

/**
 * Waiver pickup status for scoring a fantasy week whose waiver run ends at
 * `closeInstant`. Drops in that run (at `closeInstant`) do not erase starts
 * already credited for the week.
 */
export function latestWaiverPickupForWeekScoring(
  events: AcquisitionEvent[],
  closeInstant: number,
): AcquisitionEvent | null {
  let last: AcquisitionEvent | null = null
  for (const e of events) {
    if (e.time > closeInstant) break
    if (e.source === 'drop') {
      if (e.time < closeInstant) last = null
      continue
    }
    if (e.source === 'waiver' || e.source === 'free_agent') {
      last = e
    }
  }
  return last
}

function legMaxStatusUpdated(
  transactions: SleeperTransaction[],
  leg: number,
  mode: 'movement' | 'waiver',
): number {
  let max = -1
  for (const t of transactions) {
    if (t.leg !== leg || t.status !== 'complete') continue
    if (mode === 'waiver') {
      if (t.type !== 'waiver') continue
    } else if (!isLegCloseTransaction(t, leg)) {
      continue
    }
    if (typeof t.status_updated === 'number' && t.status_updated > max) {
      max = t.status_updated
    }
  }
  return max
}

/** Exclusive upper bound: pickups with time < this count as before the leg closed. */
function toExclusiveClose(instant: number): number {
  return instant < 0 ? instant : instant + 1
}

function instantFromExclusiveClose(exclusive: number): number {
  return exclusive > 0 ? exclusive - 1 : exclusive
}

function effectiveCloseExclusiveForWeekScoring(
  week: number,
  movementCloses: Map<number, number>,
  waiverCloses: Map<number, number>,
): number | undefined {
  const movement = movementCloses.get(week)
  if (movement == null) return undefined
  const waiver = waiverCloses.get(week)
  if (waiver == null) return movement
  return Math.min(movement, waiver)
}

export function isWaiverPickupAcquisition(
  event: AcquisitionEvent | null,
): boolean {
  return event != null && (event.source === 'waiver' || event.source === 'free_agent')
}

function rosterIdFromPlayerMap(
  map: Record<string, number> | null | undefined,
  playerId: string,
  fallback: number | null,
): number | null {
  const mapped = map?.[playerId]
  if (typeof mapped === 'number') return mapped
  return fallback
}

export interface WaiverAddResult {
  playerId: string
  rosterId: number
  time: number
  leg: number
  type: string
  transactionId: string
  started: number
  bench: number
  startWeeks: number
  hit10: number
  weeks: number[]
}

export interface WaiverMove {
  id: string
  leg: number
  rosterId: number
  type: string
  status: 'complete' | 'failed'
  statusUpdated: number
  adds: string[]
  drops: string[]
  notes: string | null
  /** Started points credited to the add through the scoring window. Null when the move did not add anyone, or the claim failed. */
  startedPoints: number | null
  pending: boolean
}

export interface WeekCallout {
  week: number
  playerId: string
  points: number
  rosterId: number
  /** Set on a worst-drop callout: the roster that started the player. */
  startedByRosterId?: number
}

export interface ManagerWaiverRow {
  rosterId: number
  displayName: string
  teamName: string
  faabBudget: number
  faabSpent: number
  faabRemaining: number
  waiverPriority: number | null
  pickupCount: number
  rosteredPickups: number
  pendingPickups: number
  startedPoints: number
  benchPoints: number
  pointsPerPickup: number | null
  hitHits: number
  hitWeeks: number
  hitRate: number | null
  netWaiverPoints: number
  dropRegret: number
  failedClaims: number
  wes: number | null
  eligible: boolean
  poolRank: number | null
  bestPickup: { playerId: string; points: number } | null
  /** Started pickup points in the selected week. Null when that week is not final. */
  weeklyStarted: number | null
  weeklyRegret: number | null
  weeklyNet: number | null
  cumulativeStarted: number[]
}

export interface WaiverBoard {
  scoringThrough: number
  selectedWeek: number
  selectedWeekComplete: boolean
  managers: ManagerWaiverRow[]
  champion: ManagerWaiverRow | null
  cellar: ManagerWaiverRow | null
  pickupOfWeek: WeekCallout | null
  worstDropOfWeek: WeekCallout | null
  moves: WaiverMove[]
  /** Weekly net ranking for a completed selected week. Empty when the week is live. */
  weeklyRanking: ManagerWaiverRow[]
}

interface AddAcc extends WaiverAddResult {
  weeklyStarted: Map<number, number>
  weeklyBench: Map<number, number>
}

interface DropAcc {
  playerId: string
  rosterId: number
  time: number
  leg: number
  transactionId: string
  regretByWeek: Map<number, number>
}

function pointsOf(m: SleeperMatchup, playerId: string): number {
  const raw = m.players_points?.[playerId]
  return typeof raw === 'number' && Number.isFinite(raw) ? raw : 0
}

function rostered(m: SleeperMatchup | undefined, playerId: string): boolean {
  return !!m?.players?.includes(playerId)
}

function started(m: SleeperMatchup, playerId: string): boolean {
  return playerId !== '0' && (m.starters ?? []).includes(playerId)
}

function txRosterId(t: SleeperTransaction): number | null {
  const id = t.roster_ids?.[0]
  return typeof id === 'number' ? id : null
}

/** Latest waiver-batch timestamp for each completed leg. In-progress legs are omitted. */
export function waiverSeasonStory(row: ManagerWaiverRow): string {
  const net = row.netWaiverPoints
  const sign = net >= 0 ? '+' : '−'
  return `${row.rosteredPickups} rostered pickups · net ${sign}${Math.abs(net).toFixed(2)} points`
}

export function pickupChampionStory(row: ManagerWaiverRow): string {
  return `${row.pickupCount} pickups · $${row.faabRemaining} FAAB left · $${row.faabSpent} spent`
}

function isLegCloseTransaction(t: SleeperTransaction, leg: number): boolean {
  if (t.leg !== leg || t.status !== 'complete') return false
  return t.type === 'waiver' || t.type === 'free_agent'
}

/** Earliest scheduled kickoff for an NFL scoreboard week (ms since epoch). */
export function firstKickoffMsForNflWeek(
  games: { metadata?: { date_time?: string } }[] | null | undefined,
): number | null {
  if (!games?.length) return null
  let min: number | null = null
  for (const g of games) {
    const raw = g.metadata?.date_time
    if (!raw) continue
    const ms = Date.parse(raw)
    if (Number.isNaN(ms)) continue
    if (min == null || ms < min) min = ms
  }
  return min
}

/**
 * Latest completed waiver or free-agent move time per fantasy leg.
 * Legs with no moves inherit the previous leg's close, then optional NFL kickoff.
 */
export function weekCloses(
  transactions: SleeperTransaction[],
  scoringThrough: number,
  weekFirstGameMs?: Map<number, number>,
): Map<number, number> {
  const closes = new Map<number, number>()
  let lastClose: number | undefined
  for (let leg = 1; leg <= scoringThrough; leg++) {
    const max = legMaxStatusUpdated(transactions, leg, 'movement')
    if (max >= 0) {
      lastClose = toExclusiveClose(max)
      closes.set(leg, lastClose)
      continue
    }
    if (lastClose != null) {
      closes.set(leg, lastClose)
      continue
    }
    const kick = weekFirstGameMs?.get(leg)
    if (kick != null) {
      lastClose = toExclusiveClose(kick)
      closes.set(leg, lastClose)
    }
  }
  if (scoringThrough >= 1 && !closes.has(scoringThrough)) {
    if (lastClose != null) closes.set(scoringThrough, lastClose)
    else {
      const kick = weekFirstGameMs?.get(scoringThrough)
      if (kick != null) closes.set(scoringThrough, toExclusiveClose(kick))
    }
  }
  return closes
}

/** Waiver-batch close per leg (exclusive bound). Used for pending moves after the run. */
export function waiverWeekCloses(
  transactions: SleeperTransaction[],
  scoringThrough: number,
): Map<number, number> {
  const closes = new Map<number, number>()
  for (let leg = 1; leg <= scoringThrough; leg++) {
    const max = legMaxStatusUpdated(transactions, leg, 'waiver')
    if (max >= 0) closes.set(leg, toExclusiveClose(max))
  }
  return closes
}

/** Completed waiver + free-agent adds per roster through `scoringThrough` (each add counts). */
export function countCompletedPickupsByRoster(
  transactions: SleeperTransaction[],
  scoringThrough: number,
): Map<number, number> {
  const totals = new Map<number, number>()
  for (const t of transactions) {
    if (t.leg > scoringThrough) continue
    if (!isCountableWaiverAcquisition(t)) continue
    const fallback = txRosterId(t)
    for (const playerId of Object.keys(t.adds ?? {})) {
      const rosterId = rosterIdFromPlayerMap(t.adds, playerId, fallback)
      if (rosterId == null) continue
      totals.set(rosterId, (totals.get(rosterId) ?? 0) + 1)
    }
  }
  return totals
}

/** Waiver Wire Champion: most pickups, then FAAB spent, then display name. */
export function comparePickupChampionRank(
  a: ManagerWaiverRow,
  b: ManagerWaiverRow,
): number {
  if (b.pickupCount !== a.pickupCount) return b.pickupCount - a.pickupCount
  if (b.faabSpent !== a.faabSpent) return b.faabSpent - a.faabSpent
  const an = (a.teamName || a.displayName).toLowerCase()
  const bn = (b.teamName || b.displayName).toLowerCase()
  return an.localeCompare(bn)
}

export function computeWaiverBoard(input: {
  transactions: SleeperTransaction[]
  matchupsByWeek: Map<number, SleeperMatchup[]>
  teams: Map<number, TeamInfo>
  rosters: SleeperRoster[]
  scoringThrough: number
  selectedWeek: number
  selectedWeekComplete: boolean
  faabBudget?: number
}): WaiverBoard {
  const {
    transactions,
    matchupsByWeek,
    teams,
    rosters,
    scoringThrough,
    selectedWeek,
    selectedWeekComplete,
    faabBudget = 100,
  } = input

  const acquisitionTimeline = buildRosterPlayerAcquisitionTimeline(transactions)
  const closes = weekCloses(transactions, scoringThrough)
  const waiverCloses = waiverWeekCloses(transactions, scoringThrough)
  const horizonClose = closes.get(scoringThrough)
  const waiverHorizonClose =
    waiverCloses.get(scoringThrough) ?? horizonClose
  const completedPickupTotals = countCompletedPickupsByRoster(
    transactions,
    scoringThrough,
  )

  const matchups = new Map<number, Map<number, SleeperMatchup>>()
  for (let w = 1; w <= scoringThrough; w++) {
    const rows = matchupsByWeek.get(w)
    if (!rows?.length) continue
    matchups.set(w, new Map(rows.map((m) => [m.roster_id, m])))
  }

  const adds: AddAcc[] = []
  const drops: DropAcc[] = []
  const failedByRoster = new Map<number, number>()
  const moves: WaiverMove[] = []

  transactions.forEach((t, index) => {
    if (!isWaiverWireTransaction(t)) return
    const rosterId = txRosterId(t)
    if (rosterId == null) return
    const status = t.status === 'failed' ? 'failed' : 'complete'
    const addIds = Object.keys(t.adds ?? {})
    const dropIds = Object.keys(t.drops ?? {})
    const id = t.transaction_id ?? `${t.leg}-${t.status_updated}-${index}`
    const pending =
      status === 'complete' &&
      addIds.length > 0 &&
      waiverHorizonClose != null &&
      t.status_updated >= waiverHorizonClose

    if (status === 'failed') {
      failedByRoster.set(rosterId, (failedByRoster.get(rosterId) ?? 0) + 1)
    }

    moves.push({
      id,
      leg: t.leg,
      rosterId,
      type: t.type,
      status,
      statusUpdated: t.status_updated,
      adds: addIds,
      drops: dropIds,
      notes: t.metadata?.notes ?? null,
      startedPoints: null,
      pending,
    })

    if (!isCountableWaiverAcquisition(t)) return
    for (const playerId of addIds) {
      const addRosterId = rosterIdFromPlayerMap(t.adds, playerId, rosterId)
      if (addRosterId == null) continue
      adds.push({
        playerId,
        rosterId: addRosterId,
        time: t.status_updated,
        leg: t.leg,
        type: t.type,
        transactionId: id,
        started: 0,
        bench: 0,
        startWeeks: 0,
        hit10: 0,
        weeks: [],
        weeklyStarted: new Map(),
        weeklyBench: new Map(),
      })
    }
    for (const playerId of dropIds) {
      const dropRosterId = rosterIdFromPlayerMap(t.drops, playerId, rosterId)
      if (dropRosterId == null) continue
      drops.push({
        playerId,
        rosterId: dropRosterId,
        time: t.status_updated,
        leg: t.leg,
        transactionId: id,
        regretByWeek: new Map(),
      })
    }
  })

  const addsByKey = new Map<string, AddAcc[]>()
  for (const add of adds) {
    const key = `${add.rosterId}:${add.playerId}`
    const list = addsByKey.get(key)
    if (list) list.push(add)
    else addsByKey.set(key, [add])
  }
  for (const list of addsByKey.values()) {
    list.sort((a, b) => a.time - b.time)
  }

  const weekPickupCandidates: WeekCallout[] = []

  for (const [key, list] of addsByKey) {
    const rosterId = Number(key.split(':')[0])
    const playerId = key.slice(key.indexOf(':') + 1)
    for (const [week, byRoster] of matchups) {
      const movementExclusive = closes.get(week)
      const scoringExclusive = effectiveCloseExclusiveForWeekScoring(
        week,
        closes,
        waiverCloses,
      )
      if (movementExclusive == null || scoringExclusive == null) continue
      const closeInstant = instantFromExclusiveClose(movementExclusive)
      const row = byRoster.get(rosterId)
      if (!rostered(row, playerId) || !row) continue
      const cands = list.filter((a) => a.time < scoringExclusive)
      if (!cands.length) continue
      const timeline =
        acquisitionTimeline.get(rosterPlayerKey(rosterId, playerId)) ?? []
      const latestAcq = latestWaiverPickupForWeekScoring(
        timeline,
        closeInstant,
      )
      if (!isWaiverPickupAcquisition(latestAcq)) continue
      const owner =
        cands.find((a) => a.transactionId === latestAcq!.transactionId) ??
        cands[cands.length - 1]
      const pts = pointsOf(row, playerId)
      owner.weeks.push(week)
      if (started(row, playerId)) {
        owner.started += pts
        owner.startWeeks += 1
        if (pts >= HIT_LINE) owner.hit10 += 1
        owner.weeklyStarted.set(week, (owner.weeklyStarted.get(week) ?? 0) + pts)
        weekPickupCandidates.push({
          week,
          playerId,
          points: pts,
          rosterId,
        })
      } else {
        owner.bench += pts
        owner.weeklyBench.set(week, (owner.weeklyBench.get(week) ?? 0) + pts)
      }
    }
  }

  const weekDropCandidates: WeekCallout[] = []
  for (const drop of drops) {
    for (const [week, byRoster] of matchups) {
      const closeExclusive = closes.get(week)
      if (closeExclusive == null) continue
      const closeInstant = instantFromExclusiveClose(closeExclusive)
      if (!(drop.time < closeInstant)) continue
      const orig = byRoster.get(drop.rosterId)
      if (rostered(orig, drop.playerId)) continue
      for (const [otherId, row] of byRoster) {
        if (otherId === drop.rosterId) continue
        if (!started(row, drop.playerId)) continue
        const pts = pointsOf(row, drop.playerId)
        drop.regretByWeek.set(week, (drop.regretByWeek.get(week) ?? 0) + pts)
        weekDropCandidates.push({
          week,
          playerId: drop.playerId,
          points: pts,
          rosterId: drop.rosterId,
          startedByRosterId: otherId,
        })
      }
    }
  }

  const startedByTx = new Map<string, number>()
  for (const add of adds) {
    startedByTx.set(
      add.transactionId,
      (startedByTx.get(add.transactionId) ?? 0) + add.started,
    )
  }
  for (const move of moves) {
    if (move.status === 'complete' && move.adds.length) {
      move.startedPoints = startedByTx.get(move.id) ?? 0
    }
  }

  const priorityByRoster = new Map<number, number | null>()
  const faabByRosterId = new Map<
    number,
    { spent: number; remaining: number }
  >()
  for (const r of rosters) {
    const pos = r.settings.waiver_position
    priorityByRoster.set(r.roster_id, typeof pos === 'number' ? pos : null)
    const spent = r.settings.waiver_budget_used ?? 0
    faabByRosterId.set(r.roster_id, {
      spent,
      remaining: faabBudget - spent,
    })
  }

  const rosterIds = new Set<number>([
    ...teams.keys(),
    ...adds.map((a) => a.rosterId),
    ...drops.map((d) => d.rosterId),
  ])

  const rows: ManagerWaiverRow[] = []
  for (const rosterId of rosterIds) {
    const team = teams.get(rosterId)
    const windowAdds =
      horizonClose == null
        ? []
        : adds.filter((a) => a.rosterId === rosterId && a.time < horizonClose)
    const rosteredAdds = windowAdds.filter((a) => a.weeks.length > 0)
    const pendingPickups = adds.filter(
      (a) =>
        a.rosterId === rosterId &&
        waiverHorizonClose != null &&
        a.time >= waiverHorizonClose,
    ).length
    const startedPoints = windowAdds.reduce((s, a) => s + a.started, 0)
    const benchPoints = windowAdds.reduce((s, a) => s + a.bench, 0)
    const hitHits = windowAdds.reduce((s, a) => s + a.hit10, 0)
    const hitWeeks = windowAdds.reduce((s, a) => s + a.startWeeks, 0)
    const myDrops = drops.filter((d) => d.rosterId === rosterId)
    const dropRegret = myDrops.reduce((s, d) => {
      let n = 0
      for (const pts of d.regretByWeek.values()) n += pts
      return s + n
    }, 0)
    const net = startedPoints - dropRegret
    const wes = rosteredAdds.length ? net / rosteredAdds.length : null
    const best = rosteredAdds.reduce<AddAcc | null>((top, a) => {
      if (!top || a.started > top.started) return a
      return top
    }, null)

    const cumulative: number[] = []
    let run = 0
    for (let w = 1; w <= scoringThrough; w++) {
      for (const a of windowAdds) run += a.weeklyStarted.get(w) ?? 0
      cumulative.push(run)
    }

    let weeklyStarted: number | null = null
    let weeklyRegret: number | null = null
    let weeklyNet: number | null = null
    if (selectedWeekComplete && selectedWeek >= 1 && selectedWeek <= scoringThrough) {
      weeklyStarted = windowAdds.reduce(
        (s, a) => s + (a.weeklyStarted.get(selectedWeek) ?? 0),
        0,
      )
      weeklyRegret = myDrops.reduce(
        (s, d) => s + (d.regretByWeek.get(selectedWeek) ?? 0),
        0,
      )
      weeklyNet = weeklyStarted - weeklyRegret
    }

    const faab = faabByRosterId.get(rosterId) ?? {
      spent: 0,
      remaining: faabBudget,
    }
    rows.push({
      rosterId,
      displayName: team?.displayName ?? `Roster ${rosterId}`,
      teamName: team?.teamName ?? `Roster ${rosterId}`,
      faabBudget,
      faabSpent: faab.spent,
      faabRemaining: faab.remaining,
      waiverPriority: priorityByRoster.get(rosterId) ?? null,
      pickupCount: completedPickupTotals.get(rosterId) ?? 0,
      rosteredPickups: rosteredAdds.length,
      pendingPickups,
      startedPoints,
      benchPoints,
      pointsPerPickup: windowAdds.length ? startedPoints / windowAdds.length : null,
      hitHits,
      hitWeeks,
      hitRate: hitWeeks ? hitHits / hitWeeks : null,
      netWaiverPoints: net,
      dropRegret,
      failedClaims: failedByRoster.get(rosterId) ?? 0,
      wes,
      eligible: rosteredAdds.length >= MIN_ROSTERED_PICKUPS,
      poolRank: null,
      bestPickup: best ? { playerId: best.playerId, points: best.started } : null,
      weeklyStarted,
      weeklyRegret,
      weeklyNet,
      cumulativeStarted: cumulative,
    })
  }

  const managers = [...rows].sort(comparePickupChampionRank)
  managers.forEach((r, i) => {
    r.poolRank = i + 1
  })

  const weeklyRanking =
    selectedWeekComplete && selectedWeek >= 1 && selectedWeek <= scoringThrough
      ? [...managers].sort((a, b) => {
          const an = a.weeklyNet ?? 0
          const bn = b.weeklyNet ?? 0
          if (bn !== an) return bn - an
          return (b.weeklyStarted ?? 0) - (a.weeklyStarted ?? 0)
        })
      : []

  const pickupOfWeek = selectedWeekComplete
    ? weekPickupCandidates
        .filter((c) => c.week === selectedWeek)
        .sort((a, b) => b.points - a.points)[0] ?? null
    : null

  const worstDropOfWeek = selectedWeekComplete
    ? weekDropCandidates
        .filter((c) => c.week === selectedWeek && c.points > 0)
        .sort((a, b) => b.points - a.points)[0] ?? null
    : null

  moves.sort((a, b) => b.statusUpdated - a.statusUpdated)

  return {
    scoringThrough,
    selectedWeek,
    selectedWeekComplete,
    managers,
    champion: managers[0] ?? null,
    cellar: managers.length >= 2 ? managers[managers.length - 1] : null,
    pickupOfWeek,
    worstDropOfWeek,
    moves,
    weeklyRanking,
  }
}
