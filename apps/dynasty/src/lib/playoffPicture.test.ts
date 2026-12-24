import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import {
  buildPlayoffPicture,
  playoffPlaceLabel,
  winnerPlaysRoster,
} from './playoffPicture'
import { computeStandingsThroughWeek } from './standings'
import { buildTeamMap } from './teams'
import type {
  SleeperBracketMatch,
  SleeperMatchup,
  SleeperRoster,
  SleeperUser,
} from './types'

const dir = dirname(fileURLToPath(import.meta.url))
const fixtures = join(dir, '../test/fixtures')

function load<T>(name: string): T {
  return JSON.parse(readFileSync(join(fixtures, name), 'utf-8')) as T
}

describe('buildPlayoffPicture', () => {
  const winners = load<SleeperBracketMatch[]>('winners_bracket.json')
  const losers = load<SleeperBracketMatch[]>('losers_bracket.json')
  const users = load<SleeperUser[]>('users.json')
  const rosters = load<SleeperRoster[]>('rosters.json')
  const teams = buildTeamMap(users, rosters)
  const matchupsByWeek = new Map([
    [15, load<SleeperMatchup[]>('matchups-3.json')],
  ])
  const standings = computeStandingsThroughWeek(matchupsByWeek, teams, 14)

  const picture = buildPlayoffPicture({
    winnersBracket: winners,
    losersBracket: losers,
    standings,
    teams,
    playoffWeekStart: 15,
    matchupsByWeek,
  })

  it('collects round-1 winners games with seeds and byes', () => {
    const round1 = picture.games.filter(
      (g) => g.bracket === 'winners' && g.round === 1,
    )
    expect(round1.length).toBeGreaterThan(0)
    expect(picture.byes.filter((b) => b.bracket === 'winners').length).toBe(2)
  })

  it('names the winners-bracket next opponent only', () => {
    const m1 = picture.games.find(
      (g) => g.bracket === 'winners' && g.match === 1,
    )!
    const final = picture.games.find(
      (g) => g.bracket === 'winners' && g.place === 1,
    )!
    expect(winnerPlaysRoster(m1, picture.games)?.week).toBe(16)
    expect(final.week).toBe(17)
    expect(final.t1).toBeNull()
    expect(final.t1From).toEqual({ w: 3 })
  })

  it('attaches final scores when the bracket game has a winner', () => {
    const played = winners.map((row) =>
      row.m === 1 && row.r === 1 ? { ...row, w: 9, l: 2 } : row,
    )
    const matchups = new Map<number, SleeperMatchup[]>([
      [
        15,
        [
          {
            roster_id: 9,
            matchup_id: 3,
            points: 140.2,
            starters: [],
            starters_points: [],
            players_points: {},
          },
          {
            roster_id: 2,
            matchup_id: 4,
            points: 121.5,
            starters: [],
            starters_points: [],
            players_points: {},
          },
        ],
      ],
    ])
    const scored = buildPlayoffPicture({
      winnersBracket: played,
      losersBracket: losers,
      standings,
      teams,
      playoffWeekStart: 15,
      matchupsByWeek: matchups,
    })
    const m1 = scored.games.find(
      (g) => g.bracket === 'winners' && g.match === 1,
    )!
    expect(m1.winner).toBe(9)
    expect(m1.loser).toBe(2)
    expect(m1.score1).toBe(140.2)
    expect(m1.score2).toBe(121.5)
  })
})

describe('playoffPlaceLabel', () => {
  it('uses championship labels for winners and consolation labels for losers', () => {
    expect(playoffPlaceLabel(1, 'winners')).toBe('Championship')
    expect(playoffPlaceLabel(3, 'winners')).toBe('3rd place')
    expect(playoffPlaceLabel(1, 'losers')).toBe('Consolation final')
    expect(playoffPlaceLabel(3, 'losers')).toBe('Consolation 3rd')
    expect(playoffPlaceLabel(5, 'losers')).toBe('Consolation 5th')
  })
})