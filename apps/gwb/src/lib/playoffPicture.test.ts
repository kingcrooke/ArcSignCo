import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import {
  buildPlayoffPicture,
  playoffGamePlaceLabel,
  playoffMatchHigherScorer,
  playoffPlaceLabel,
  playoffSlotLabel,
  winnerPlaysRoster,
} from './playoffPicture'
import type {
  SleeperBracketMatch,
  SleeperMatchup,
  StandingRow,
  TeamInfo,
} from './types'

const dir = dirname(fileURLToPath(import.meta.url))
const fixtures = join(dir, '../test/fixtures')

function load<T>(name: string): T {
  return JSON.parse(readFileSync(join(fixtures, name), 'utf-8')) as T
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

const teams = new Map(standings.map((row) => [row.rosterId, team(row.rosterId, row.teamName)]))

describe('buildPlayoffPicture', () => {
  const winners = load<SleeperBracketMatch[]>('winners_bracket.json')
  const losers = load<SleeperBracketMatch[]>('losers_bracket.json')
  const picture = buildPlayoffPicture({
    winnersBracket: winners,
    losersBracket: losers,
    standings,
    teams,
    playoffWeekStart: 15,
  })

  it('plays round r in week 15 + r - 1', () => {
    const weeks = new Set(picture.games.map((g) => `${g.round}:${g.week}`))
    expect(weeks).toEqual(new Set(['1:15', '2:16', '3:17']))
  })

  it('seeds week 15 winners games and byes from final standings', () => {
    const games = picture.games.filter(
      (g) => g.bracket === 'winners' && g.round === 1,
    )
    expect(games.map((g) => [g.match, g.t1, g.seed1, g.t2, g.seed2])).toEqual([
      [1, 9, 4, 2, 5],
      [2, 5, 6, 12, 3],
    ])
    expect(
      picture.byes
        .filter((b) => b.bracket === 'winners')
        .map((b) => [b.rosterId, b.seed, b.week]),
    ).toEqual([
      [6, 1, 15],
      [7, 2, 15],
    ])
  })

  it('lists consolation week 15 games and byes without a next-round side', () => {
    const games = picture.games.filter(
      (g) => g.bracket === 'losers' && g.round === 1,
    )
    expect(games.map((g) => [g.match, g.t1, g.t2])).toEqual([
      [1, 1, 3],
      [2, 8, 10],
    ])
    expect(
      picture.byes
        .filter((b) => b.bracket === 'losers')
        .map((b) => [b.rosterId, b.seed]),
    ).toEqual([
      [4, 12],
      [11, 11],
    ])
    for (const game of games) {
      expect(winnerPlaysRoster(game, picture.games)).toBeNull()
    }
  })

  it('names the winners-bracket next opponent only', () => {
    const m1 = picture.games.find((g) => g.bracket === 'winners' && g.match === 1)!
    const m2 = picture.games.find((g) => g.bracket === 'winners' && g.match === 2)!
    expect(winnerPlaysRoster(m1, picture.games)).toEqual({ rosterId: 6, week: 16 })
    expect(winnerPlaysRoster(m2, picture.games)).toEqual({ rosterId: 7, week: 16 })
    const final = picture.games.find((g) => g.bracket === 'winners' && g.place === 1)!
    expect(final.week).toBe(17)
    expect(final.t1).toBeNull()
    expect(final.t1From).toEqual({ w: 3 })
  })

  it('attaches matchup scores from Sleeper whenever both teams are set', () => {
    const played = winners.map((row) =>
      row.m === 1 && row.r === 1 ? { ...row, w: 9, l: 2 } : row,
    )
    const matchupsByWeek = new Map<number, SleeperMatchup[]>([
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
      matchupsByWeek,
    })
    const m1 = scored.games.find((g) => g.bracket === 'winners' && g.match === 1)!
    expect(m1.winner).toBe(9)
    expect(m1.loser).toBe(2)
    expect(m1.score1).toBe(140.2)
    expect(m1.score2).toBe(121.5)
  })

  it('labels unfilled slots and placement games', () => {
    expect(playoffSlotLabel({ w: 2 }, 'winners')).toBe('Winner of M2')
    expect(playoffSlotLabel({ w: 1 }, 'losers')).toBe(
      'Advances in Sacko bracket (M1)',
    )
    expect(playoffSlotLabel({ l: 1 }, 'losers')).toBe('Higher score from M1')
    expect(playoffPlaceLabel(1)).toBe('Championship')
    expect(playoffPlaceLabel(5)).toBe('5th place')
  })

  it('maps consolation placement games to toilet-bowl finish labels', () => {
    const later = picture.games.filter(
      (g) => g.bracket === 'losers' && g.round > 1,
    )
    const m5 = later.find((g) => g.match === 5)!
    const m6 = later.find((g) => g.match === 6)!
    const m7 = later.find((g) => g.match === 7)!
    expect(playoffGamePlaceLabel(m5)).toBe('7th place')
    expect(playoffGamePlaceLabel(m6)).toBe('Sacko Bowl')
    expect(playoffGamePlaceLabel(m7)).toBe('9th place')
    const winnersFive = picture.games.find(
      (g) => g.bracket === 'winners' && g.place === 5,
    )
    expect(playoffGamePlaceLabel(winnersFive!)).toBe('5th place')
  })

  it('finds higher fantasy scorer in a toilet-bowl game', () => {
    const higher = playoffMatchHigherScorer({
      bracket: 'losers',
      match: 1,
      round: 1,
      t1: 1,
      t2: 3,
      seed1: null,
      seed2: null,
      week: 15,
      winner: 1,
      score1: 112.59,
      score2: 126.71,
    })
    expect(higher).toBe(3)
  })
})
