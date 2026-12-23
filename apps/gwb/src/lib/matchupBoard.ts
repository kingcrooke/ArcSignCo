import { managerNickname } from './nicknames'
import type {
  NflWeekGame,
  PlayersMap,
  SleeperBracketMatch,
  SleeperMatchup,
  TeamInfo,
} from './types'

export type PlayoffSide = 'winners' | 'losers'

/** Head-to-head for one playoff round: both slots are known rosters. */
export interface BracketPair {
  a: number
  b: number
  bracket: PlayoffSide
  match: number
}

export interface PlayoffBoards {
  playoffWeekStart: number
  winnersBracket: SleeperBracketMatch[] | null
  losersBracket: SleeperBracketMatch[] | null
}

export interface MatchupPair {
  matchupId: number
  home: SleeperMatchup
  /** Null on a playoff bye card. */
  away: SleeperMatchup | null
  isBye?: boolean
  bracket?: PlayoffSide
  match?: number
}

/** Sleeper playoff byes use matchup_id null; those rows are never a pairing. */
export function isPairedMatchupId(
  matchupId: number | null | undefined,
): matchupId is number {
  return typeof matchupId === 'number' && Number.isFinite(matchupId)
}

function rosterPairKey(a: number, b: number): string {
  return a < b ? `${a}-${b}` : `${b}-${a}`
}

export function bracketMatchupId(pair: BracketPair): number {
  return pair.bracket === 'winners' ? pair.match : 100 + pair.match
}

/**
 * Concrete games in round `week - playoffWeekStart + 1` where both t1 and t2
 * are rosters. Null when brackets are missing or that round has no filled games
 * (callers then keep Sleeper matchup_id pairing).
 */
export function bracketPairsForWeek(
  week: number,
  playoffWeekStart: number,
  winnersBracket: SleeperBracketMatch[] | null,
  losersBracket: SleeperBracketMatch[] | null,
): BracketPair[] | null {
  if (!winnersBracket && !losersBracket) return null
  if (!Number.isFinite(playoffWeekStart) || week < playoffWeekStart) return null
  const round = week - playoffWeekStart + 1
  const pairs: BracketPair[] = []
  const add = (bracket: PlayoffSide, games: SleeperBracketMatch[] | null) => {
    if (!games) return
    const roundGames = games
      .filter((g) => g.r === round && g.t1 != null && g.t2 != null)
      .sort((a, b) => a.m - b.m)
    for (const g of roundGames) {
      pairs.push({
        a: g.t1 as number,
        b: g.t2 as number,
        bracket,
        match: g.m,
      })
    }
  }
  add('winners', winnersBracket)
  add('losers', losersBracket)
  return pairs.length ? pairs : null
}

/** First-round byes: round-(R+1) t1 rosters with no game in round R. */
export function bracketByeSlots(
  week: number,
  playoffWeekStart: number,
  winnersBracket: SleeperBracketMatch[] | null,
  losersBracket: SleeperBracketMatch[] | null,
): { rosterId: number; bracket: PlayoffSide }[] {
  if (!winnersBracket && !losersBracket) return []
  if (!Number.isFinite(playoffWeekStart) || week < playoffWeekStart) return []
  const round = week - playoffWeekStart + 1
  const out: { rosterId: number; bracket: PlayoffSide }[] = []
  const add = (bracket: PlayoffSide, games: SleeperBracketMatch[] | null) => {
    if (!games) return
    const played = new Set<number>()
    for (const g of games) {
      if (g.r !== round) continue
      if (g.t1 != null) played.add(g.t1)
      if (g.t2 != null) played.add(g.t2)
    }
    const next = games
      .filter((g) => g.r === round + 1)
      .sort((a, b) => a.m - b.m)
    for (const g of next) {
      if (g.t1 == null || played.has(g.t1)) continue
      out.push({ rosterId: g.t1, bracket })
    }
  }
  add('winners', winnersBracket)
  add('losers', losersBracket)
  return out
}

export function boardsPairsForWeek(
  week: number,
  boards: PlayoffBoards | null | undefined,
): BracketPair[] | null {
  if (!boards) return null
  return bracketPairsForWeek(
    week,
    boards.playoffWeekStart,
    boards.winnersBracket,
    boards.losersBracket,
  )
}

function sleeperPairs(matchups: SleeperMatchup[]): MatchupPair[] {
  const byId = new Map<number, SleeperMatchup[]>()
  for (const m of matchups) {
    if (!isPairedMatchupId(m.matchup_id)) continue
    const list = byId.get(m.matchup_id) ?? []
    list.push(m)
    byId.set(m.matchup_id, list)
  }
  const pairs: MatchupPair[] = []
  for (const [matchupId, list] of byId) {
    if (list.length < 2) continue
    const sorted = [...list].sort((a, b) => a.roster_id - b.roster_id)
    pairs.push({
      matchupId,
      home: sorted[0],
      away: sorted[1],
    })
  }
  return pairs.sort((a, b) => a.matchupId - b.matchupId)
}

