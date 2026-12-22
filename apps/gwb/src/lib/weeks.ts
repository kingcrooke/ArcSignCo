import type { NflState, SleeperLeague } from './types'

/** Last fully scored fantasy week (Sleeper leg). */
export function lastScoredLeg(league: SleeperLeague): number {
  return league.settings.last_scored_leg ?? league.settings.leg ?? 0
}

export function currentNflWeek(nflState: NflState): number {
  return nflState.week ?? nflState.display_week ?? 1
}

/**
 * Last week with final scores for recaps / IG defaults.
 * Prefer league last_scored_leg; otherwise weeks strictly before current NFL week.
 */
export function lastCompletedWeek(
  league: SleeperLeague,
  nflState: NflState,
): number {
  const scored = lastScoredLeg(league)
  if (scored > 0) return scored
  const nfl = currentNflWeek(nflState)
  return Math.max(1, nfl - 1)
}

/** Best Games default scope: current NFL week when final, else last finished week. */
export function defaultBestGamesWeek(
  league: SleeperLeague,
  nflState: NflState,
): number {
  const current = currentNflWeek(nflState)
  if (isWeekComplete(current, league, nflState)) return current
  return lastCompletedWeek(league, nflState)
}

/** True when NFL is still on this week and Sleeper has not finished scoring it. */
export function isWeekLive(
  week: number,
  league: SleeperLeague,
  nflState: NflState,
): boolean {
  const nfl = currentNflWeek(nflState)
  const scored = lastScoredLeg(league)
  return week >= nfl && week > scored
}

export function isWeekComplete(
  week: number,
  league: SleeperLeague,
  nflState: NflState,
): boolean {
  return !isWeekLive(week, league, nflState) && week <= currentNflWeek(nflState)
}

export function weekStatusLabel(
  week: number,
  league: SleeperLeague,
  nflState: NflState,
): string {
  if (isWeekLive(week, league, nflState)) return 'LIVE'
  return 'FINAL'
}

/** When the picker is on a live week, cumulative views use the last scored leg. */
export function standingsThroughWeek(
  selectedWeek: number,
  league: SleeperLeague,
  nflState: NflState,
): number {
  if (isWeekLive(selectedWeek, league, nflState)) {
    return lastCompletedWeek(league, nflState)
  }
  return selectedWeek
}

/** Regular-season records stop at playoff_week_start - 1 once playoff weeks are scored. */
export function regularSeasonRecordThroughWeek(
  throughWeek: number,
  playoffWeekStart: number,
): number {
  const lastRegular = Math.max(1, playoffWeekStart - 1)
  return Math.min(throughWeek, lastRegular)
}

export function standingsDeferralNote(
  selectedWeek: number,
  league: SleeperLeague,
  nflState: NflState,
): string | null {
  return cumulativeDeferralNote(selectedWeek, league, nflState, 'standings')
}

export function cumulativeDeferralNote(
  selectedWeek: number,
  league: SleeperLeague,
  nflState: NflState,
  subject: string,
): string | null {
  if (!isWeekLive(selectedWeek, league, nflState)) return null
  const through = regularSeasonRecordThroughWeek(
    lastCompletedWeek(league, nflState),
    league.settings.playoff_week_start ?? 15,
  )
  return `Week ${selectedWeek} in progress, ${subject} through Week ${through}.`
}
