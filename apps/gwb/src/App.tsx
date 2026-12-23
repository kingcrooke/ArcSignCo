import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { BestGamesScope } from './components/BestGamesWeekScope'
import { CommissionerRecapsPanel } from './components/CommissionerRecapsPanel'
import { FrankieZonePanel } from './components/FrankieZonePanel'
import { GwbFooter } from './components/GwbFooter'
import { WaiverPanel } from './components/WaiverPanel'
import { RecapsPanel } from './components/RecapsPanel'
import { MulligansPanel } from './components/MulligansPanel'
import { SoundToggle } from './components/SoundToggle'
import { WeekGraphicsPanel } from './components/WeekGraphicsPanel'
import { StandingsPanel } from './components/StandingsPanel'
import { BestGamesPanel } from './components/BestGamesPanel'
import { LiveScoreboardPanel } from './components/LiveScoreboardPanel'
import { TradeLogPanel } from './components/TradeLogPanel'
import { WeeklyAwardsPanel } from './components/WeeklyAwardsPanel'
import { PlayoffOddsPanel } from './components/PlayoffOddsPanel'
import { PlayoffPicturePanel } from './components/PlayoffPicturePanel'
import { PowerRankingsPanel } from './components/PowerRankingsPanel'
import { ManagerPanel } from './components/ManagerPanel'
import { WeekPicker } from './components/WeekPicker'
import { LEAGUE_NAME } from './lib/constants'
import {
  buildScheduleByWeek,
  computeFrankieZoneView,
  zoneTabLabel,
} from './lib/frankieZone'
import { weekHasMatchups } from './lib/recaps'
import { MULLIGAN_LEDGER_ENTRIES } from './lib/mulligans'
import type { GraphicsSectionKind } from './lib/weekGraphics'
import {
  cumulativeDeferralNote,
  defaultBestGamesWeek,
  lastCompletedWeek,
  regularSeasonRecordThroughWeek,
} from './lib/weeks'
import { useLeagueData } from './hooks/useLeagueData'
import { useSound } from './hooks/useSound'
import { GoatCounterVisitor } from './components/GoatCounterVisitor'
import { trackGwbTab } from './lib/goatcounter'
import { type AppTab } from './hooks/useUrlState'
import type { PlayoffBoards } from './lib/matchupBoard'
import { workflowForTab } from './lib/workflowTheme'

const BASE_TABS: { id: AppTab; label: string }[] = [
  { id: 'standings', label: 'Standings' },
  { id: 'powerrankings', label: 'Power Rankings' },
  { id: 'live', label: 'Live' },
  { id: 'gallery', label: 'Graphics' },
  { id: 'recaps', label: 'Recaps' },
  { id: 'mulligans', label: 'Mulligans' },
  { id: 'frankie', label: 'Frankie Zone' },
  { id: 'waiver', label: 'Waiver Wire Champion' },
  { id: 'bestgames', label: 'Best Games' },
  { id: 'trades', label: 'Trades' },
  { id: 'awards', label: 'Awards' },
  { id: 'managers', label: 'Managers' },
]

const TAB_IDS: AppTab[] = [
  'standings',
  'powerrankings',
  'live',
  'gallery',
  'recaps',
  'mulligans',
  'frankie',
  'waiver',
  'bestgames',
  'trades',
  'awards',
  'managers',
]

