import { managerLabel } from './teams'
import type {
  NflWeekGame,
  PlayersMap,
  SleeperBracketMatch,
  SleeperMatchup,
  TeamInfo,
} from './types'

export function weekHasMatchups(matchups: SleeperMatchup[] | undefined): boolean {
  if (!matchups?.length) return false
  return matchups.some((m) => m.starters?.length > 0)
}

export interface MatchupPair {
  matchupId: number
  home: SleeperMatchup
  away: SleeperMatchup
}

export function groupMatchupPairs(
  matchups: SleeperMatchup[],
): MatchupPair[] {
  const byId = new Map<number, SleeperMatchup[]>()
  for (const m of matchups) {
    const list = byId.get(m.matchup_id) ?? []
    list.push(m)
    byId.set(m.matchup_id, list)
  }
  const pairs: MatchupPair[] = []
  for (const [matchupId, list] of byId) {
    // Sleeper groups playoff byes with null matchup_id; only real H2H has two rows.
    if (list.length !== 2) continue
    const sorted = [...list].sort((a, b) => a.roster_id - b.roster_id)
    pairs.push({
      matchupId,
      home: sorted[0],
      away: sorted[1],
    })
  }
  return pairs.sort((a, b) => a.matchupId - b.matchupId)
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
  return managerLabel(team, rosterId)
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
  for (const { home, away } of groupMatchupPairs(matchups)) {
    if (isMatchupPairFinal(home, away, players, nflGames)) {
      keys.add(`${week}-${home.matchup_id}`)
    }
  }
  return keys
}

export interface PlayoffScoreboardSection {
  title: string
  pairs: MatchupPair[]
  byes: number[]
}

export interface PlayoffWeekScoreboard {
  sections: PlayoffScoreboardSection[]
  round: number
}

function bracketMatchById(
  bracket: SleeperBracketMatch[],
): Map<number, SleeperBracketMatch> {
  return new Map(bracket.map((m) => [m.m, m]))
}

function resolveBracketSlot(
  direct: number | null | undefined,
  from: SleeperBracketMatch['t1_from'] | SleeperBracketMatch['t2_from'],
  byMatch: Map<number, SleeperBracketMatch>,
): number | null {
  if (typeof direct === 'number' && direct > 0) return direct
  if (!from) return null
  const ref = from.w ?? from.l
  if (ref == null) return null
  const src = byMatch.get(ref)
  if (!src?.w) return null
  if (from.w != null) return src.w
  const winner = src.w
  const loser =
    src.t1 === winner
      ? typeof src.t2 === 'number' && src.t2 > 0
        ? src.t2
        : null
      : typeof src.t1 === 'number' && src.t1 > 0
        ? src.t1
        : null
  return loser
}

export function playoffRoundForWeek(
  week: number,
  playoffWeekStart: number,
): number {
  return week - playoffWeekStart + 1
}

export function isPlayoffFantasyWeek(
  week: number,
  playoffWeekStart: number,
): boolean {
  return week >= playoffWeekStart
}

/** First-round byes: roster ids waiting on winners from the current round. */
export function playoffByesForRound(
  bracket: SleeperBracketMatch[],
  round: number,
): number[] {
  const byes: number[] = []
  for (const m of bracket) {
    if (m.r !== round + 1) continue
    if (
      typeof m.t1 === 'number' &&
      m.t1 > 0 &&
      (!m.t2 || m.t2 <= 0) &&
      m.t2_from
    ) {
      byes.push(m.t1)
    }
    if (
      typeof m.t2 === 'number' &&
      m.t2 > 0 &&
      (!m.t1 || m.t1 <= 0) &&
      m.t1_from
    ) {
      byes.push(m.t2)
    }
  }
  return byes.sort((a, b) => a - b)
}

function matchupRowWithId(
  row: SleeperMatchup,
  matchupId: number,
): SleeperMatchup {
  if (row.matchup_id === matchupId) return row
  return { ...row, matchup_id: matchupId }
}

function pairFromRosterIds(
  matchupId: number,
  rosterA: number,
  rosterB: number,
  byRoster: Map<number, SleeperMatchup>,
): MatchupPair | null {
  const rowA = byRoster.get(rosterA)
  const rowB = byRoster.get(rosterB)
  if (!rowA || !rowB) return null
  const [lo, hi] =
    rosterA < rosterB ? [rosterA, rosterB] : [rosterB, rosterA]
  const home = matchupRowWithId(byRoster.get(lo)!, matchupId)
  const away = matchupRowWithId(byRoster.get(hi)!, matchupId)
  return { matchupId, home, away }
}

export function buildPlayoffWeekScoreboard(
  bracket: SleeperBracketMatch[],
  round: number,
  matchups: SleeperMatchup[],
  title: string,
): PlayoffScoreboardSection {
  const byMatch = bracketMatchById(bracket)
  const byRoster = new Map(matchups.map((m) => [m.roster_id, m]))
  const pairs: MatchupPair[] = []

  for (const m of bracket) {
    if (m.r !== round) continue
    const t1 = resolveBracketSlot(m.t1, m.t1_from, byMatch)
    const t2 = resolveBracketSlot(m.t2, m.t2_from, byMatch)
    if (t1 == null || t2 == null) continue
    const pair = pairFromRosterIds(m.m, t1, t2, byRoster)
    if (pair) pairs.push(pair)
  }

  pairs.sort((a, b) => a.matchupId - b.matchupId)
  return {
    title,
    pairs,
    byes: playoffByesForRound(bracket, round),
  }
}

export function buildPlayoffWeekBoard(input: {
  week: number
  playoffWeekStart: number
  winnersBracket: SleeperBracketMatch[] | null
  losersBracket: SleeperBracketMatch[] | null
  matchups: SleeperMatchup[]
}): PlayoffWeekScoreboard | null {
  const { week, playoffWeekStart, winnersBracket, losersBracket, matchups } =
    input
  if (!isPlayoffFantasyWeek(week, playoffWeekStart)) return null
  if (!winnersBracket?.length && !losersBracket?.length) return null

  const round = playoffRoundForWeek(week, playoffWeekStart)
  const sections: PlayoffScoreboardSection[] = []

  if (winnersBracket?.length) {
    sections.push(
      buildPlayoffWeekScoreboard(
        winnersBracket,
        round,
        matchups,
        'Playoffs',
      ),
    )
  }
  if (losersBracket?.length) {
    sections.push(
      buildPlayoffWeekScoreboard(
        losersBracket,
        round,
        matchups,
        'Consolation',
      ),
    )
  }

  const hasContent = sections.some((s) => s.pairs.length > 0 || s.byes.length > 0)
  if (!hasContent) return null
  return { sections, round }
}
