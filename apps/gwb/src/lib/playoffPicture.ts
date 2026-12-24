import type {
  SleeperBracketMatch,
  SleeperMatchup,
  StandingRow,
  TeamInfo,
} from './types'

export type PlayoffBracketName = 'winners' | 'losers'

export interface PlayoffSlotFrom {
  w?: number
  l?: number
}

export interface PlayoffGame {
  bracket: PlayoffBracketName
  match: number
  round: number
  place?: number
  t1: number | null
  t2: number | null
  t1From?: PlayoffSlotFrom
  t2From?: PlayoffSlotFrom
  seed1: number | null
  seed2: number | null
  week: number
  winner?: number
  loser?: number
  score1?: number
  score2?: number
}

export interface PlayoffBye {
  bracket: PlayoffBracketName
  rosterId: number
  seed: number | null
  /** Week this roster sits (the round before they next appear). */
  week: number
}

export interface PlayoffPicture {
  playoffWeekStart: number
  games: PlayoffGame[]
  byes: PlayoffBye[]
}

function slotFrom(
  raw: { w?: number; l?: number } | undefined,
): PlayoffSlotFrom | undefined {
  if (!raw) return undefined
  const slot: PlayoffSlotFrom = {}
  if (raw.w != null) slot.w = raw.w
  if (raw.l != null) slot.l = raw.l
  if (slot.w == null && slot.l == null) return undefined
  return slot
}

function seedOf(
  rosterId: number | null,
  byRoster: Map<number, StandingRow>,
): number | null {
  if (rosterId == null) return null
  return byRoster.get(rosterId)?.rank ?? null
}

function gamesFrom(
  bracket: PlayoffBracketName,
  rows: SleeperBracketMatch[],
  playoffWeekStart: number,
  byRoster: Map<number, StandingRow>,
  matchupsByWeek: Map<number, SleeperMatchup[]> | undefined,
): PlayoffGame[] {
  return rows.map((row) => {
    const week = playoffWeekStart + row.r - 1
    const t1 = row.t1 ?? null
    const t2 = row.t2 ?? null
    const game: PlayoffGame = {
      bracket,
      match: row.m,
      round: row.r,
      t1,
      t2,
      seed1: seedOf(t1, byRoster),
      seed2: seedOf(t2, byRoster),
      week,
    }
    if (row.p != null) game.place = row.p
    const t1From = slotFrom(row.t1_from)
    const t2From = slotFrom(row.t2_from)
    if (t1From) game.t1From = t1From
    if (t2From) game.t2From = t2From
    if (row.w != null) game.winner = row.w
    if (row.l != null) game.loser = row.l
    if (matchupsByWeek && t1 != null && t2 != null) {
      const weekRows = matchupsByWeek.get(week) ?? []
      const s1 = weekRows.find((m) => m.roster_id === t1)
      const s2 = weekRows.find((m) => m.roster_id === t2)
      if (s1) game.score1 = s1.points
      if (s2) game.score2 = s2.points
    }
    return game
  })
}

/**
 * Rosters that first appear as round-2 `t1` and have no round-1 game.
 * Those are the first-round byes (winners: seeds 1–2; consolation: the two
 * round-2 hosts).
 */
function byesFor(
  bracket: PlayoffBracketName,
  rows: SleeperBracketMatch[],
  playoffWeekStart: number,
  byRoster: Map<number, StandingRow>,
  teams: Map<number, TeamInfo>,
): PlayoffBye[] {
  const round1 = new Set<number>()
  for (const row of rows) {
    if (row.r !== 1) continue
    if (row.t1 != null) round1.add(row.t1)
    if (row.t2 != null) round1.add(row.t2)
  }
  const byes: PlayoffBye[] = []
  const seen = new Set<number>()
  const round2 = rows.filter((row) => row.r === 2).sort((a, b) => a.m - b.m)
  for (const row of round2) {
    const id = row.t1
    if (id == null || round1.has(id) || seen.has(id)) continue
    if (teams.size > 0 && !teams.has(id) && !byRoster.has(id)) continue
    seen.add(id)
    byes.push({
      bracket,
      rosterId: id,
      seed: byRoster.get(id)?.rank ?? null,
      week: playoffWeekStart,
    })
  }
  return byes
}