function pairingDisagrees(
  sleeper: MatchupPair[],
  bracketPairs: BracketPair[],
): boolean {
  const headToHead = sleeper.filter(
    (p): p is MatchupPair & { away: SleeperMatchup } => p.away != null,
  )
  if (headToHead.length !== bracketPairs.length) return true
  const keys = new Set(
    headToHead.map((p) => rosterPairKey(p.home.roster_id, p.away.roster_id)),
  )
  if (keys.size !== bracketPairs.length) return true
  return bracketPairs.some((p) => !keys.has(rosterPairKey(p.a, p.b)))
}

function byeCard(row: SleeperMatchup, bracket?: PlayoffSide): MatchupPair {
  return {
    matchupId: 8000 + row.roster_id,
    home: row,
    away: null,
    isBye: true,
    bracket,
  }
}

function tagSleeperPairs(
  sleeper: MatchupPair[],
  bracketPairs: BracketPair[],
): MatchupPair[] {
  return sleeper.map((pair) => {
    if (!pair.away) return pair
    const key = rosterPairKey(pair.home.roster_id, pair.away.roster_id)
    const found = bracketPairs.find((bp) => rosterPairKey(bp.a, bp.b) === key)
    if (!found) return pair
    return { ...pair, bracket: found.bracket, match: found.match }
  })
}

/**
 * Pair a week's matchups. When `bracketPairs` is set and Sleeper's matchup_id
 * pairs disagree, pair by the bracket and list every other roster as a Bye
 * card (byes are matchup_id null, or still stuck in a regular-season pair).
 * Null or empty `bracketPairs` keeps the previous matchup_id behaviour.
 */
export function groupMatchupPairs(
  matchups: SleeperMatchup[],
  bracketPairs?: BracketPair[] | null,
): MatchupPair[] {
  const sleeper = sleeperPairs(matchups)
  if (!bracketPairs?.length) return sleeper

  const usedInBracket = new Set<number>()
  for (const bp of bracketPairs) {
    usedInBracket.add(bp.a)
    usedInBracket.add(bp.b)
  }
  const byeRows = matchups
    .filter((m) => !usedInBracket.has(m.roster_id))
    .sort((a, b) => a.roster_id - b.roster_id)

  if (!pairingDisagrees(sleeper, bracketPairs)) {
    const tagged = tagSleeperPairs(sleeper, bracketPairs)
    tagged.sort((a, b) => {
      const side = (p: MatchupPair) => (p.bracket === 'losers' ? 1 : 0)
      if (side(a) !== side(b)) return side(a) - side(b)
      return (a.match ?? a.matchupId) - (b.match ?? b.matchupId)
    })
    return [...tagged, ...byeRows.map((row) => byeCard(row))]
  }

  const games: MatchupPair[] = []
  for (const bp of bracketPairs) {
    const home = matchups.find((m) => m.roster_id === bp.a)
    const away = matchups.find((m) => m.roster_id === bp.b)
    if (!home || !away) continue
    games.push({
      matchupId: bracketMatchupId(bp),
      home,
      away,
      bracket: bp.bracket,
      match: bp.match,
    })
  }
  return [...games, ...byeRows.map((row) => byeCard(row))]
}

/**
 * Rewrite matchup_id so recap grouping follows the bracket when Sleeper's
 * pairs disagree. Byes get a unique id so they are not recapped as a game.
 */
export function alignMatchupsToBracketPairs(
  matchups: SleeperMatchup[],
  bracketPairs?: BracketPair[] | null,
): SleeperMatchup[] {
  if (!bracketPairs?.length) return matchups
  if (!pairingDisagrees(sleeperPairs(matchups), bracketPairs)) return matchups
  const byRoster = new Map(matchups.map((m) => [m.roster_id, m]))
  const used = new Set<number>()
  const ordered: SleeperMatchup[] = []
  for (const bp of bracketPairs) {
    const id = bracketMatchupId(bp)
    const a = byRoster.get(bp.a)
    const b = byRoster.get(bp.b)
    if (a) {
      ordered.push({ ...a, matchup_id: id })
      used.add(bp.a)
    }
    if (b) {
      ordered.push({ ...b, matchup_id: id })
      used.add(bp.b)
    }
  }
  let byeId = 9000
  for (const m of matchups) {
    if (used.has(m.roster_id)) continue
    byeId += 1
    ordered.push({ ...m, matchup_id: byeId })
    used.add(m.roster_id)
  }
  return ordered
}

