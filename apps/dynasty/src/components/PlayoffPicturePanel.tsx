import { teamLabel } from '../lib/matchupBoard'
import {
  playoffPlaceLabel,
  playoffSlotLabel,
  winnerPlaysRoster,
  type PlayoffGame,
  type PlayoffPicture,
} from '../lib/playoffPicture'
import { recordLabel } from '../lib/standings'
import type { StandingRow, TeamInfo } from '../lib/types'
import { TeamAvatar } from './TeamAvatar'

function SidePhrase({
  rosterId,
  teams,
  standings,
  showSeed,
}: {
  rosterId: number
  teams: Map<number, TeamInfo>
  standings: StandingRow[]
  showSeed: boolean
}) {
  const team = teams.get(rosterId)
  const row = standings.find((s) => s.rosterId === rosterId)
  const name = teamLabel(rosterId, teams)
  const teamName = team?.teamName ?? `Team ${rosterId}`
  const record = row ? recordLabel(row) : ''
  const seed = showSeed && row ? `#${row.rank} ` : ''
  const sameName =
    name.trim().toLowerCase() === teamName.trim().toLowerCase()
  return (
  <>
    {seed}
    {name}
    {!sameName ? ` (${teamName})` : null}
    {record ? (
      <span className="whitespace-nowrap tabular-nums"> {record}</span>
    ) : null}
  </>
  )
}

function displayOrder(game: PlayoffGame): [number | null, number | null] {
  if (game.t1 == null && game.t2 == null) return [null, null]
  if (game.t1 == null || game.t2 == null) return [game.t1, game.t2]
  if (game.bracket !== 'winners') return [game.t1, game.t2]
  if (game.seed1 == null || game.seed2 == null || game.seed1 <= game.seed2) {
    return [game.t1, game.t2]
  }
  return [game.t2, game.t1]
}

function scoreFor(game: PlayoffGame, rosterId: number): number | undefined {
  if (rosterId === game.t1) return game.score1
  if (rosterId === game.t2) return game.score2
  return undefined
}

function SideLine({
  rosterId,
  slotText,
  teams,
  standings,
  showSeed,
  score,
}: {
  rosterId: number | null
  slotText?: string
  teams: Map<number, TeamInfo>
  standings: StandingRow[]
  showSeed: boolean
  score?: number
}) {
  if (rosterId == null) {
    return (
      <p className="min-w-0 text-sm font-medium leading-snug text-[var(--dyn-muted)]">
        {slotText ?? 'TBD'}
      </p>
    )
  }
  const team = teams.get(rosterId)
  return (
    <div className="flex items-center gap-3">
      <TeamAvatar team={team} size="sm" />
      <p className="min-w-0 text-sm font-medium leading-snug">
        <SidePhrase
          rosterId={rosterId}
          teams={teams}
          standings={standings}
          showSeed={showSeed}
        />
        {score != null ? (
          <span className="ml-2 tabular-nums text-[var(--dyn-accent)]">
            {score.toFixed(2)}
          </span>
        ) : null}
      </p>
    </div>
  )
}

function ByeRow({
  rosterId,
  teams,
  standings,
  showSeed,
}: {
  rosterId: number
  teams: Map<number, TeamInfo>
  standings: StandingRow[]
  showSeed: boolean
}) {
  return (
    <li className="flex items-center gap-3 rounded-xl border border-[var(--dyn-border)] bg-[var(--dyn-surface)] px-4 py-3">
      <TeamAvatar team={teams.get(rosterId)} size="sm" />
      <p className="min-w-0 text-sm font-medium leading-snug">
        Bye:{' '}
        <SidePhrase
          rosterId={rosterId}
          teams={teams}
          standings={standings}
          showSeed={showSeed}
        />
      </p>
    </li>
  )
}

function GameRow({
  game,
  picture,
  teams,
  standings,
  showSeed,
  showNext,
}: {
  game: PlayoffGame
  picture: PlayoffPicture
  teams: Map<number, TeamInfo>
  standings: StandingRow[]
  showSeed: boolean
  showNext: boolean
}) {
  let leftId: number | null = game.t1
  let rightId: number | null = game.t2
  let leftFrom = game.t1From
  let rightFrom = game.t2From
  if (leftId != null && rightId != null) {
    const ordered = displayOrder(game) as [number, number]
    leftId = ordered[0]
    rightId = ordered[1]
    if (ordered[0] !== game.t1) {
      leftFrom = game.t2From
      rightFrom = game.t1From
    }
  }
  const leftSlot =
    leftId == null ? playoffSlotLabel(leftFrom, game.bracket) : undefined
  const rightSlot =
    rightId == null ? playoffSlotLabel(rightFrom, game.bracket) : undefined
  const leftScore = leftId != null ? scoreFor(game, leftId) : undefined
  const rightScore = rightId != null ? scoreFor(game, rightId) : undefined
  const next = showNext ? winnerPlaysRoster(game, picture.games) : null
  const nextName = next ? teamLabel(next.rosterId, teams) : ''
  const nextRow = next
    ? standings.find((s) => s.rosterId === next.rosterId)
    : undefined
  const nextSeed = nextRow ? `#${nextRow.rank} ` : ''
  const winnerName =
    game.winner != null ? teamLabel(game.winner, teams) : null
  const placeLabel = playoffPlaceLabel(game.place, game.bracket)

  if (leftId == null && rightId == null && !game.t1From && !game.t2From) {
    return null
  }

  return (
    <li className="rounded-xl border border-[var(--dyn-border)] bg-[var(--dyn-surface)] px-4 py-3">
      {placeLabel && (
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-[var(--dyn-accent)]">
          {placeLabel}
        </p>
      )}
      <SideLine
        rosterId={leftId}
        slotText={leftSlot}
        teams={teams}
        standings={standings}
        showSeed={showSeed}
        score={leftScore}
      />
      <p className="my-2 text-center text-[10px] font-semibold uppercase tracking-widest text-[var(--dyn-muted)]">
        vs
      </p>
      <SideLine
        rosterId={rightId}
        slotText={rightSlot}
        teams={teams}
        standings={standings}
        showSeed={showSeed}
        score={rightScore}
      />
      {winnerName && (
        <p className="mt-2 text-xs text-[var(--dyn-text)]">
          Winner: {winnerName}
        </p>
      )}
      {next && (
        <p className="mt-2 text-xs text-[var(--dyn-muted)]">
          winner plays {nextSeed}
          {nextName} in Week {next.week}
        </p>
      )}
    </li>
  )
}

