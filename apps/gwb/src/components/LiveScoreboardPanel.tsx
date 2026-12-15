import { useEffect, useMemo, useState } from 'react'
import { useLiveWeekPolling } from '../hooks/useLiveWeekPolling'
import {
  boardsPairsForWeek,
  bracketByeSlots,
  groupMatchupPairs,
  leaderRosterId,
  teamLabel,
  type MatchupPair,
  type PlayoffBoards,
} from '../lib/matchupBoard'
import {
  pairProjectionLine,
  weekShouldShowProjectedTotals,
} from '../lib/matchupProjections'
import { fetchWeekProjections } from '../lib/projections'
import { weekHasMatchups } from '../lib/recaps'
import type { ProjectionsMap } from '../lib/projections'
import { fetchNflWeekScores } from '../lib/sleeperApi'
import type { NflWeekGame } from '../lib/types'
import type { NflState, PlayersMap, SleeperLeague, SleeperMatchup, TeamInfo } from '../lib/types'
import { liveFlipsForWeek } from '../lib/liveFlip'
import { isWeekLive } from '../lib/weeks'
import { MatchupDetailSheet } from './MatchupDetailSheet'
import { TeamAvatar } from './TeamAvatar'

function boardSections(
  pairs: MatchupPair[],
): { title: string | null; rows: MatchupPair[] }[] {
  if (!pairs.some((p) => p.bracket || p.isBye)) {
    return [{ title: null, rows: pairs }]
  }
  const rank = (p: MatchupPair) => {
    const side = p.bracket === 'losers' ? 2 : 0
    const kind = p.isBye ? 1 : 0
    return side * 100 + kind * 50 + (p.match ?? p.home.roster_id)
  }
  const sorted = [...pairs].sort((a, b) => rank(a) - rank(b))
  const winners = sorted.filter((p) => p.bracket !== 'losers')
  const consolation = sorted.filter((p) => p.bracket === 'losers')
  return [
    { title: 'Winners bracket', rows: winners },
    { title: 'Consolation bracket', rows: consolation },
  ].filter((section) => section.rows.length > 0)
}

function formatUpdated(d: Date | null): string {
  if (!d) return '—'
  return d.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  })
}

