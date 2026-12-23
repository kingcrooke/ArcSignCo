import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { PlayoffBoards } from '../lib/matchupBoard'
import type {
  NflState,
  PlayersMap,
  SleeperBracketMatch,
  SleeperLeague,
  SleeperMatchup,
  TeamInfo,
} from '../lib/types'
import { RecapsPanel } from './RecapsPanel'

const dir = dirname(fileURLToPath(import.meta.url))

function load<T>(name: string): T {
  return JSON.parse(
    readFileSync(join(dir, '../test/fixtures', name), 'utf-8'),
  ) as T
}

function box(rosterId: number, matchupId: number): SleeperMatchup {
  return {
    roster_id: rosterId,
    matchup_id: matchupId,
    points: rosterId,
    starters: ['p1'],
    starters_points: [rosterId],
    players_points: { p1: rosterId },
    players: ['p1'],
  }
}

const names: Record<number, string> = {
  1: 'Danny',
  2: 'Mauricio',
  3: 'Narking',
  4: 'Kayser',
  5: 'Eric',
  6: 'Hady',
  7: 'Steven',
  8: 'Crooke',
  9: 'Manny',
  10: 'Jamil',
  11: 'Frankie',
  12: 'Matt',
}

function team(rosterId: number): TeamInfo {
  return {
    rosterId,
    userId: '',
    displayName: names[rosterId] ?? '',
    teamName: names[rosterId] ?? `Team ${rosterId}`,
    avatarUrl: null,
    avatarThumbUrl: null,
  }
}

const players: PlayersMap = {
  p1: {
    first_name: 'Pat',
    last_name: 'Player',
    full_name: 'Pat Player',
    position: 'QB',
    team: 'KC',
  },
}

const league = {
  league_id: '1',
  name: 'GWB',
  season: '2026',
  status: 'in_season',
  settings: {
    leg: 15,
    last_scored_leg: 14,
    playoff_week_start: 15,
    playoff_teams: 6,
  },
  roster_positions: ['QB', 'BN'],
  scoring_settings: {},
} as SleeperLeague

const nflState = {
  week: 15,
  season: '2026',
  season_type: 'regular',
  display_week: 15,
  league_season: '2026',
  season_has_scores: true,
} as NflState

describe('RecapsPanel Week 15 byes', () => {
  it('lists bye teams under the winners and consolation headings', () => {
    const boards: PlayoffBoards = {
      playoffWeekStart: 15,
      winnersBracket: load<SleeperBracketMatch[]>('winners_bracket.json'),
      losersBracket: load<SleeperBracketMatch[]>('losers_bracket.json'),
    }
    const matchups: SleeperMatchup[] = [
      box(1, 1),
      box(8, 1),
      box(3, 2),
      box(7, 2),
      box(6, 3),
      box(9, 3),
      box(2, 4),
      box(5, 4),
      box(4, 5),
      box(11, 5),
      box(10, 6),
      box(12, 6),
    ]
    render(
      <RecapsPanel
        recaps={[]}
        week={15}
        hasScores
        isLive
        weekMatchups={matchups}
        playersLoading={false}
        league={league}
        nflState={nflState}
        teams={new Map(Object.keys(names).map((id) => [Number(id), team(Number(id))]))}
        players={players}
        matchupsByWeek={new Map([[15, matchups]])}
        recapsTabActive={false}
        playoffBoards={boards}
      />,
    )

    const winners = document.querySelector('[data-bracket="recap-winners-bracket"]')
    const consolation = document.querySelector(
      '[data-bracket="recap-consolation-bracket"]',
    )
    expect(screen.getByRole('heading', { name: 'Winners bracket' })).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'Consolation bracket' })).toBeTruthy()

    const winnersText = winners?.textContent ?? ''
    const consolationText = consolation?.textContent ?? ''
    expect(winnersText).toContain('Manny')
    expect(winnersText).toContain('Mauricio')
    expect(winnersText).toContain('Matt')
    expect(winnersText).toContain('Eric')
    expect(winnersText).toMatch(/Hady[\s\S]*Bye/)
    expect(winnersText).toMatch(/Steven[\s\S]*Bye/)
    expect(winnersText).not.toContain('Kayser')
    expect(winnersText).not.toContain('Frankie')

    expect(consolationText).toContain('Danny')
    expect(consolationText).toContain('Narking')
    expect(consolationText).toContain('Crooke')
    expect(consolationText).toContain('Jamil')
    expect(consolationText).toMatch(/Kayser[\s\S]*Bye/)
    expect(consolationText).toMatch(/Frankie[\s\S]*Bye/)
    expect(consolationText).not.toMatch(/advanc/i)
    expect(consolationText).not.toMatch(/winner plays/i)
    expect(consolationText).not.toContain('Hady')
    expect(document.body.textContent).not.toContain('Hadi')
  })
})
