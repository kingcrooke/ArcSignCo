import { describe, expect, it } from 'vitest'
import {
  getWeeklyReport,
  reportMatchupsBySleeperId,
  weeklyReportEmptyMessage,
} from './weeklyReport'

describe('weekly reports', () => {
  it('has a Sleeper-backed report for 2026 weeks 1–16 and none after', () => {
    for (const week of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]) {
      const report = getWeeklyReport(2026, week)
      expect(report?.week).toBe(week)
      expect(report?.leagueId).toBe('1312077668782473216')
      expect(report?.source).toBe('sleeper')
      expect(report?.matchups).toHaveLength(6)
      expect(report?.standings).toHaveLength(12)
      expect(report?.highScore?.name).toBeTruthy()
      expect(report?.lowScore?.points).toBeGreaterThan(0)
      expect(report?.closest?.margin).toBeGreaterThan(0)
      expect(report?.blowout?.margin).toBeGreaterThanOrEqual(report?.closest?.margin ?? 0)
      expect(report?.topPlayer?.started).toBe(true)
      expect(report?.topPlayer?.name).toBeTruthy()
      for (const game of report?.matchups ?? []) {
        expect(game.recap).toContain(game.winner.name)
        expect(game.recap).toContain(game.winner.topScorers[0]?.name ?? '')
        expect(game.winner.score).toBeGreaterThanOrEqual(game.loser.score)
        for (const side of [game.winner, game.loser]) {
          expect(side.topScorers.length).toBeGreaterThan(0)
          expect(side.topScorers.every((p) => p.started)).toBe(true)
        }
      }
    }
    const week15 = getWeeklyReport(2026, 15)
    expect(week15?.week).toBe(15)
    expect(week15?.matchups).toHaveLength(4)
    expect(week15?.standings).toHaveLength(12)
    for (const game of week15?.matchups ?? []) {
      expect(game.recap).toContain(game.winner.name)
      expect(game.winner.score).toBeGreaterThanOrEqual(game.loser.score)
    }
    const week16 = getWeeklyReport(2026, 16)
    expect(week16?.week).toBe(16)
    expect(week16?.matchups).toHaveLength(6)
    expect(week16?.standings).toHaveLength(12)
    for (const game of week16?.matchups ?? []) {
      expect(game.recap).toContain(game.winner.name)
      expect(game.winner.score).toBeGreaterThanOrEqual(game.loser.score)
    }
    expect(getWeeklyReport(2026, 17)).toBeNull()
    expect(getWeeklyReport(2025, 5)).toBeNull()
    expect(weeklyReportEmptyMessage(17)).toBe("Week 17 report isn't posted yet.")
  })

  it('records week 5 lines that match Sleeper scores', () => {
    const report = getWeeklyReport('2026', 5)
    expect(report?.highScore).toMatchObject({ name: 'Wolf Pack', points: 178.4 })
    const chase = report?.matchups.find((g) =>
      [g.winner.name, g.loser.name].includes('Chase’n Dubs'),
    )
    expect(chase?.winner.name).toBe('Chase’n Dubs')
    expect(chase?.winner.score).toBe(121.78)
    expect(chase?.loser.name).toBe('BigBlue')
    expect(chase?.loser.score).toBe(104.96)
    expect(chase?.upset).toBe(false)
    const love = report?.matchups.find((g) => g.winner.name === 'Love Thy Nabers')
    expect(love?.loser.name).toBe('MahomiesRidley4MooreJeffe')
    expect(love?.upset).toBe(true)
    expect(report?.topPlayer).toMatchObject({
      name: 'Jaylen Warren',
      points: 40.8,
      manager: 'Saints & Sinners',
      started: true,
    })
    expect(report?.trades).toEqual([])
    const week1 = getWeeklyReport('2026', 1)
    const week1Players = (week1?.trades ?? []).flatMap((t) =>
      t.sides.flatMap((s) => [...s.receivedPlayers, ...s.sentPlayers]),
    )
    expect(week1Players).not.toContain('Brock Bowers')
    expect(week1Players).not.toContain('Tucker Kraft')
  })

  it('records week 6 final scores and the top starter', () => {
    const report = getWeeklyReport('2026', 6)
    expect(report?.highScore).toMatchObject({ name: 'Love Thy Nabers', points: 143.9 })
    expect(report?.lowScore).toMatchObject({ name: 'Chalupa Batman', points: 67.02 })
    expect(report?.topPlayer).toMatchObject({
      name: 'Trevor Lawrence',
      points: 35.34,
      manager: 'A-Lamb-e que tengo hambre',
      started: true,
    })
    const line = (winner: string, w: number, loser: string, l: number) => {
      const game = report?.matchups.find(
        (g) => g.winner.name === winner && g.loser.name === loser,
      )
      expect(game?.winner.score).toBe(w)
      expect(game?.loser.score).toBe(l)
      expect(game?.winner.topScorers.every((p) => p.started)).toBe(true)
      expect(game?.loser.topScorers.every((p) => p.started)).toBe(true)
    }
    line('Saints & Sinners', 127.94, 'Chalupa Batman', 67.02)
    line('BigBlue', 137.72, 'Nix in 5', 116.08)
    line('ramonguaraguao', 129.7, 'Wolf Pack', 99.32)
    line('Chase’n Dubs', 117.32, 'MahomiesRidley4MooreJeffe', 109.46)
    line('A-Lamb-e que tengo hambre', 128.44, 'Rubuilding', 69.44)
    line('Love Thy Nabers', 143.9, 'Team Name Hoes', 103.18)
  })

  it('records week 7 final scores and league highlights', () => {
    const report = getWeeklyReport('2026', 7)
    expect(report?.highScore).toMatchObject({ name: 'Nix in 5', points: 168.88 })
    expect(report?.lowScore).toMatchObject({ name: 'Rubuilding', points: 68.52 })
    expect(report?.topPlayer).toMatchObject({
      name: 'Tony Pollard',
      points: 36.5,
      rosterId: 6,
      started: true,
    })
    expect(report?.closest?.margin).toBe(0.1)
    expect(report?.closest?.matchupId).toBe(2)
    expect(report?.blowout?.margin).toBe(53.22)
    expect(report?.blowout?.matchupId).toBe(5)
    const line = (winner: string, w: number, loser: string, l: number) => {
      const game = report?.matchups.find(
        (g) => g.winner.name === winner && g.loser.name === loser,
      )
      expect(game?.winner.score).toBe(w)
      expect(game?.loser.score).toBe(l)
    }
    line('Chase’n Dubs', 163.82, 'A-Lamb-e que tengo hambre', 151.72)
    line('MahomiesRidley4MooreJeffe', 68.62, 'Rubuilding', 68.52)
    line('Love Thy Nabers', 141.22, 'Wolf Pack', 96.48)
    line('ramonguaraguao', 136.98, 'Team Name Hoes', 119.7)
    line('Nix in 5', 168.88, 'Saints & Sinners', 115.66)
    line('Chalupa Batman', 151.68, 'BigBlue', 138.18)
  })

  it('records week 8 final scores and league highlights', () => {
    const report = getWeeklyReport('2026', 8)
    expect(report?.highScore).toMatchObject({ name: 'ramonguaraguao', points: 209.96 })
    expect(report?.lowScore).toMatchObject({ name: 'Rubuilding', points: 57.06 })
    expect(report?.topPlayer).toMatchObject({
      name: 'Joe Burrow',
      points: 46.48,
      manager: 'Wolf Pack',
      started: true,
    })
    expect(report?.closest).toMatchObject({ margin: 9.16, matchupId: 3 })
    expect(report?.blowout).toMatchObject({ margin: 100.32, matchupId: 2 })
    expect(report?.waivers).toHaveLength(13)
    expect(report?.trades).toEqual([])
    const line = (winner: string, w: number, loser: string, l: number, margin: number) => {
      const game = report?.matchups.find(
        (g) => g.winner.name === winner && g.loser.name === loser,
      )
      expect(game?.winner.score).toBe(w)
      expect(game?.loser.score).toBe(l)
      expect(game?.margin).toBe(margin)
      expect(game?.tie).toBe(false)
    }
    line('Chase’n Dubs', 128.16, 'Chalupa Batman', 86.4, 41.76)
    line('Nix in 5', 157.38, 'Rubuilding', 57.06, 100.32)
    line('MahomiesRidley4MooreJeffe', 148.34, 'Wolf Pack', 139.18, 9.16)
    line('A-Lamb-e que tengo hambre', 166.3, 'Team Name Hoes', 96, 70.3)
    line('ramonguaraguao', 209.96, 'Saints & Sinners', 165.62, 44.34)
    line('Love Thy Nabers', 118.76, 'BigBlue', 83.38, 35.38)
    const mahomies = report?.matchups.find((g) => g.matchupId === 3)
    expect(mahomies?.upset).toBe(true)
    expect(report?.standings.map((s) => [s.name, s.wins, s.losses, s.pointsFor])).toEqual([
      ['Chase’n Dubs', 7, 1, 1128.86],
      ['Nix in 5', 6, 2, 1214.2],
      ['ramonguaraguao', 6, 2, 1126.04],
      ['Saints & Sinners', 5, 3, 1092.42],
      ['A-Lamb-e que tengo hambre', 5, 3, 1084.24],
      ['Wolf Pack', 4, 4, 1044.52],
      ['Love Thy Nabers', 4, 4, 925.22],
      ['MahomiesRidley4MooreJeffe', 4, 4, 917.74],
      ['Chalupa Batman', 3, 5, 967.24],
      ['Rubuilding', 2, 6, 841.26],
      ['Team Name Hoes', 1, 7, 949.18],
      ['BigBlue', 1, 7, 916.94],
    ])
  })

  it('records week 9 final scores and league highlights', () => {
    const report = getWeeklyReport('2026', 9)
    expect(report?.highScore).toMatchObject({ name: 'Saints & Sinners', points: 215.88 })
    expect(report?.lowScore).toMatchObject({ name: 'Team Name Hoes', points: 84.62 })
    expect(report?.topPlayer).toMatchObject({
      name: 'Jordan Love',
      points: 39.18,
      manager: 'Saints & Sinners',
      started: true,
    })
    expect(report?.closest).toMatchObject({ margin: 8.66, matchupId: 4 })
    expect(report?.blowout).toMatchObject({ margin: 131.12, matchupId: 5 })
    expect(report?.waivers).toHaveLength(16)
    expect(report?.trades).toEqual([])
    const line = (winner: string, w: number, loser: string, l: number, margin: number) => {
      const game = report?.matchups.find(
        (g) => g.winner.name === winner && g.loser.name === loser,
      )
      expect(game?.winner.score).toBe(w)
      expect(game?.loser.score).toBe(l)
      expect(game?.margin).toBe(margin)
      expect(game?.tie).toBe(false)
    }
    line('Nix in 5', 151.56, 'Chase’n Dubs', 127.28, 24.28)
    line('Chalupa Batman', 117.2, 'Rubuilding', 90, 27.2)
    line('Wolf Pack', 148.42, 'A-Lamb-e que tengo hambre', 125.28, 23.14)
    line('MahomiesRidley4MooreJeffe', 93.28, 'Team Name Hoes', 84.62, 8.66)
    line('Saints & Sinners', 215.88, 'Love Thy Nabers', 84.76, 131.12)
    line('ramonguaraguao', 115.36, 'BigBlue', 96.7, 18.66)
    const nix = report?.matchups.find((g) => g.matchupId === 1)
    expect(nix?.upset).toBe(true)
    expect(report?.standings.map((s) => [s.name, s.wins, s.losses, s.pointsFor])).toEqual([
      ['Nix in 5', 7, 2, 1365.76],
      ['Chase’n Dubs', 7, 2, 1256.14],
      ['ramonguaraguao', 7, 2, 1241.4],
      ['Saints & Sinners', 6, 3, 1308.3],
      ['A-Lamb-e que tengo hambre', 5, 4, 1209.52],
      ['Wolf Pack', 5, 4, 1192.94],
      ['MahomiesRidley4MooreJeffe', 5, 4, 1011.02],
      ['Chalupa Batman', 4, 5, 1084.44],
      ['Love Thy Nabers', 4, 5, 1009.98],
      ['Rubuilding', 2, 7, 931.26],
      ['Team Name Hoes', 1, 8, 1033.8],
      ['BigBlue', 1, 8, 1013.64],
    ])
  })

  it('records week 10 final scores and league highlights', () => {
    const report = getWeeklyReport('2026', 10)
    expect(report?.highScore).toMatchObject({ name: 'Nix in 5', points: 195.86 })
    expect(report?.lowScore).toMatchObject({ name: 'Saints & Sinners', points: 65 })
    expect(report?.topPlayer).toMatchObject({
      name: 'Christian McCaffrey',
      points: 50.3,
      manager: 'ramonguaraguao',
      started: true,
    })
    expect(report?.closest).toMatchObject({ margin: 0.46, matchupId: 4 })
    expect(report?.blowout).toMatchObject({ margin: 92.86, matchupId: 3 })
    expect(report?.waivers).toHaveLength(12)
    expect(report?.trades).toEqual([])
    const line = (winner: string, w: number, loser: string, l: number, margin: number) => {
      const game = report?.matchups.find(
        (g) => g.winner.name === winner && g.loser.name === loser,
      )
      expect(game?.winner.score).toBe(w)
      expect(game?.loser.score).toBe(l)
      expect(game?.margin).toBe(margin)
      expect(game?.tie).toBe(false)
    }
    line('Chase’n Dubs', 150.14, 'ramonguaraguao', 137.94, 12.2)
    line('Rubuilding', 118.7, 'Love Thy Nabers', 82.82, 35.88)
    line('Wolf Pack', 157.86, 'Saints & Sinners', 65, 92.86)
    line('BigBlue', 78.72, 'Team Name Hoes', 78.26, 0.46)
    line('Chalupa Batman', 166.72, 'MahomiesRidley4MooreJeffe', 147.16, 19.56)
    line('Nix in 5', 195.86, 'A-Lamb-e que tengo hambre', 146.88, 48.98)
    expect(report?.standings.map((s) => [s.name, s.wins, s.losses, s.pointsFor])).toEqual([
      ['Nix in 5', 8, 2, 1561.62],
      ['Chase’n Dubs', 8, 2, 1406.28],
      ['ramonguaraguao', 7, 3, 1379.34],
      ['Saints & Sinners', 6, 4, 1373.3],
      ['Wolf Pack', 6, 4, 1350.8],
      ['A-Lamb-e que tengo hambre', 5, 5, 1356.4],
      ['Chalupa Batman', 5, 5, 1251.16],
      ['MahomiesRidley4MooreJeffe', 5, 5, 1158.18],
      ['Love Thy Nabers', 4, 6, 1092.8],
      ['Rubuilding', 3, 7, 1049.96],
      ['BigBlue', 2, 8, 1092.36],
      ['Team Name Hoes', 1, 9, 1112.06],
    ])
  })

  it('records week 11 final scores and league highlights', () => {
    const report = getWeeklyReport('2026', 11)
    expect(report?.highScore).toMatchObject({
      name: 'MahomiesRidley4MooreJeffe',
      points: 152.26,
    })
    expect(report?.lowScore).toMatchObject({ name: 'Saints & Sinners', points: 67.28 })
    expect(report?.topPlayer).toMatchObject({
      name: 'Dak Prescott',
      points: 43.9,
      manager: 'Chalupa Batman',
      started: true,
    })
    expect(report?.closest).toMatchObject({ margin: 8.64, matchupId: 6 })
    expect(report?.blowout).toMatchObject({ margin: 72.72, matchupId: 3 })
    expect(report?.waivers).toHaveLength(10)
    expect(report?.trades).toHaveLength(2)
    const line = (winner: string, w: number, loser: string, l: number, margin: number) => {
      const game = report?.matchups.find(
        (g) => g.winner.name === winner && g.loser.name === loser,
      )
      expect(game?.winner.score).toBe(w)
      expect(game?.loser.score).toBe(l)
      expect(game?.margin).toBe(margin)
      expect(game?.tie).toBe(false)
    }
    line('Love Thy Nabers', 122.66, 'Chase’n Dubs', 96.22, 26.44)
    line('ramonguaraguao', 115.26, 'Rubuilding', 95.96, 19.3)
    line('Wolf Pack', 148.2, 'BigBlue', 75.48, 72.72)
    line('Team Name Hoes', 96, 'Saints & Sinners', 67.28, 28.72)
    line('MahomiesRidley4MooreJeffe', 152.26, 'Nix in 5', 123.26, 29)
    line('A-Lamb-e que tengo hambre', 141.24, 'Chalupa Batman', 132.6, 8.64)
    expect(report?.standings.map((s) => [s.name, s.wins, s.losses, s.pointsFor])).toEqual([
      ['Nix in 5', 8, 3, 1684.88],
      ['Chase’n Dubs', 8, 3, 1502.5],
      ['ramonguaraguao', 8, 3, 1494.6],
      ['Wolf Pack', 7, 4, 1499],
      ['A-Lamb-e que tengo hambre', 6, 5, 1497.64],
      ['Saints & Sinners', 6, 5, 1440.58],
      ['MahomiesRidley4MooreJeffe', 6, 5, 1310.44],
      ['Chalupa Batman', 5, 6, 1383.76],
      ['Love Thy Nabers', 5, 6, 1215.46],
      ['Rubuilding', 3, 8, 1145.92],
      ['Team Name Hoes', 2, 9, 1208.06],
      ['BigBlue', 2, 9, 1167.84],
    ])
  })

  it('records week 12 final scores and league highlights', () => {
    const report = getWeeklyReport('2026', 12)
    expect(report?.highScore).toMatchObject({ name: 'Wolf Pack', points: 166.34 })
    expect(report?.lowScore).toMatchObject({ name: 'Rubuilding', points: 97.42 })
    expect(report?.topPlayer).toMatchObject({
      name: 'Jahmyr Gibbs',
      points: 50.2,
      manager: 'Nix in 5',
      started: true,
    })
    expect(report?.closest).toMatchObject({ margin: 0.4, matchupId: 6 })
    expect(report?.blowout).toMatchObject({ margin: 42.38, matchupId: 2 })
    expect(report?.waivers).toHaveLength(7)
    expect(report?.trades).toEqual([])
    const line = (winner: string, w: number, loser: string, l: number, margin: number) => {
      const game = report?.matchups.find(
        (g) => g.winner.name === winner && g.loser.name === loser,
      )
      expect(game?.winner.score).toBe(w)
      expect(game?.loser.score).toBe(l)
      expect(game?.margin).toBe(margin)
      expect(game?.tie).toBe(false)
    }
    line('Chase’n Dubs', 129.24, 'Rubuilding', 97.42, 31.82)
    line('Wolf Pack', 166.34, 'Team Name Hoes', 123.96, 42.38)
    line('Saints & Sinners', 111.62, 'BigBlue', 106.7, 4.92)
    line('MahomiesRidley4MooreJeffe', 138.16, 'A-Lamb-e que tengo hambre', 116.62, 21.54)
    line('Chalupa Batman', 154.84, 'Nix in 5', 133.2, 21.64)
    line('ramonguaraguao', 148.04, 'Love Thy Nabers', 147.64, 0.4)
    expect(report?.standings.map((s) => [s.name, s.wins, s.losses, s.pointsFor])).toEqual([
      ['ramonguaraguao', 9, 3, 1642.64],
      ['Chase’n Dubs', 9, 3, 1631.74],
      ['Nix in 5', 8, 4, 1818.08],
      ['Wolf Pack', 8, 4, 1665.34],
      ['Saints & Sinners', 7, 5, 1552.2],
      ['MahomiesRidley4MooreJeffe', 7, 5, 1448.6],
      ['A-Lamb-e que tengo hambre', 6, 6, 1614.26],
      ['Chalupa Batman', 6, 6, 1538.6],
      ['Love Thy Nabers', 5, 7, 1363.1],
      ['Rubuilding', 3, 9, 1243.34],
      ['Team Name Hoes', 2, 10, 1332.02],
      ['BigBlue', 2, 10, 1274.54],
    ])
  })

  it('records week 13 final scores and league highlights', () => {
    const report = getWeeklyReport('2026', 13)
    expect(report?.highScore).toMatchObject({ name: 'Saints & Sinners', points: 159.16 })
    expect(report?.lowScore).toMatchObject({ name: 'Team Name Hoes', points: 75.94 })
    expect(report?.topPlayer).toMatchObject({
      name: 'Justin Jefferson',
      points: 42.9,
      manager: 'MahomiesRidley4MooreJeffe',
      started: true,
    })
    expect(report?.closest).toMatchObject({ margin: 15.76, matchupId: 3 })
    expect(report?.blowout).toMatchObject({ margin: 73.66, matchupId: 5 })
    expect(report?.waivers).toHaveLength(13)
    expect(report?.trades).toHaveLength(1)
    expect(report?.trades[0]?.sides.map((s) => s.manager).sort()).toEqual([
      'Nix in 5',
      'Rubuilding',
    ])
    const line = (winner: string, w: number, loser: string, l: number, margin: number) => {
      const game = report?.matchups.find(
        (g) => g.winner.name === winner && g.loser.name === loser,
      )
      expect(game?.winner.score).toBe(w)
      expect(game?.loser.score).toBe(l)
      expect(game?.margin).toBe(margin)
      expect(game?.tie).toBe(false)
    }
    line('Chase’n Dubs', 120.2, 'Wolf Pack', 91.74, 28.46)
    line('Rubuilding', 95.22, 'Team Name Hoes', 75.94, 19.28)
    line('Saints & Sinners', 159.16, 'MahomiesRidley4MooreJeffe', 143.4, 15.76)
    line('A-Lamb-e que tengo hambre', 104.16, 'BigBlue', 77.1, 27.06)
    line('ramonguaraguao', 154.88, 'Chalupa Batman', 81.22, 73.66)
    line('Nix in 5', 121.9, 'Love Thy Nabers', 76.92, 44.98)
    expect(report?.standings.map((s) => [s.name, s.wins, s.losses, s.pointsFor])).toEqual([
      ['ramonguaraguao', 10, 3, 1797.52],
      ['Chase’n Dubs', 10, 3, 1751.94],
      ['Nix in 5', 9, 4, 1939.98],
      ['Wolf Pack', 8, 5, 1757.08],
      ['Saints & Sinners', 8, 5, 1711.36],
      ['A-Lamb-e que tengo hambre', 7, 6, 1718.42],
      ['MahomiesRidley4MooreJeffe', 7, 6, 1592],
      ['Chalupa Batman', 6, 7, 1619.82],
      ['Love Thy Nabers', 5, 8, 1440.02],
      ['Rubuilding', 4, 9, 1338.56],
      ['Team Name Hoes', 2, 11, 1407.96],
      ['BigBlue', 2, 11, 1351.64],
    ])
  })

  it('records week 14 final scores and league highlights', () => {
    const report = getWeeklyReport('2026', 14)
    expect(report?.highScore).toMatchObject({
      name: 'MahomiesRidley4MooreJeffe',
      points: 184.48,
    })
    expect(report?.lowScore).toMatchObject({ name: 'BigBlue', points: 56.46 })
    expect(report?.topPlayer).toMatchObject({
      name: 'Jaxon Smith-Njigba',
      points: 44.1,
      manager: 'Chase’n Dubs',
      started: true,
    })
    expect(report?.closest).toMatchObject({ margin: 9.94, matchupId: 2 })
    expect(report?.blowout).toMatchObject({ margin: 128.02, matchupId: 4 })
    expect(report?.waivers).toHaveLength(8)
    expect(report?.trades).toHaveLength(1)
    expect(report?.trades[0]?.sides.map((s) => s.manager).sort()).toEqual([
      'Rubuilding',
      'Wolf Pack',
    ])
    const line = (winner: string, w: number, loser: string, l: number, margin: number) => {
      const game = report?.matchups.find(
        (g) => g.winner.name === winner && g.loser.name === loser,
      )
      expect(game?.winner.score).toBe(w)
      expect(game?.loser.score).toBe(l)
      expect(game?.margin).toBe(margin)
      expect(game?.tie).toBe(false)
    }
    line('Chase’n Dubs', 172.24, 'Team Name Hoes', 116.44, 55.8)
    line('Wolf Pack', 94.68, 'Rubuilding', 84.74, 9.94)
    line('Saints & Sinners', 144.18, 'A-Lamb-e que tengo hambre', 125.68, 18.5)
    line('MahomiesRidley4MooreJeffe', 184.48, 'BigBlue', 56.46, 128.02)
    line('Chalupa Batman', 145.94, 'Love Thy Nabers', 112.46, 33.48)
    line('ramonguaraguao', 169.04, 'Nix in 5', 124.36, 44.68)
    expect(report?.standings.map((s) => [s.name, s.wins, s.losses, s.pointsFor])).toEqual([
      ['ramonguaraguao', 11, 3, 1966.56],
      ['Chase’n Dubs', 11, 3, 1924.18],
      ['Nix in 5', 9, 5, 2064.34],
      ['Saints & Sinners', 9, 5, 1855.54],
      ['Wolf Pack', 9, 5, 1851.76],
      ['MahomiesRidley4MooreJeffe', 8, 6, 1776.48],
      ['A-Lamb-e que tengo hambre', 7, 7, 1844.1],
      ['Chalupa Batman', 7, 7, 1765.76],
      ['Love Thy Nabers', 5, 9, 1552.48],
      ['Rubuilding', 4, 10, 1423.3],
      ['Team Name Hoes', 2, 12, 1524.4],
      ['BigBlue', 2, 12, 1408.1],
    ])
  })

  it('records week 15 final scores and league highlights', () => {
    const report = getWeeklyReport('2026', 15)
    expect(report?.highScore).toMatchObject({
      name: 'A-Lamb-e que tengo hambre',
      points: 170.54,
    })
    expect(report?.lowScore).toMatchObject({ name: 'BigBlue', points: 92.8 })
    expect(report?.topPlayer).toMatchObject({
      name: 'Bryce Young',
      points: 38.5,
      manager: 'Rubuilding',
      started: true,
    })
    expect(report?.mostBench).toMatchObject({
      name: 'ramonguaraguao',
      points: 111.74,
    })
    expect(report?.closest).toMatchObject({ margin: 5.54, matchupId: 4 })
    expect(report?.blowout).toMatchObject({ margin: 43.6, matchupId: 2 })
    expect(report?.waivers).toHaveLength(3)
    expect(report?.trades).toHaveLength(0)
    const line = (winner: string, w: number, loser: string, l: number, margin: number) => {
      const game = report?.matchups.find(
        (g) => g.winner.name === winner && g.loser.name === loser,
      )
      expect(game?.winner.score).toBe(w)
      expect(game?.loser.score).toBe(l)
      expect(game?.margin).toBe(margin)
      expect(game?.tie).toBe(false)
    }
    line('Saints & Sinners', 143.7, 'Wolf Pack', 108.48, 35.22)
    line('MahomiesRidley4MooreJeffe', 166.78, 'Nix in 5', 123.18, 43.6)
    line('Rubuilding', 143.6, 'Team Name Hoes', 138.06, 5.54)
    line('Love Thy Nabers', 117.2, 'BigBlue', 92.8, 24.4)
    expect(report?.standings.map((s) => [s.name, s.wins, s.losses, s.pointsFor])).toEqual([
      ['ramonguaraguao', 11, 3, 1966.56],
      ['Chase’n Dubs', 11, 3, 1924.18],
      ['Nix in 5', 9, 5, 2064.34],
      ['Saints & Sinners', 9, 5, 1855.54],
      ['Wolf Pack', 9, 5, 1851.76],
      ['MahomiesRidley4MooreJeffe', 8, 6, 1776.48],
      ['A-Lamb-e que tengo hambre', 7, 7, 1844.1],
      ['Chalupa Batman', 7, 7, 1765.76],
      ['Love Thy Nabers', 5, 9, 1552.48],
      ['Rubuilding', 4, 10, 1423.3],
      ['Team Name Hoes', 2, 12, 1524.4],
      ['BigBlue', 2, 12, 1408.1],
    ])
  })

  it('sorts every week by Sleeper matchup_id, matching graphics m1..m6', () => {
    for (const week of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]) {
      const report = getWeeklyReport(2026, week)!
      const ordered = reportMatchupsBySleeperId(report.matchups)
      expect(ordered.map((g) => g.matchupId)).toEqual([1, 2, 3, 4, 5, 6])
    }
    const week6 = reportMatchupsBySleeperId(getWeeklyReport(2026, 6)!.matchups)
    const matchup5 = week6.find((g) => g.matchupId === 5)
    expect([matchup5?.winner.name, matchup5?.loser.name].sort()).toEqual([
      'Chalupa Batman',
      'Saints & Sinners',
    ])
    expect(getWeeklyReport(2026, 6)!.matchups.map((g) => g.matchupId)).not.toEqual([
      1, 2, 3, 4, 5, 6,
    ])
    const week15 = reportMatchupsBySleeperId(getWeeklyReport(2026, 15)!.matchups)
    expect(week15.map((g) => g.matchupId)).toEqual([1, 2, 4, 5])
    const week16 = reportMatchupsBySleeperId(getWeeklyReport(2026, 16)!.matchups)
    expect(week16.map((g) => g.matchupId)).toEqual([1, 2, 3, 4, 5, 6])
  })

  it('records week 16 final scores and league highlights', () => {
    const report = getWeeklyReport('2026', 16)
    expect(report?.highScore).toMatchObject({
      name: 'Saints & Sinners',
      points: 139.2,
    })
    expect(report?.lowScore).toMatchObject({ name: 'BigBlue', points: 79.1 })
    expect(report?.topPlayer).toMatchObject({
      name: 'George Pickens',
      points: 31.3,
      manager: 'Love Thy Nabers',
      started: true,
    })
    expect(report?.mostBench).toMatchObject({
      name: 'Rubuilding',
      points: 84.92,
    })
    expect(report?.closest).toMatchObject({ margin: 9.12, matchupId: 4 })
    expect(report?.blowout).toMatchObject({ margin: 48.34, matchupId: 6 })
    expect(report?.waivers).toHaveLength(10)
    expect(report?.trades).toHaveLength(0)
    const upsets = report?.matchups.filter((g) => g.upset).map((g) => g.matchupId)
    expect(upsets?.sort()).toEqual([1, 2, 5])
  })
})