function BracketSection({
  id,
  heading,
  games,
  byes,
  picture,
  teams,
  standings,
  showSeed,
  showNext,
}: {
  id: string
  heading: string
  games: PlayoffGame[]
  byes: PlayoffPicture['byes']
  picture: PlayoffPicture
  teams: Map<number, TeamInfo>
  standings: StandingRow[]
  showSeed: boolean
  showNext: boolean
}) {
  return (
    <section aria-labelledby={id} data-bracket={id}>
      <h4
        id={id}
        className="mb-3 text-sm font-semibold uppercase tracking-wide text-[var(--dyn-accent)]"
      >
        {heading}
      </h4>
      <ul className="space-y-3">
        {byes.map((bye) => (
          <ByeRow
            key={`${id}-bye-${bye.rosterId}`}
            rosterId={bye.rosterId}
            teams={teams}
            standings={standings}
            showSeed={showSeed}
          />
        ))}
        {games.map((game) => (
          <GameRow
            key={`${id}-m${game.match}-r${game.round}`}
            game={game}
            picture={picture}
            teams={teams}
            standings={standings}
            showSeed={showSeed}
            showNext={showNext}
          />
        ))}
      </ul>
    </section>
  )
}

function LaterRounds({
  bracket,
  picture,
  teams,
  standings,
}: {
  bracket: 'winners' | 'losers'
  picture: PlayoffPicture
  teams: Map<number, TeamInfo>
  standings: StandingRow[]
}) {
  const games = picture.games
    .filter((g) => g.bracket === bracket && g.round > 1)
    .sort((a, b) => a.round - b.round || a.match - b.match)
  if (!games.length) return null

  const rounds = [...new Set(games.map((g) => g.round))].sort((a, b) => a - b)
  const bracketLabel = bracket === 'winners' ? 'Winners' : 'Consolation'

  return (
    <div className="space-y-5">
      <h4 className="text-sm font-semibold uppercase tracking-wide text-[var(--dyn-accent)]">
        {bracketLabel} bracket — later rounds
      </h4>
      {rounds.map((round) => {
        const roundGames = games.filter((g) => g.round === round)
        const week = roundGames[0]?.week ?? picture.playoffWeekStart + round - 1
        return (
          <div key={`${bracket}-r${round}`}>
            <p className="mb-2 text-xs font-semibold text-[var(--dyn-muted)]">
              Round {round} · Week {week}
            </p>
            <ul className="space-y-3">
              {roundGames.map((game) => (
                <GameRow
                  key={`${bracket}-r${round}-m${game.match}`}
                  game={game}
                  picture={picture}
                  teams={teams}
                  standings={standings}
                  showSeed={bracket === 'winners'}
                  showNext={false}
                />
              ))}
            </ul>
          </div>
        )
      })}
    </div>
  )
}

export function PlayoffPicturePanel({
  picture,
  teams,
  standings,
}: {
  picture: PlayoffPicture
  teams: Map<number, TeamInfo>
  standings: StandingRow[]
}) {
  const week = picture.playoffWeekStart
  const lockedAfter = Math.max(1, week - 1)
  const winnersGames = picture.games.filter(
    (g) => g.bracket === 'winners' && g.round === 1,
  )
  const consolationGames = picture.games.filter(
    (g) => g.bracket === 'losers' && g.round === 1,
  )
  const winnersByes = picture.byes.filter((b) => b.bracket === 'winners')
  const consolationByes = picture.byes.filter((b) => b.bracket === 'losers')

  return (
    <div className="mt-8 space-y-6" id="playoff-picture-panel">
      <div>
        <h3 className="text-base font-semibold">Playoff picture</h3>
        <p className="mt-1 text-xs text-[var(--dyn-muted)]">
          Seeds locked after Week {lockedAfter}
        </p>
      </div>

      <BracketSection
        id="winners-bracket"
        heading={`Winners bracket — Week ${week}`}
        games={winnersGames}
        byes={winnersByes}
        picture={picture}
        teams={teams}
        standings={standings}
        showSeed
        showNext
      />

      <BracketSection
        id="consolation-bracket"
        heading={`Consolation bracket — Week ${week}`}
        games={consolationGames}
        byes={consolationByes}
        picture={picture}
        teams={teams}
        standings={standings}
        showSeed={false}
        showNext={false}
      />

      <div className="space-y-6 border-t border-[var(--dyn-border)] pt-6">
        <h3 className="text-base font-semibold">Playoff bracket</h3>
        <LaterRounds
          bracket="winners"
          picture={picture}
          teams={teams}
          standings={standings}
        />
        <LaterRounds
          bracket="losers"
          picture={picture}
          teams={teams}
          standings={standings}
        />
      </div>

      <p className="text-sm text-[var(--dyn-muted)]">
        Consolation winner picks a 7–12 draft slot; last place in the consolation
        bracket is Sacko.
      </p>
    </div>
  )
}