export function LiveScoreboardPanel({
  week,
  league,
  nflState,
  teams,
  players,
  playersLoading,
  ensurePlayers,
  initialMatchups,
  onMatchupsUpdated,
  isActive,
  playoffBoards = null,
}: {
  week: number
  league: SleeperLeague
  nflState: NflState
  teams: Map<number, TeamInfo>
  players: PlayersMap | null
  playersLoading: boolean
  ensurePlayers: () => void
  initialMatchups?: SleeperMatchup[]
  onMatchupsUpdated: (week: number, rows: SleeperMatchup[]) => void
  isActive: boolean
  playoffBoards?: PlayoffBoards | null
}) {
  const shouldPoll =
    isActive &&
    (isWeekLive(week, league, nflState) || week === nflState.week)

  const { matchups, lastUpdated, refreshing, refresh } = useLiveWeekPolling(
    week,
    shouldPoll,
    initialMatchups,
    onMatchupsUpdated,
  )

  const [detailId, setDetailId] = useState<number | null>(null)
  const [projections, setProjections] = useState<ProjectionsMap | null>(null)
  const [showProjections, setShowProjections] = useState(false)
  const [nflGames, setNflGames] = useState<NflWeekGame[] | null>(null)

  useEffect(() => {
    ensurePlayers()
  }, [ensurePlayers])

  useEffect(() => {
    setDetailId(null)
  }, [week])

  useEffect(() => {
    if (!isActive) return
    let cancelled = false
    fetchWeekProjections(league.season, week, nflState.season_type).then(
      (map) => {
        if (cancelled) return
        if (map && Object.keys(map).length > 0) {
          setProjections(map)
        } else {
          setProjections(null)
        }
      },
    )
    void fetchNflWeekScores(league.season, week, nflState.season_type)
      .then((games) => {
        if (!cancelled) setNflGames(games)
      })
      .catch(() => {
        if (!cancelled) setNflGames(null)
      })
    return () => {
      cancelled = true
    }
  }, [week, league.season, nflState.season_type, isActive])

  useEffect(() => {
    if (!matchups || !players) {
      setShowProjections(false)
      return
    }
    const show =
      projections != null &&
      weekShouldShowProjectedTotals(matchups, players, nflGames)
    setShowProjections(show)
  }, [matchups, players, projections, nflGames])

  const bracketPairs = useMemo(
    () => boardsPairsForWeek(week, playoffBoards),
    [week, playoffBoards],
  )

  const pairs = useMemo(() => {
    if (!matchups) return []
    const rows = groupMatchupPairs(matchups, bracketPairs)
    if (!playoffBoards) return rows
    const byeSide = new Map(
      bracketByeSlots(
        week,
        playoffBoards.playoffWeekStart,
        playoffBoards.winnersBracket,
        playoffBoards.losersBracket,
      ).map((slot) => [slot.rosterId, slot.bracket]),
    )
    return rows.map((row) => {
      if (row.bracket || !row.isBye) return row
      const bracket = byeSide.get(row.home.roster_id)
      return bracket ? { ...row, bracket } : row
    })
  }, [matchups, bracketPairs, playoffBoards, week])

  const liveFlips = useMemo(() => {
    if (!matchups || !players || !nflGames?.length) return new Map<number, string>()
    if (!isWeekLive(week, league, nflState)) return new Map<number, string>()
    const insights = liveFlipsForWeek(
      matchups,
      players,
      nflGames,
      projections,
      (rosterId) => teamLabel(rosterId, teams),
      bracketPairs,
    )
    const map = new Map<number, string>()
    for (const i of insights) map.set(i.matchupId, i.summary)
    return map
  }, [matchups, players, nflGames, projections, week, league, nflState, teams, bracketPairs])

  const detailPair = pairs.find((p) => p.matchupId === detailId)

  if (!matchups || !weekHasMatchups(matchups)) {
    return (
      <p className="rounded-xl border border-dashed border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]">
        No scored matchups for Week {week} yet. Check back after lineups lock or
        try another week.
      </p>
    )
  }

  if (playersLoading || !players) {
    return (
      <p className="rounded-xl border border-[var(--gwb-border)] p-6 text-center text-[var(--gwb-muted)]">
        Loading player names…
      </p>
    )
  }

  return (
    <div className="space-y-4" id="live-scoreboard-panel">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-[var(--gwb-muted)]">
          Last updated {formatUpdated(lastUpdated)}
          {shouldPoll && (
            <span className="ml-2 text-amber-300/90">· auto-refresh 60s</span>
          )}
        </p>
        <button
          type="button"
          className="rounded-lg border border-[var(--gwb-border)] bg-[var(--gwb-surface)] px-3 py-1.5 text-sm font-medium disabled:opacity-50"
          onClick={() => refresh()}
          disabled={refreshing}
        >
          {refreshing ? 'Refreshing…' : 'Refresh'}
        </button>
      </div>

      {boardSections(pairs).map((section) => (
        <div key={section.title ?? 'matchups'} className="space-y-3">
          {section.title && (
            <h3 className="text-sm font-semibold uppercase tracking-wide text-[var(--gwb-accent)]">
              {section.title}
            </h3>
          )}
          <ul className="grid gap-3 sm:grid-cols-2">
            {section.rows.map((pair) => {
              const { matchupId, home, away } = pair
              if (!away || pair.isBye) {
                const teamH = teams.get(home.roster_id)
                return (
                  <li key={matchupId}>
                    <div className="w-full rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] p-4">
                      <p className="mb-2 text-center text-[10px] font-semibold uppercase tracking-widest text-[var(--gwb-muted)]">
                        Bye
                      </p>
                      <div className="flex items-center gap-2">
                        <TeamAvatar team={teamH} size="sm" />
                        <span className="truncate text-sm font-medium">
                          {teamLabel(home.roster_id, teams)}
                        </span>
                        <span className="ml-auto shrink-0 text-lg font-bold tabular-nums">
                          {home.points.toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </li>
                )
              }
              const leader = leaderRosterId(home, away)
              const teamH = teams.get(home.roster_id)
              const teamA = teams.get(away.roster_id)
              const projLine =
                showProjections && projections
                  ? pairProjectionLine(home, away, projections)
                  : null
              return (
                <li key={matchupId}>
                  <button
                    type="button"
                    className="w-full rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] p-4 text-left transition hover:border-[var(--gwb-accent)]/50"
                    onClick={() => setDetailId(matchupId)}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className={`flex min-w-0 flex-1 items-center gap-2 ${
                          leader === home.roster_id
                            ? 'rounded-lg ring-1 ring-[var(--gwb-accent)]/60'
                            : ''
                        }`}
                      >
                        <TeamAvatar team={teamH} size="sm" />
                        <span className="truncate text-sm font-medium">
                          {teamLabel(home.roster_id, teams)}
                        </span>
                        <span
                          className={`ml-auto shrink-0 text-lg font-bold tabular-nums ${
                            leader === home.roster_id
                              ? 'text-[var(--gwb-accent)]'
                              : ''
                          }`}
                        >
                          {home.points.toFixed(2)}
                        </span>
                      </div>
                    </div>
                    <p className="my-2 text-center text-[10px] font-semibold uppercase tracking-widest text-[var(--gwb-muted)]">
                      vs
                    </p>
                    <div
                      className={`flex items-center gap-2 ${
                        leader === away.roster_id
                          ? 'rounded-lg ring-1 ring-[var(--gwb-accent)]/60'
                          : ''
                      }`}
                    >
                      <TeamAvatar team={teamA} size="sm" />
                      <span className="truncate text-sm font-medium">
                        {teamLabel(away.roster_id, teams)}
                      </span>
                      <span
                        className={`ml-auto shrink-0 text-lg font-bold tabular-nums ${
                          leader === away.roster_id
                            ? 'text-[var(--gwb-accent)]'
                            : ''
                        }`}
                      >
                        {away.points.toFixed(2)}
                      </span>
                    </div>
                    {projLine && (
                      <p className="mt-2 text-center text-[10px] font-semibold tabular-nums tracking-wide text-amber-200/90">
                        {projLine}
                      </p>
                    )}
                    {liveFlips.get(matchupId) && (
                      <p
                        className="mt-2 rounded-md bg-amber-500/15 px-2 py-1 text-center text-[10px] font-medium leading-snug text-amber-100"
                        role="status"
                      >
                        {liveFlips.get(matchupId)}
                      </p>
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      ))}

      {detailPair?.away && (
        <MatchupDetailSheet
          open={detailId !== null}
          onClose={() => setDetailId(null)}
          left={detailPair.home}
          right={detailPair.away}
          teams={teams}
          rosterPositions={league.roster_positions}
          players={players}
          projections={projections}
          showProjections={showProjections}
        />
      )}
    </div>
  )
}
