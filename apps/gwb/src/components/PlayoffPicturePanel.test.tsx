import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { buildPlayoffPicture } from '../lib/playoffPicture'
import type { SleeperBracketMatch, StandingRow, TeamInfo } from '../lib/types'
import { PlayoffPicturePanel } from './PlayoffPicturePanel'

const dir = dirname(fileURLToPath(import.meta.url))

function load<T>(name: string): T {
  return JSON.parse(
    readFileSync(join(dir, '../test/fixtures', name), 'utf-8'),
  ) as T
}

function standing(
  rank: number,
  rosterId: number,
  wins: number,
  losses: number,
  teamName: string,
): StandingRow {
  return {
    rank,
    rosterId,
    teamName,
    displayName: teamName,
    wins,
    losses,
    ties: 0,
    pointsFor: 0,
    pointsAgainst: 0,
    streak: '',
  }
}

const standings: StandingRow[] = [
  standing(1, 6, 12, 2, 'El Campeon de la Liga'),
  standing(2, 7, 10, 4, 'Hairy Chest'),
  standing(3, 12, 8, 6, 'Gibbs & Grind'),
  standing(4, 9, 8, 6, 'Mnny'),
  standing(5, 2, 8, 6, 'Los Yajesitos'),
  standing(6, 5, 8, 6, '3.0.4'),
  standing(7, 8, 7, 7, 'Darkseid Jackson'),
  standing(8, 3, 6, 8, 'Put em down Jeanty'),
  standing(9, 1, 5, 9, 'Lambs2Slaughter'),
  standing(10, 10, 4, 10, 'BigBlue'),
  standing(11, 11, 4, 10, 'Feo Pa La Foto'),
  standing(12, 4, 4, 10, 'The Special One'),
]

function team(rosterId: number, teamName: string): TeamInfo {
  return {
    rosterId,
    userId: '',
    displayName: teamName,
    teamName,
    avatarUrl: null,
    avatarThumbUrl: null,
  }
}

const teams = new Map(
  standings.map((row) => [row.rosterId, team(row.rosterId, row.teamName)]),
)

describe('PlayoffPicturePanel', () => {
  const picture = buildPlayoffPicture({
    winnersBracket: load<SleeperBracketMatch[]>('winners_bracket.json'),
    losersBracket: load<SleeperBracketMatch[]>('losers_bracket.json'),
    standings,
    teams,
    playoffWeekStart: 15,
  })

  it('shows locked seeds, byes, and winners next-round opponents', () => {
    render(
      <PlayoffPicturePanel
        picture={picture}
        teams={teams}
        standings={standings}
      />,
    )
    expect(screen.getByRole('heading', { name: 'Playoff picture' })).toBeTruthy()
    expect(screen.getByText('Seeds locked after Week 14')).toBeTruthy()
    const winners = document.querySelector('[data-bracket="winners-bracket"]')
    const consolation = document.querySelector(
      '[data-bracket="consolation-bracket"]',
    )
    expect(winners?.textContent).toContain('Winners bracket — Week 15')
    expect(winners?.textContent).toContain(
      'Bye: #1 Hady (El Campeon de la Liga) 12-2',
    )
    expect(winners?.textContent).toContain('Bye: #2 Steven (Hairy Chest) 10-4')
    expect(winners?.textContent).toContain('#4 Manny (Mnny) 8-6')
    expect(winners?.textContent).toContain('#5 Mauricio (Los Yajesitos) 8-6')
    expect(winners?.textContent).toContain('#3 Matt (Gibbs & Grind) 8-6')
    expect(winners?.textContent).toContain('#6 Eric (3.0.4) 8-6')
    expect(winners?.textContent).toContain('winner plays #1 Hady in Week 16')
    expect(winners?.textContent).toContain('winner plays #2 Steven in Week 16')

    expect(consolation?.textContent).toContain('Consolation bracket — Week 15')
    expect(consolation?.textContent).toContain(
      'Bye: Kayser (The Special One) 4-10',
    )
    expect(consolation?.textContent).toContain(
      'Bye: Frankie (Feo Pa La Foto) 4-10',
    )
    expect(consolation?.textContent).toContain('Danny (Lambs2Slaughter) 5-9')
    expect(consolation?.textContent).toContain(
      'Narking (Put em down Jeanty) 6-8',
    )
    expect(consolation?.textContent).toContain('Crooke (Darkseid Jackson) 7-7')
    expect(consolation?.textContent).toContain('Jamil (BigBlue) 4-10')
    expect(consolation?.textContent ?? '').not.toMatch(/^Winner:/m)
    expect(consolation?.textContent ?? '').not.toMatch(/winner plays/i)
    expect(document.body.textContent).not.toContain('Hadi')
    expect(
      screen.getByText(
        /Consolation winner picks a 7–12 draft slot/,
      ),
    ).toBeTruthy()
    expect(screen.getByRole('heading', { name: 'Playoff bracket' })).toBeTruthy()
    expect(document.getElementById('playoff-bracket-panel')?.textContent).toContain(
      'Winners bracket — later rounds',
    )
    expect(document.body.textContent).toContain('Winner of M')
    expect(document.body.textContent).toContain(
      'Advances in Sacko bracket (M1)',
    )
    expect(document.body.textContent).toContain('Higher score from M1')
  })

  it('shows Sacko advancer and higher score for completed toilet-bowl R1', () => {
    const withResults = buildPlayoffPicture({
      winnersBracket: load<SleeperBracketMatch[]>('winners_bracket.json'),
      losersBracket: load<SleeperBracketMatch[]>('losers_bracket.json').map(
        (row) => {
          if (row.r === 1 && row.m === 1) return { ...row, w: 1, l: 3 }
          if (row.r === 1 && row.m === 2) return { ...row, w: 8, l: 10 }
          return row
        },
      ),
      standings,
      teams,
      playoffWeekStart: 15,
      matchupsByWeek: new Map([
        [
          15,
          [
            { roster_id: 1, matchup_id: 1, points: 112.59 },
            { roster_id: 3, matchup_id: 1, points: 126.71 },
            { roster_id: 8, matchup_id: 2, points: 119.85 },
            { roster_id: 10, matchup_id: 2, points: 157.71 },
          ],
        ],
      ]),
    })
    render(
      <PlayoffPicturePanel
        picture={withResults}
        teams={teams}
        standings={standings}
      />,
    )
    const consolation = document.querySelector(
      '[data-bracket="consolation-bracket"]',
    )
    expect(consolation?.textContent).toContain('Advances in Sacko bracket: Danny')
    expect(consolation?.textContent).toContain('Higher score: Narking (126.71)')
    expect(consolation?.textContent).toContain('Advances in Sacko bracket: Crooke')
    expect(consolation?.textContent).toContain('Higher score: Jamil (157.71)')
    expect(consolation?.textContent).not.toMatch(/Winner: Danny/)
    expect(consolation?.textContent).not.toMatch(/Winner: Crooke/)
  })

  it('shows toilet-bowl placement badges in consolation later rounds', () => {
    render(
      <PlayoffPicturePanel
        picture={picture}
        teams={teams}
        standings={standings}
      />,
    )
    const later = document.querySelector('[data-bracket="losers-later"]')
    expect(later?.textContent).toContain('7th place')
    expect(later?.textContent).toContain('Sacko Bowl')
    expect(later?.textContent).toContain('9th place')
    const winnersLater = document.querySelector('[data-bracket="winners-later"]')
    expect(winnersLater?.textContent).toContain('5th place')
    expect(winnersLater?.textContent).toContain('Championship')
    expect(winnersLater?.textContent).toContain('3rd place')
  })
})