export function buildPlayoffPicture({
  winnersBracket,
  losersBracket,
  standings,
  teams,
  playoffWeekStart,
  matchupsByWeek,
}: {
  winnersBracket: SleeperBracketMatch[]
  losersBracket: SleeperBracketMatch[]
  standings: StandingRow[]
  teams: Map<number, TeamInfo>
  playoffWeekStart: number
  matchupsByWeek?: Map<number, SleeperMatchup[]>
}): PlayoffPicture {
  const byRoster = new Map(standings.map((row) => [row.rosterId, row]))
  return {
    playoffWeekStart,
    games: [
      ...gamesFrom(
        'winners',
        winnersBracket,
        playoffWeekStart,
        byRoster,
        matchupsByWeek,
      ),
      ...gamesFrom(
        'losers',
        losersBracket,
        playoffWeekStart,
        byRoster,
        matchupsByWeek,
      ),
    ],
    byes: [
      ...byesFor('winners', winnersBracket, playoffWeekStart, byRoster, teams),
      ...byesFor('losers', losersBracket, playoffWeekStart, byRoster, teams),
    ],
  }
}

/**
 * Winners-bracket only: the known roster the winner of `game` plays next.
 * Returns null for the consolation bracket so callers cannot state which
 * side moves on there.
 */
export function winnerPlaysRoster(
  game: PlayoffGame,
  games: PlayoffGame[],
): { rosterId: number; week: number } | null {
  if (game.bracket !== 'winners') return null
  const next = games.find(
    (candidate) =>
      candidate.bracket === 'winners' &&
      (candidate.t1From?.w === game.match || candidate.t2From?.w === game.match),
  )
  if (!next) return null
  const opponentId =
    next.t2From?.w === game.match ? next.t1 : next.t2
  if (opponentId == null) return null
  return { rosterId: opponentId, week: next.week }
}

/** Placement games in the losers bracket (5th / consolation finish), not Sacko toilet matchups. */
export function isLosersPlacementGame(game: PlayoffGame): boolean {
  return game.bracket === 'losers' && game.place != null
}

/** Sleeper toilet-bowl losers games: `w` is the lower scorer advancing toward Sacko. */
export function isToiletBowlConsolationGame(game: PlayoffGame): boolean {
  return game.bracket === 'losers' && !isLosersPlacementGame(game)
}

/** Roster with the higher fantasy score in a played matchup (head-to-head winner by points). */
export function playoffMatchHigherScorer(game: PlayoffGame): number | null {
  if (game.t1 == null || game.t2 == null) return null
  if (game.score1 == null || game.score2 == null) return null
  if (game.score1 === game.score2) return null
  return game.score1 > game.score2 ? game.t1 : game.t2
}

/** Human label for an unfilled bracket slot. */
export function playoffSlotLabel(
  from: PlayoffSlotFrom | undefined,
  bracket: PlayoffBracketName,
): string {
  if (!from) return 'TBD'
  if (from.w != null) {
    return bracket === 'losers'
      ? `Advances in Sacko bracket (M${from.w})`
      : `Winner of M${from.w}`
  }
  if (from.l != null) {
    return bracket === 'losers'
      ? `Higher score from M${from.l}`
      : `Loser of winners M${from.l}`
  }
  return 'TBD'
}

export function playoffPlaceLabel(place: number | undefined): string | null {
  if (place == null) return null
  if (place === 1) return 'Championship'
  if (place === 3) return '3rd place'
  if (place === 5) return '5th place'
  return `${place}th place`
}

/**
 * Placement badge for a bracket game. Sleeper reuses winners semantics (`p`: 1 / 3 / 5)
 * on consolation placement games — map those to toilet-bowl finish labels.
 */
export function playoffGamePlaceLabel(game: PlayoffGame): string | null {
  if (game.place == null) return null
  if (game.bracket === 'winners') return playoffPlaceLabel(game.place)
  if (game.round === 2 && game.place === 5) return '7th place'
  if (game.round === 3 && game.place === 1) return 'Sacko Bowl'
  if (game.round === 3 && game.place === 3) return '9th place'
  return playoffPlaceLabel(game.place)
}
