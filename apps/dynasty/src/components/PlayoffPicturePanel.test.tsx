import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { buildPlayoffPicture } from '../lib/playoffPicture'
import { computeStandingsThroughWeek } from '../lib/standings'
import { buildTeamMap } from '../lib/teams'
import type {
  SleeperBracketMatch,
  SleeperMatchup,
  SleeperRoster,
  SleeperUser,
} from '../lib/types'
import { PlayoffPicturePanel } from './PlayoffPicturePanel'

const dir = dirname(fileURLToPath(import.meta.url))
const fixtures = join(dir, '../test/fixtures')

function load<T>(name: string): T {
  return JSON.parse(readFileSync(join(fixtures, name), 'utf-8')) as T
}

describe('PlayoffPicturePanel', () => {
  const users = load<SleeperUser[]>('users.json')
  const rosters = load<SleeperRoster[]>('rosters.json')
  const teams = buildTeamMap(users, rosters)
  const matchupsByWeek = new Map([
    [15, load<SleeperMatchup[]>('matchups-3.json')],
  ])
  const standings = computeStandingsThroughWeek(matchupsByWeek, teams, 14)
  const picture = buildPlayoffPicture({
    winnersBracket: load<SleeperBracketMatch[]>('winners_bracket.json'),
    losersBracket: load<SleeperBracketMatch[]>('losers_bracket.json'),
    standings,
    teams,
    playoffWeekStart: 15,
    matchupsByWeek,
  })

  it('renders winners and consolation round-one sections', () => {
    render(
      <PlayoffPicturePanel
        picture={picture}
        teams={teams}
        standings={standings}
      />,
    )
    expect(screen.getByText('Playoff picture')).toBeTruthy()
    expect(screen.getByText('Winners bracket — Week 15')).toBeTruthy()
    expect(screen.getByText('Consolation bracket — Week 15')).toBeTruthy()
    expect(screen.getByText('Playoff bracket')).toBeTruthy()
    const winners = document.querySelector('[data-bracket="winners-bracket"]')
    expect(winners).toBeTruthy()
  })

  it('does not repeat identical display and team names in parentheses', () => {
    const { container } = render(
      <PlayoffPicturePanel
        picture={picture}
        teams={teams}
        standings={standings}
      />,
    )
    const text = container.textContent ?? ''
    expect(text).not.toMatch(/ramonguaraguao\s*\(ramonguaraguao\)/i)
  })
})