export default function App() {
  const { state, error, data, refresh } = useLeagueData()
  const [tab, setTab] = useState<AppTab>('standings')
  const [slideParam, setSlideParam] = useState<string | null>(null)
  const [recapFocusId, setRecapFocusId] = useState<string | null>(null)
  const sound = useSound()
  const [deckKind, setDeckKind] = useState<GraphicsSectionKind | null>(null)
  const [bestGamesScope, setBestGamesScope] = useState<BestGamesScope | null>(
    null,
  )
  const [managerRosterId, setManagerRosterId] = useState(1)
  const playoffBoards = useMemo<PlayoffBoards | null>(() => {
    if (!data) return null
    return {
      playoffWeekStart: data.league.settings.playoff_week_start ?? 15,
      winnersBracket: data.winnersBracket,
      losersBracket: data.losersBracket,
    }
  }, [data])

  const navRef = useRef<HTMLElement>(null)
  const didInitialTabScroll = useRef(false)
  const skipGoatcounterTab = useRef(true)

  const openRecapFromZone = useCallback(
    (week: number, recapId: string) => {
      if (!data) return
      data.setSelectedWeek(week)
      setRecapFocusId(recapId)
      setSlideParam(null)
      setDeckKind(null)
      setTab('recaps')
    },
    [data],
  )

  const frankieTabLabel = useMemo(() => {
    if (!data) return zoneTabLabel('Frankie')
    const through = regularSeasonRecordThroughWeek(
      lastCompletedWeek(data.league, data.nflState),
      data.league.settings.playoff_week_start ?? 15,
    )
    const view = computeFrankieZoneView({
      teams: data.teams,
      matchupsByWeek: data.matchupsByWeek,
      scheduleByWeek: buildScheduleByWeek(data.matchupsByWeek),
      completedThroughWeek: through,
      selectedWeek: data.selectedWeek,
      weekInProgress: data.isSelectedWeekLive,
      players: data.players,
      nflWeekGames: null,
    })
    return view.tabLabel
  }, [data])

  const tabs = useMemo(
    () =>
      BASE_TABS.map((t) =>
        t.id === 'frankie' ? { ...t, label: frankieTabLabel } : t,
      ),
    [frankieTabLabel],
  )

  const maxWeek = Math.max(
    data?.nflState.week ?? 18,
    data?.league.settings.last_scored_leg ?? 18,
  )

  const effectiveBestGamesScope: BestGamesScope =
    bestGamesScope ??
    (data ? defaultBestGamesWeek(data.league, data.nflState) : 1)

  useEffect(() => {
    if (!data) return
    const params = new URLSearchParams(window.location.search)
    const w = params.get('week')
    const t = params.get('tab') as AppTab | null
    const slide = params.get('slide')
    const bestDefault = defaultBestGamesWeek(data.league, data.nflState)
    if (t === 'bestgames') {
      if (w === 'all') setBestGamesScope('all')
      else if (w) {
        const n = Number.parseInt(w, 10)
        setBestGamesScope(!Number.isNaN(n) ? n : bestDefault)
      } else {
        setBestGamesScope(bestDefault)
      }
    } else {
      if (bestGamesScope === null) {
        setBestGamesScope(bestDefault)
      }
      if (w) {
        const n = Number.parseInt(w, 10)
        if (!Number.isNaN(n)) data.setSelectedWeek(n)
      }
    }
    if (t && TAB_IDS.includes(t)) setTab(t)
    const mgr = params.get('manager')
    if (mgr) {
      const id = Number.parseInt(mgr, 10)
      if (!Number.isNaN(id)) setManagerRosterId(id)
    }
    if (slide) setSlideParam(slide)
    // eslint-disable-next-line react-hooks/exhaustive-deps -- hydrate once when data loads
  }, [data?.league.league_id])

  useEffect(() => {
    if (!data) return
    const params = new URLSearchParams()
    if (tab === 'bestgames') {
      params.set(
        'week',
        effectiveBestGamesScope === 'all'
          ? 'all'
          : String(effectiveBestGamesScope),
      )
    } else {
      params.set('week', String(data.selectedWeek))
    }
    params.set('tab', tab)
    if (slideParam) params.set('slide', slideParam)
    if (tab === 'managers') params.set('manager', String(managerRosterId))
    const qs = params.toString()
    window.history.replaceState(
      null,
      '',
      `${window.location.pathname}?${qs}`,
    )
  }, [
    data?.selectedWeek,
    tab,
    slideParam,
    data,
    effectiveBestGamesScope,
    managerRosterId,
  ])

  const scrollActiveTabIntoView = useCallback((behavior: ScrollBehavior) => {
    const nav = navRef.current
    if (!nav) return
    nav
      .querySelector<HTMLElement>('.gwb-section-tab--active')
      ?.scrollIntoView({ inline: 'nearest', block: 'nearest', behavior })
  }, [])

  useEffect(() => {
    if (state !== 'ready' || !data) return
    const behavior = didInitialTabScroll.current ? 'smooth' : 'instant'
    didInitialTabScroll.current = true
    requestAnimationFrame(() => scrollActiveTabIntoView(behavior))
  }, [tab, state, data, scrollActiveTabIntoView])

  useEffect(() => {
    if (skipGoatcounterTab.current) {
      skipGoatcounterTab.current = false
      return
    }
    trackGwbTab(tab)
  }, [tab])

  useEffect(() => {
    if (
      tab === 'recaps' ||
      tab === 'waiver' ||
      tab === 'live' ||
      tab === 'bestgames' ||
      tab === 'trades' ||
      tab === 'managers'
    ) {
      data?.ensurePlayers()
    }
    if (tab === 'trades' || tab === 'managers') {
      data?.ensureTradeHistory()
    }
  }, [tab, data])

  useEffect(() => {
    if (!sound.armed) return
    if (tab === 'gallery' && deckKind) {
      sound.setDeckBed(deckKind)
      return
    }
    sound.setTabBed(tab)
  }, [tab, deckKind, sound])

  const onTabChange = (next: AppTab) => {
    sound.playClick()
    setTab(next)
    if (next !== 'gallery' && next !== 'frankie') setSlideParam(null)
    if (next !== 'gallery') setDeckKind(null)
    if (next === 'bestgames' && data) {
      const w = new URLSearchParams(window.location.search).get('week')
      if (w === 'all') setBestGamesScope('all')
      else if (w) {
        const n = Number.parseInt(w, 10)
        if (!Number.isNaN(n)) setBestGamesScope(n)
      } else {
        setBestGamesScope(defaultBestGamesWeek(data.league, data.nflState))
      }
    }
  }

  const onWeekChange = (w: number) => {
    sound.playClick()
    data?.setSelectedWeek(w)
  }

  const frankieSlideId =
    tab === 'frankie' ? slideParam : null

  const gallerySlideId =
    tab === 'gallery' ? slideParam : null

  return (
    <div
      className={`mx-auto flex min-h-dvh w-full min-w-0 flex-col overflow-x-clip px-4 pb-8 pt-6 ${
        tab === 'gallery' || tab === 'waiver' ? 'max-w-6xl' : 'max-w-3xl'
      }`}
      data-active-workflow={state === 'ready' ? tab : undefined}
    >
      <header className="mb-6 flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--gwb-accent)]">
            Command Center
          </p>
          <h1 className="mt-1 font-['Anton'] text-4xl uppercase leading-tight sm:text-5xl">
            {LEAGUE_NAME} League
          </h1>
          <p className="mt-2 text-sm text-[var(--gwb-muted)]">
            REDRAFT · Sleeper public data · Privacy-friendly analytics
          </p>
          <GoatCounterVisitor />
        </div>
        <SoundToggle
          label={sound.label}
          pressed={sound.pressed}
          showTapHint={sound.showTapHint}
          onToggle={() => sound.unlock()}
        />
      </header>

      {state === 'loading' && (
        <div className="flex flex-1 flex-col items-center justify-center gap-3 py-20 text-[var(--gwb-muted)]">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-[var(--gwb-accent)] border-t-transparent" />
          <p>Loading GWB league data…</p>
        </div>
      )}

      {state === 'error' && (
        <div className="rounded-xl border border-red-900/50 bg-red-950/30 p-6 text-center">
          <p className="font-medium text-red-200">Could not load league</p>
          <p className="mt-2 text-sm text-red-300/80">{error}</p>
          <button
            type="button"
            className="mt-4 rounded-lg bg-[var(--gwb-accent)] px-4 py-2 font-semibold text-[#1a1200]"
            onClick={() => refresh()}
          >
            Retry
          </button>
        </div>
      )}

      {state === 'ready' && data && (
        <>
          <div className="mb-4 flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <WeekPicker
              week={data.selectedWeek}
              maxWeek={maxWeek}
              onChange={onWeekChange}
            />
            <p className="text-sm text-[var(--gwb-muted)]">
              Season {data.league.season} · NFL Week {data.nflState.week}
              {data.isSelectedWeekLive && (
                <span className="ml-2 rounded bg-amber-500/20 px-2 py-0.5 text-xs font-semibold uppercase text-amber-300">
                  Live
                </span>
              )}
            </p>
          </div>

          <nav
            ref={navRef}
            className="gwb-section-tabs mb-6 flex w-full min-w-0 gap-1 rounded-xl border border-[var(--gwb-border)] bg-[var(--gwb-surface)] p-1.5"
            aria-label="Sections"
          >
            {tabs.map((t) => {
              const active = tab === t.id
              return (
                <button
                  key={t.id}
                  type="button"
                  data-workflow={t.id}
                  title={workflowForTab(t.id).label}
                  className={
                    active
                      ? 'gwb-section-tab gwb-section-tab--active'
                      : 'gwb-section-tab'
                  }
                  aria-current={active ? 'page' : undefined}
                  onClick={() => onTabChange(t.id)}
                >
                  {t.label}
                </button>
              )
            })}
          </nav>

          {tab === 'live' && (
            <section
              className="gwb-workflow-panel min-w-0 w-full"
              data-workflow="live"
            >
              <h2 className="gwb-workflow-heading mb-3 text-lg font-semibold">
                Week {data.selectedWeek} scoreboard
                {data.isSelectedWeekLive && (
                  <span className="ml-2 text-sm font-normal text-amber-300">
                    LIVE
                  </span>
                )}
              </h2>
              <LiveScoreboardPanel
                week={data.selectedWeek}
                league={data.league}
                nflState={data.nflState}
                teams={data.teams}
                players={data.players}
                playersLoading={data.playersLoading}
                ensurePlayers={data.ensurePlayers}
                initialMatchups={data.matchupsByWeek.get(data.selectedWeek)}
                onMatchupsUpdated={data.updateWeekMatchups}
                isActive={tab === 'live'}
                playoffBoards={playoffBoards}
              />
            </section>
          )}
          {tab === 'standings' && (
            <section
              className="gwb-workflow-panel min-w-0 w-full"
              data-workflow="standings"
            >
              <h2 className="gwb-workflow-heading mb-3 text-lg font-semibold">
                Standings
                <span className="ml-2 text-sm font-normal text-[var(--gwb-muted)]">
                  through Week {data.standingsThroughWeek}
                </span>
              </h2>
              <p className="mb-3 text-xs text-[var(--gwb-muted)]">
                Sorted by wins, then points for (Sleeper-style).
              </p>
              <StandingsPanel
                rows={data.standings}
                deferralNote={data.standingsDeferralNote}
                teams={data.teams}
                playoffTeams={data.league.settings.playoff_teams ?? null}
                matchupsByWeek={data.matchupsByWeek}
                standingsThroughWeek={data.standingsThroughWeek}
                regularSeasonComplete={
                  data.standingsThroughWeek >= data.regularSeasonLastWeek
                }
              />
              {data.standingsThroughWeek >= data.regularSeasonLastWeek ? (
                data.playoffPicture ? (
                  <PlayoffPicturePanel
                    picture={data.playoffPicture}
                    teams={data.teams}
                    standings={data.playoffStandings}
                  />
                ) : (
                  <div className="mt-8">
                    <h3 className="mb-3 text-base font-semibold">
                      Playoff picture
                    </h3>
                    <p className="text-sm text-[var(--gwb-muted)]">
                      Seeds locked after Week {data.regularSeasonLastWeek}. The
                      bracket has not loaded.
                    </p>
                  </div>
                )
              ) : (
                <div className="mt-8">
                  <h3 className="mb-3 text-base font-semibold">Playoff odds</h3>
                  <PlayoffOddsPanel rows={data.playoffOdds} />
                </div>
              )}
            </section>
          )}
          {tab === 'powerrankings' && (
            <section
              className="gwb-workflow-panel min-w-0 w-full"
              data-workflow="powerrankings"
            >
              <h2 className="gwb-workflow-heading mb-3 text-lg font-semibold">
                Power Rankings
                <span className="ml-2 text-sm font-normal text-[var(--gwb-muted)]">
                  through Week {data.powerRankingsThroughWeek}
                </span>
              </h2>
              <PowerRankingsPanel
                rows={data.powerRankings}
                teams={data.teams}
                throughWeek={data.powerRankingsThroughWeek}
              />
            </section>
          )}
          {tab === 'bestgames' && (
            <section
              className="gwb-workflow-panel min-w-0 w-full"
              data-workflow="bestgames"
            >
              <h2 className="gwb-workflow-heading mb-3 text-lg font-semibold">
                Best Games
              </h2>
              <BestGamesPanel
                matchupsByWeek={data.matchupsByWeek}
                league={data.league}
                nflState={data.nflState}
                maxWeek={maxWeek}
                ledger={MULLIGAN_LEDGER_ENTRIES}
                teams={data.teams}
                players={data.players}
                playersLoading={data.playersLoading}
                ensurePlayers={data.ensurePlayers}
                deferralNote={data.standingsDeferralNote}
                scope={effectiveBestGamesScope}
                onScopeChange={(next) => {
                  sound.playClick()
                  setBestGamesScope(next)
                }}
                playoffBoards={playoffBoards}
              />
            </section>
          )}
          {tab === 'gallery' && (
            <section
              className="gwb-workflow-panel min-w-0 w-full"
              data-workflow="gallery"
            >
              <h2 className="gwb-workflow-heading mb-3 text-lg font-semibold">
                Week {data.selectedWeek} graphics
              </h2>
              <WeekGraphicsPanel
                week={data.selectedWeek}
                initialSlideId={gallerySlideId}
                onSlideUrlChange={setSlideParam}
                onDeckKindChange={setDeckKind}
                league={data.league}
                matchups={data.matchupsByWeek.get(data.selectedWeek)}
                players={data.players}
                ensurePlayers={data.ensurePlayers}
                isActive={tab === 'gallery'}
                playoffBoards={playoffBoards}
              />
            </section>
          )}
          {tab === 'recaps' && (
            <section
              className="gwb-workflow-panel min-w-0 w-full space-y-8"
              data-workflow="recaps"
            >
              <div>
                <h2 className="gwb-workflow-heading mb-3 text-lg font-semibold">
                  Commissioner&apos;s recaps
                </h2>
                <CommissionerRecapsPanel
                  week={data.selectedWeek}
                  focusRecapId={recapFocusId}
                  onFocusHandled={() => setRecapFocusId(null)}
                />
              </div>
              <div>
                <h2 className="gwb-workflow-heading mb-3 text-lg font-semibold">
                  Week {data.selectedWeek} matchup recaps
                  {data.isSelectedWeekLive ? ' (live scores)' : ''}
                </h2>
                <RecapsPanel
                  recaps={data.recaps}
                  week={data.selectedWeek}
                  hasScores={weekHasMatchups(
                    data.matchupsByWeek.get(data.selectedWeek),
                  )}
                  isLive={data.isSelectedWeekLive}
                  weekMatchups={data.matchupsByWeek.get(data.selectedWeek)}
                  playersLoading={data.playersLoading}
                  league={data.league}
                  nflState={data.nflState}
                  teams={data.teams}
                  players={data.players}
                  matchupsByWeek={data.matchupsByWeek}
                  onMatchupsUpdated={data.updateWeekMatchups}
                  recapsTabActive={tab === 'recaps'}
                  playoffBoards={playoffBoards}
                />
              </div>
            </section>
          )}
          {tab === 'mulligans' && (
            <section
              className="gwb-workflow-panel min-w-0 w-full"
              data-workflow="mulligans"
            >
              <h2 className="gwb-workflow-heading mb-3 text-lg font-semibold">
                Mulligans
              </h2>
              <MulligansPanel
                rows={data.standings}
                selectedWeek={data.selectedWeek}
                statusThroughWeek={data.mulliganStatusThroughWeek}
                deferralNote={data.mulligansDeferralNote}
                weekMatchups={data.matchupsByWeek.get(data.selectedWeek)}
                onNegativeMulliganOpen={() => sound.playBuzzer()}
              />
            </section>
          )}
          {tab === 'frankie' && (
            <section
              className="gwb-workflow-panel min-w-0 w-full"
              data-workflow="frankie"
            >
              <h2 className="gwb-workflow-heading mb-3 text-lg font-semibold">
                Frankie Zone
                <span className="ml-2 text-sm font-normal text-[var(--gwb-muted)]">
                  through Week {data.standingsThroughWeek}
                </span>
              </h2>
              <FrankieZonePanel
                teams={data.teams}
                matchupsByWeek={data.matchupsByWeek}
                selectedWeek={data.selectedWeek}
                completedThroughWeek={data.standingsThroughWeek}
                weekInProgress={data.isSelectedWeekLive}
                nflState={data.nflState}
                players={data.players}
                ensurePlayers={data.ensurePlayers}
                deferralNote={cumulativeDeferralNote(
                  data.selectedWeek,
                  data.league,
                  data.nflState,
                  'Frankie Zone',
                )}
                playoffWeekStart={data.league.settings.playoff_week_start ?? 15}
                onOpenRecap={openRecapFromZone}
                initialSlideId={frankieSlideId}
                onSlideUrlChange={setSlideParam}
              />
            </section>
          )}
          {tab === 'trades' && (
            <section
              className="gwb-workflow-panel min-w-0 w-full"
              data-workflow="trades"
            >
              <h2 className="gwb-workflow-heading mb-3 text-lg font-semibold">
                Trade log
              </h2>
              <TradeLogPanel
                trades={data.tradeLog}
                priorSeasonsIncluded={data.tradePriorSeasonsIncluded}
                priorSeasonsFailed={data.tradePriorSeasonsFailed}
                playersLoading={
                  data.tradeHistoryLoading ||
                  data.playersLoading ||
                  !data.players
                }
              />
            </section>
          )}
          {tab === 'awards' && (
            <section
              className="gwb-workflow-panel min-w-0 w-full"
              data-workflow="awards"
            >
              <h2 className="gwb-workflow-heading mb-3 text-lg font-semibold">
                Weekly awards
              </h2>
              <WeeklyAwardsPanel weeks={data.weeklyAwards} />
            </section>
          )}
          {tab === 'managers' && (
            <section
              className="gwb-workflow-panel min-w-0 w-full"
              data-workflow="managers"
            >
              <h2 className="gwb-workflow-heading mb-3 text-lg font-semibold">
                Managers
              </h2>
              <p className="mb-4 text-sm text-[var(--gwb-muted)]">
                Profiles, history, trades, and archived rosters — one stop for league lore.
              </p>
              <ManagerPanel
                rosterId={managerRosterId}
                onRosterChange={(id) => {
                  sound.playClick()
                  setManagerRosterId(id)
                }}
                teams={data.teams}
                rosters={data.rosters}
                standings={data.standings}
                trades={data.tradeLog}
                players={data.players}
                statusThroughWeek={data.mulliganStatusThroughWeek}
                leagueSeasonSummaries={data.leagueSeasonSummaries}
                currentSeason={data.league.season}
                tradePriorSeasonsFailed={data.tradePriorSeasonsFailed}
                tradeHistoryLoading={data.tradeHistoryLoading}
              />
            </section>
          )}
          {tab === 'waiver' && (
            <section
              className="gwb-workflow-panel min-w-0 w-full"
              data-workflow="waiver"
            >
              <h2 className="gwb-workflow-heading mb-3 text-lg font-semibold">
                Waiver Wire Champion
                <span className="ml-2 text-sm font-normal text-[var(--gwb-muted)]">
                  through Week {data.standingsThroughWeek}
                </span>
              </h2>
              <WaiverPanel
                board={data.waiverBoard}
                players={data.players}
                deferralNote={data.waiverDeferralNote}
                loadError={data.waiverLoadError}
              />
            </section>
          )}

          <GwbFooter />
        </>
      )}
    </div>
  )
}