export function starterPositions(rosterPositions: string[]): string[] {
  return rosterPositions.filter(
    (p) => p !== 'BN' && p !== 'IR' && p !== 'TAXI' && p !== 'REC',
  )
}

export function isEmptyPlayerId(id: string | undefined | null): boolean {
  return !id || id === '0'
}

export function isDefenseId(id: string): boolean {
  return /^[A-Z]{2,4}$/.test(id)
}

export function playerDisplayName(
  id: string,
  players: PlayersMap,
): string {
  if (isEmptyPlayerId(id)) return 'Empty'
  if (isDefenseId(id)) return id
  const p = players[id]
  if (!p) return 'Player'
  return p.full_name
}

export function playerMetaLine(
  id: string,
  players: PlayersMap,
): string {
  if (isEmptyPlayerId(id)) return '—'
  if (isDefenseId(id)) return 'DEF'
  const p = players[id]
  if (!p) return '—'
  const pos = p.position ?? '—'
  const team = p.team ?? '—'
  return `${pos} · ${team}`
}

export function pointsForPlayer(
  matchup: SleeperMatchup,
  playerId: string,
  starterIndex: number | null,
): number {
  if (isEmptyPlayerId(playerId)) return 0
  const fromMap = matchup.players_points?.[playerId]
  if (typeof fromMap === 'number') return fromMap
  if (starterIndex !== null && matchup.starters_points?.[starterIndex] != null) {
    return matchup.starters_points[starterIndex] ?? 0
  }
  return 0
}

export function benchPlayerIds(matchup: SleeperMatchup): string[] {
  const starters = new Set(matchup.starters ?? [])
  const pool = matchup.players ?? []
  return pool.filter((id) => !isEmptyPlayerId(id) && !starters.has(id))
}

export function benchPointsTotal(
  matchup: SleeperMatchup,
): number {
  return benchPlayerIds(matchup).reduce(
    (sum, id) => sum + pointsForPlayer(matchup, id, null),
    0,
  )
}

export function teamLabel(
  rosterId: number,
  teams: Map<number, TeamInfo>,
): string {
  const team = teams.get(rosterId)
  if (!team) return `Team ${rosterId}`
  return managerNickname(rosterId, team.displayName)
}

export function leaderRosterId(
  a: SleeperMatchup,
  b: SleeperMatchup,
): number | null {
  if (a.points > b.points) return a.roster_id
  if (b.points > a.points) return b.roster_id
  return null
}

/** NFL teams with at least one non-final game in this fantasy week. */
export function nflTeamsWithOpenGames(games: NflWeekGame[]): Set<string> {
  const open = new Set<string>()
  for (const game of games) {
    if (game.status === 'complete') continue
    const home = game.metadata?.home_team
    const away = game.metadata?.away_team
    if (home) open.add(home)
    if (away) open.add(away)
  }
  return open
}

export function starterNflTeam(
  playerId: string,
  players: PlayersMap,
): string | null {
  if (isEmptyPlayerId(playerId)) return null
  if (isDefenseId(playerId)) return playerId
  return players[playerId]?.team ?? null
}

/** True when a starter still has an NFL game left to play this week. */
export function rosterHasStartersWithGamesRemaining(
  matchup: SleeperMatchup,
  players: PlayersMap,
  openTeams: Set<string>,
): boolean {
  for (const pid of matchup.starters ?? []) {
    const team = starterNflTeam(pid, players)
    if (team && openTeams.has(team)) return true
  }
  return false
}

export function isMatchupPairFinal(
  home: SleeperMatchup,
  away: SleeperMatchup,
  players: PlayersMap,
  nflGames: NflWeekGame[],
): boolean {
  const openTeams = nflTeamsWithOpenGames(nflGames)
  if (
    rosterHasStartersWithGamesRemaining(home, players, openTeams) ||
    rosterHasStartersWithGamesRemaining(away, players, openTeams)
  ) {
    return false
  }
  if (home.points === 0 && away.points === 0) {
    const played =
      home.starters?.some((_, i) => (home.starters_points[i] ?? 0) > 0) ||
      away.starters?.some((_, i) => (away.starters_points[i] ?? 0) > 0)
    if (!played) return false
  }
  return true
}

export function finalizedMatchupKeysForWeek(
  week: number,
  matchups: SleeperMatchup[],
  players: PlayersMap,
  nflGames: NflWeekGame[],
): Set<string> {
  const keys = new Set<string>()
  for (const pair of groupMatchupPairs(matchups)) {
    if (!pair.away) continue
    if (isMatchupPairFinal(pair.home, pair.away, players, nflGames)) {
      keys.add(`${week}-${pair.home.matchup_id}`)
    }
  }
  return keys
}
