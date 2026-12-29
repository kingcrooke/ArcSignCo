import { describe, expect, it } from 'vitest'
import {
  getWeekGraphicsSections,
  getWeekGraphicsSlides,
  latestGraphicsContentWeek,
  resolveGraphicsWeek,
  weekGraphicsEmptyMessage,
  weekHasPublishedGraphics,
} from './weekGraphics'

describe('weekGraphics manifest', () => {
  it('week 1 has results and week 1 and 2 matchup previews', () => {
    const sections = getWeekGraphicsSections(2026, 1)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'matchups', 'matchups'])
    expect(sections[0].slides).toHaveLength(6)
    expect(sections[0].slides[0].id).toBe('results-w1-m1')
    expect(sections[1].slides.map((s) => s.id)).toEqual([
      'vs-w1-m1',
      'vs-w1-m2',
      'vs-w1-m3',
      'vs-w1-m4',
      'vs-w1-m5',
      'vs-w1-m6',
    ])
    expect(sections[1].slides[0].title).toBe('Chase’n Dubs vs Rubuilding')
    expect(sections[1].heading).toBe('Week 1 matchup previews')
    expect(sections[1].previewWeek).toBe(1)
    expect(sections[2].slides.map((s) => s.id)).toEqual([
      'vs-w2-m1',
      'vs-w2-m2',
      'vs-w2-m3',
      'vs-w2-m4',
      'vs-w2-m5',
      'vs-w2-m6',
    ])
    expect(sections[2].slides[0].title).toBe('Wolf Pack vs Chase’n Dubs')
    expect(sections[2].heading).toBe('Week 2 matchup previews')
    expect(sections[2].previewWeek).toBe(2)
  })

  it('week 2 has results and week 3 matchup previews', () => {
    const sections = getWeekGraphicsSections(2026, 2)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'matchups'])
    expect(sections[0].slides[0].id).toBe('results-w2-m1')
    expect(sections[1].slides.map((s) => s.id)).toEqual([
      'vs-w3-m1',
      'vs-w3-m2',
      'vs-w3-m3',
      'vs-w3-m4',
      'vs-w3-m5',
      'vs-w3-m6',
    ])
    expect(sections[1].slides[0].title).toBe('Chase’n Dubs vs Team Name Hoes')
    expect(sections[1].heading).toBe('Week 3 matchup previews')
    expect(sections[1].previewWeek).toBe(3)
  })

  it('week 3 has results and week 4 matchup previews', () => {
    const sections = getWeekGraphicsSections(2026, 3)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'matchups'])
    expect(sections[1].slides.map((s) => s.id)).toEqual([
      'vs-w4-m1',
      'vs-w4-m2',
      'vs-w4-m3',
      'vs-w4-m4',
      'vs-w4-m5',
      'vs-w4-m6',
    ])
    expect(sections[1].slides[0].title).toBe('Saints & Sinners vs Chase’n Dubs')
    expect(sections[1].heading).toBe('Week 4 matchup previews')
    expect(sections[1].previewWeek).toBe(4)
  })

  it('week 4 has results and week 5 matchup previews', () => {
    const sections = getWeekGraphicsSections(2026, 4)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'matchups'])
    expect(sections[1].slides.map((s) => s.id)).toEqual([
      'vs-w5-m1',
      'vs-w5-m2',
      'vs-w5-m3',
      'vs-w5-m4',
      'vs-w5-m5',
      'vs-w5-m6',
    ])
    expect(sections[1].slides[0].title).toBe('BigBlue vs Chase’n Dubs')
    expect(sections[1].heading).toBe('Week 5 matchup previews')
    expect(sections[1].previewWeek).toBe(5)
  })

  it('week 5 has results and week 6 matchup previews', () => {
    const sections = getWeekGraphicsSections('2026', 5)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'matchups'])
    expect(sections[0].slides).toHaveLength(6)
    expect(sections[1].slides).toHaveLength(6)
    expect(sections[0].slides[0].id).toBe('results-w5-m1')
    expect(sections[1].slides[0].id).toBe('vs-w6-m1')
    expect(sections[1].heading).toBe('Week 6 matchup previews')
    expect(sections[1].previewWeek).toBe(6)
  })

  it('week 6 has results and week 7 matchup previews', () => {
    const sections = getWeekGraphicsSections(2026, 6)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'matchups'])
    expect(sections[0].slides).toHaveLength(6)
    expect(sections[1].slides).toHaveLength(6)
    expect(sections[0].slides.map((s) => s.id)).toEqual([
      'results-w6-m1',
      'results-w6-m2',
      'results-w6-m3',
      'results-w6-m4',
      'results-w6-m5',
      'results-w6-m6',
    ])
    expect(sections[0].slides[0].title).toBe(
      'Chase’n Dubs 117.32 - MahomiesRidley4MooreJeffe 109.46',
    )
    expect(sections[0].slides[5].title).toBe('Nix in 5 116.08 - BigBlue 137.72')
    expect(sections[1].slides[0].id).toBe('vs-w7-m1')
    expect(sections[1].slides[0].title).toBe(
      'Chase’n Dubs vs A-Lamb-e que tengo hambre',
    )
    expect(sections[1].heading).toBe('Week 7 matchup previews')
    expect(sections[1].previewWeek).toBe(7)
  })

  it('week 7 has results and week 8 matchup previews', () => {
    const sections = getWeekGraphicsSections(2026, 7)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'matchups'])
    expect(sections[0].slides.map((s) => s.id)).toEqual([
      'results-w7-m1',
      'results-w7-m2',
      'results-w7-m3',
      'results-w7-m4',
      'results-w7-m5',
      'results-w7-m6',
    ])
    expect(sections[1].slides.map((s) => s.id)).toEqual([
      'vs-w8-m1',
      'vs-w8-m2',
      'vs-w8-m3',
      'vs-w8-m4',
      'vs-w8-m5',
      'vs-w8-m6',
    ])
    expect(sections[1].heading).toBe('Week 8 matchup previews')
    expect(sections[1].previewWeek).toBe(8)
  })

  it('week 8 has results and week 9 matchup previews', () => {
    const sections = getWeekGraphicsSections(2026, 8)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'matchups'])
    expect(sections[0].slides.map((s) => s.id)).toEqual([
      'results-w8-m1',
      'results-w8-m2',
      'results-w8-m3',
      'results-w8-m4',
      'results-w8-m5',
      'results-w8-m6',
    ])
    expect(sections[0].slides[0].title).toBe(
      'Chase’n Dubs 128.16 - Chalupa Batman 86.40',
    )
    expect(sections[0].slides[1].title).toBe('Nix in 5 157.38 - Rubuilding 57.06')
    expect(sections[0].slides[2].title).toBe(
      'Wolf Pack 139.18 - MahomiesRidley4MooreJeffe 148.34',
    )
    expect(sections[0].slides[3].title).toBe(
      'A-Lamb-e que tengo hambre 166.30 - Team Name Hoes 96.00',
    )
    expect(sections[0].slides[4].title).toBe(
      'Saints & Sinners 165.62 - ramonguaraguao 209.96',
    )
    expect(sections[0].slides[5].title).toBe(
      'BigBlue 83.38 - Love Thy Nabers 118.76',
    )
    expect(sections[1].slides.map((s) => s.id)).toEqual([
      'vs-w9-m1',
      'vs-w9-m2',
      'vs-w9-m3',
      'vs-w9-m4',
      'vs-w9-m5',
      'vs-w9-m6',
    ])
    expect(sections[1].slides[0].title).toBe('Nix in 5 vs Chase’n Dubs')
    expect(sections[1].slides[1].title).toBe('Chalupa Batman vs Rubuilding')
    expect(sections[1].slides[2].title).toBe(
      'Wolf Pack vs A-Lamb-e que tengo hambre',
    )
    expect(sections[1].slides[3].title).toBe(
      'Team Name Hoes vs MahomiesRidley4MooreJeffe',
    )
    expect(sections[1].slides[4].title).toBe(
      'Saints & Sinners vs Love Thy Nabers',
    )
    expect(sections[1].slides[5].title).toBe('BigBlue vs ramonguaraguao')
    expect(sections[1].heading).toBe('Week 9 matchup previews')
    expect(sections[1].previewWeek).toBe(9)
  })

  it('week 9 has results and week 10 matchup previews', () => {
    const sections = getWeekGraphicsSections(2026, 9)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'matchups'])
    expect(sections[0].slides.map((s) => s.id)).toEqual([
      'results-w9-m1',
      'results-w9-m2',
      'results-w9-m3',
      'results-w9-m4',
      'results-w9-m5',
      'results-w9-m6',
    ])
    expect(sections[0].slides[0].title).toBe(
      'Nix in 5 151.56 - Chase’n Dubs 127.28',
    )
    expect(sections[0].slides[1].title).toBe(
      'Chalupa Batman 117.20 - Rubuilding 90.00',
    )
    expect(sections[0].slides[2].title).toBe(
      'Wolf Pack 148.42 - A-Lamb-e que tengo hambre 125.28',
    )
    expect(sections[0].slides[3].title).toBe(
      'Team Name Hoes 84.62 - MahomiesRidley4MooreJeffe 93.28',
    )
    expect(sections[0].slides[4].title).toBe(
      'Saints & Sinners 215.88 - Love Thy Nabers 84.76',
    )
    expect(sections[0].slides[5].title).toBe(
      'BigBlue 96.70 - ramonguaraguao 115.36',
    )
    expect(sections[1].slides.map((s) => s.id)).toEqual([
      'vs-w10-m1',
      'vs-w10-m2',
      'vs-w10-m3',
      'vs-w10-m4',
      'vs-w10-m5',
      'vs-w10-m6',
    ])
    expect(sections[1].slides[0].title).toBe('Chase’n Dubs vs ramonguaraguao')
    expect(sections[1].slides[1].title).toBe('Love Thy Nabers vs Rubuilding')
    expect(sections[1].slides[2].title).toBe('Saints & Sinners vs Wolf Pack')
    expect(sections[1].slides[3].title).toBe('BigBlue vs Team Name Hoes')
    expect(sections[1].slides[4].title).toBe(
      'Chalupa Batman vs MahomiesRidley4MooreJeffe',
    )
    expect(sections[1].slides[5].title).toBe(
      'Nix in 5 vs A-Lamb-e que tengo hambre',
    )
    expect(sections[1].heading).toBe('Week 10 matchup previews')
    expect(sections[1].previewWeek).toBe(10)
  })

  it('week 10 has results and week 11 matchup previews', () => {
    const sections = getWeekGraphicsSections(2026, 10)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'matchups'])
    expect(sections[0].slides.map((s) => s.id)).toEqual([
      'results-w10-m1',
      'results-w10-m2',
      'results-w10-m3',
      'results-w10-m4',
      'results-w10-m5',
      'results-w10-m6',
    ])
    expect(sections[0].slides[0].title).toBe(
      'Chase’n Dubs 150.14 - ramonguaraguao 137.94',
    )
    expect(sections[0].slides[1].title).toBe(
      'Rubuilding 118.70 - Love Thy Nabers 82.82',
    )
    expect(sections[0].slides[2].title).toBe(
      'Wolf Pack 157.86 - Saints & Sinners 65.00',
    )
    expect(sections[0].slides[3].title).toBe(
      'BigBlue 78.72 - Team Name Hoes 78.26',
    )
    expect(sections[0].slides[4].title).toBe(
      'Chalupa Batman 166.72 - MahomiesRidley4MooreJeffe 147.16',
    )
    expect(sections[0].slides[5].title).toBe(
      'Nix in 5 195.86 - A-Lamb-e que tengo hambre 146.88',
    )
    expect(sections[1].slides.map((s) => s.id)).toEqual([
      'vs-w11-m1',
      'vs-w11-m2',
      'vs-w11-m3',
      'vs-w11-m4',
      'vs-w11-m5',
      'vs-w11-m6',
    ])
    expect(sections[1].slides[0].title).toBe('Chase’n Dubs vs Love Thy Nabers')
    expect(sections[1].slides[1].title).toBe('ramonguaraguao vs Rubuilding')
    expect(sections[1].slides[2].title).toBe('Wolf Pack vs BigBlue')
    expect(sections[1].slides[3].title).toBe('Saints & Sinners vs Team Name Hoes')
    expect(sections[1].slides[4].title).toBe('Nix in 5 vs MahomiesRidley4MooreJeffe')
    expect(sections[1].slides[5].title).toBe(
      'A-Lamb-e que tengo hambre vs Chalupa Batman',
    )
    expect(sections[1].heading).toBe('Week 11 matchup previews')
    expect(sections[1].previewWeek).toBe(11)
  })

  it('every matchup section has previewWeek and a week-specific heading', () => {
    for (const week of [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]) {
      const matchupSections = getWeekGraphicsSections(2026, week).filter(
        (s) => s.kind === 'matchups',
      )
      expect(matchupSections.length, `week ${week}`).toBeGreaterThan(0)
      for (const matchups of matchupSections) {
        expect(matchups.previewWeek, `week ${week}`).toBeDefined()
        expect(matchups.heading, `week ${week}`).toMatch(
          /^Week \d+ matchup previews$/,
        )
        expect(matchups.heading, `week ${week}`).not.toBe('Matchups')
      }
    }
  })

  it('week 11 has results and week 12 matchup previews', () => {
    const sections = getWeekGraphicsSections(2026, 11)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'matchups'])
    expect(sections[0].slides.map((s) => s.id)).toEqual([
      'results-w11-m1',
      'results-w11-m2',
      'results-w11-m3',
      'results-w11-m4',
      'results-w11-m5',
      'results-w11-m6',
    ])
    expect(sections[0].slides[0].title).toBe(
      'Love Thy Nabers 122.66 - Chase’n Dubs 96.22',
    )
    expect(sections[0].slides[1].title).toBe(
      'ramonguaraguao 115.26 - Rubuilding 95.96',
    )
    expect(sections[0].slides[2].title).toBe('Wolf Pack 148.20 - BigBlue 75.48')
    expect(sections[0].slides[3].title).toBe(
      'Team Name Hoes 96.00 - Saints & Sinners 67.28',
    )
    expect(sections[0].slides[4].title).toBe(
      'MahomiesRidley4MooreJeffe 152.26 - Nix in 5 123.26',
    )
    expect(sections[0].slides[5].title).toBe(
      'A-Lamb-e que tengo hambre 141.24 - Chalupa Batman 132.60',
    )
    expect(sections[1].slides.map((s) => s.id)).toEqual([
      'vs-w12-m1',
      'vs-w12-m2',
      'vs-w12-m3',
      'vs-w12-m4',
      'vs-w12-m5',
      'vs-w12-m6',
    ])
    expect(sections[1].slides[0].title).toBe('Chase’n Dubs vs Rubuilding')
    expect(sections[1].slides[1].title).toBe('Wolf Pack vs Team Name Hoes')
    expect(sections[1].slides[2].title).toBe('Saints & Sinners vs BigBlue')
    expect(sections[1].slides[3].title).toBe(
      'A-Lamb-e que tengo hambre vs MahomiesRidley4MooreJeffe',
    )
    expect(sections[1].slides[4].title).toBe('Nix in 5 vs Chalupa Batman')
    expect(sections[1].slides[5].title).toBe('Love Thy Nabers vs ramonguaraguao')
    expect(sections[1].heading).toBe('Week 12 matchup previews')
    expect(sections[1].previewWeek).toBe(12)
  })

  it('week 12 has results and week 13 matchup previews', () => {
    const sections = getWeekGraphicsSections(2026, 12)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'matchups'])
    expect(sections[0].slides.map((s) => s.id)).toEqual([
      'results-w12-m1',
      'results-w12-m2',
      'results-w12-m3',
      'results-w12-m4',
      'results-w12-m5',
      'results-w12-m6',
    ])
    expect(sections[0].slides[0].title).toBe(
      'Chase’n Dubs 129.24 - Rubuilding 97.42',
    )
    expect(sections[0].slides[1].title).toBe(
      'Wolf Pack 166.34 - Team Name Hoes 123.96',
    )
    expect(sections[0].slides[2].title).toBe(
      'Saints & Sinners 111.62 - BigBlue 106.70',
    )
    expect(sections[0].slides[3].title).toBe(
      'MahomiesRidley4MooreJeffe 138.16 - A-Lamb-e que tengo hambre 116.62',
    )
    expect(sections[0].slides[4].title).toBe(
      'Chalupa Batman 154.84 - Nix in 5 133.20',
    )
    expect(sections[0].slides[5].title).toBe(
      'ramonguaraguao 148.04 - Love Thy Nabers 147.64',
    )
    expect(sections[1].slides.map((s) => s.id)).toEqual([
      'vs-w13-m1',
      'vs-w13-m2',
      'vs-w13-m3',
      'vs-w13-m4',
      'vs-w13-m5',
      'vs-w13-m6',
    ])
    expect(sections[1].slides[0].title).toBe('Wolf Pack vs Chase’n Dubs')
    expect(sections[1].slides[1].title).toBe('Team Name Hoes vs Rubuilding')
    expect(sections[1].slides[2].title).toBe(
      'Saints & Sinners vs MahomiesRidley4MooreJeffe',
    )
    expect(sections[1].slides[3].title).toBe(
      'BigBlue vs A-Lamb-e que tengo hambre',
    )
    expect(sections[1].slides[4].title).toBe('Chalupa Batman vs ramonguaraguao')
    expect(sections[1].slides[5].title).toBe('Nix in 5 vs Love Thy Nabers')
    expect(sections[1].heading).toBe('Week 13 matchup previews')
    expect(sections[1].previewWeek).toBe(13)
  })

  it('week 13 has results and week 14 matchup previews', () => {
    const sections = getWeekGraphicsSections(2026, 13)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'matchups'])
    expect(sections[0].slides.map((s) => s.id)).toEqual([
      'results-w13-m1',
      'results-w13-m2',
      'results-w13-m3',
      'results-w13-m4',
      'results-w13-m5',
      'results-w13-m6',
    ])
    expect(sections[0].slides[0].title).toBe(
      'Chase’n Dubs 120.20 - Wolf Pack 91.74',
    )
    expect(sections[0].slides[1].title).toBe(
      'Rubuilding 95.22 - Team Name Hoes 75.94',
    )
    expect(sections[0].slides[2].title).toBe(
      'Saints & Sinners 159.16 - MahomiesRidley4MooreJeffe 143.40',
    )
    expect(sections[0].slides[3].title).toBe(
      'A-Lamb-e que tengo hambre 104.16 - BigBlue 77.10',
    )
    expect(sections[0].slides[4].title).toBe(
      'ramonguaraguao 154.88 - Chalupa Batman 81.22',
    )
    expect(sections[0].slides[5].title).toBe(
      'Nix in 5 121.90 - Love Thy Nabers 76.92',
    )
    expect(sections[1].slides.map((s) => s.id)).toEqual([
      'vs-w14-m1',
      'vs-w14-m2',
      'vs-w14-m3',
      'vs-w14-m4',
      'vs-w14-m5',
      'vs-w14-m6',
    ])
    expect(sections[1].slides[0].title).toBe('Chase’n Dubs vs Team Name Hoes')
    expect(sections[1].slides[1].title).toBe('Wolf Pack vs Rubuilding')
    expect(sections[1].slides[2].title).toBe(
      'Saints & Sinners vs A-Lamb-e que tengo hambre',
    )
    expect(sections[1].slides[3].title).toBe(
      'BigBlue vs MahomiesRidley4MooreJeffe',
    )
    expect(sections[1].slides[4].title).toBe('Love Thy Nabers vs Chalupa Batman')
    expect(sections[1].slides[5].title).toBe('Nix in 5 vs ramonguaraguao')
    expect(sections[1].heading).toBe('Week 14 matchup previews')
    expect(sections[1].previewWeek).toBe(14)
  })

  it('week 14 has results and week 15 matchup previews', () => {
    const sections = getWeekGraphicsSections(2026, 14)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'matchups'])
    expect(sections[0].slides.map((s) => s.id)).toEqual([
      'results-w14-m1',
      'results-w14-m2',
      'results-w14-m3',
      'results-w14-m4',
      'results-w14-m5',
      'results-w14-m6',
    ])
    expect(sections[0].slides[0].title).toBe(
      'Chase’n Dubs 172.24 - Team Name Hoes 116.44',
    )
    expect(sections[0].slides[1].title).toBe(
      'Wolf Pack 94.68 - Rubuilding 84.74',
    )
    expect(sections[0].slides[2].title).toBe(
      'Saints & Sinners 144.18 - A-Lamb-e que tengo hambre 125.68',
    )
    expect(sections[0].slides[3].title).toBe(
      'MahomiesRidley4MooreJeffe 184.48 - BigBlue 56.46',
    )
    expect(sections[0].slides[4].title).toBe(
      'Chalupa Batman 145.94 - Love Thy Nabers 112.46',
    )
    expect(sections[0].slides[5].title).toBe(
      'ramonguaraguao 169.04 - Nix in 5 124.36',
    )
    expect(sections[1].slides.map((s) => s.id)).toEqual([
      'vs-w15-m1',
      'vs-w15-m2',
      'vs-w15-m3',
      'vs-w15-m4',
    ])
    expect(sections[1].slides[0].title).toBe('Saints & Sinners vs Wolf Pack')
    expect(sections[1].slides[1].title).toBe('Nix in 5 vs MahomiesRidley4MooreJeffe')
    expect(sections[1].slides[2].title).toBe('Team Name Hoes vs Rubuilding')
    expect(sections[1].slides[3].title).toBe('BigBlue vs Love Thy Nabers')
    expect(sections[1].heading).toBe('Week 15 matchup previews')
    expect(sections[1].previewWeek).toBe(15)
  })

  it('week 15 has results and week 16 matchup previews', () => {
    const sections = getWeekGraphicsSections(2026, 15)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'matchups'])
    expect(sections[0].slides.map((s) => s.id)).toEqual([
      'results-w15-m1',
      'results-w15-m2',
      'results-w15-m3',
      'results-w15-m4',
    ])
    expect(sections[0].slides[0].title).toBe(
      'Saints & Sinners 143.70 - Wolf Pack 108.48',
    )
    expect(sections[0].slides[1].title).toBe(
      'MahomiesRidley4MooreJeffe 166.78 - Nix in 5 123.18',
    )
    expect(sections[0].slides[2].title).toBe(
      'Rubuilding 143.60 - Team Name Hoes 138.06',
    )
    expect(sections[0].slides[3].title).toBe(
      'Love Thy Nabers 117.20 - BigBlue 92.80',
    )
    expect(sections[1].slides.map((s) => s.id)).toEqual([
      'vs-w16-m1',
      'vs-w16-m2',
      'vs-w16-m3',
      'vs-w16-m4',
    ])
    expect(sections[1].slides[0].title).toBe('Saints & Sinners vs ramonguaraguao')
    expect(sections[1].slides[1].title).toBe(
      'Chase’n Dubs vs MahomiesRidley4MooreJeffe',
    )
    expect(sections[1].slides[2].title).toBe(
      'A-Lamb-e que tengo hambre vs Rubuilding',
    )
    expect(sections[1].slides[3].title).toBe('Love Thy Nabers vs Chalupa Batman')
    expect(sections[1].heading).toBe('Week 16 matchup previews')
    expect(sections[1].previewWeek).toBe(16)
  })

  it('flattens slides in section order', () => {
    const week1 = getWeekGraphicsSlides(2026, 1)
    expect(week1[0].id).toMatch(/^results-w1/)
    expect(week1[6].id).toMatch(/^vs-w1/)
    expect(week1[12].id).toMatch(/^vs-w2/)
    const week2 = getWeekGraphicsSlides(2026, 2)
    expect(week2[0].id).toMatch(/^results-w2/)
    expect(week2[6].id).toMatch(/^vs-w3/)
    const week3 = getWeekGraphicsSlides(2026, 3)
    expect(week3[6].id).toMatch(/^vs-w4/)
    const week4 = getWeekGraphicsSlides(2026, 4)
    expect(week4[6].id).toMatch(/^vs-w5/)
    const week5 = getWeekGraphicsSlides(2026, 5)
    expect(week5[0].id).toMatch(/^results-w5/)
    expect(week5[6].id).toMatch(/^vs-w6/)
    const week6 = getWeekGraphicsSlides(2026, 6)
    expect(week6[0].id).toMatch(/^results-w6/)
    expect(week6[6].id).toMatch(/^vs-w7/)
    const week7 = getWeekGraphicsSlides(2026, 7)
    expect(week7[0].id).toMatch(/^results-w7/)
    expect(week7[6].id).toMatch(/^vs-w8/)
    const week8 = getWeekGraphicsSlides(2026, 8)
    expect(week8[0].id).toMatch(/^results-w8/)
    expect(week8[6].id).toMatch(/^vs-w9/)
    const week9 = getWeekGraphicsSlides(2026, 9)
    expect(week9[0].id).toMatch(/^results-w9/)
    expect(week9[6].id).toMatch(/^vs-w10/)
    const week10 = getWeekGraphicsSlides(2026, 10)
    expect(week10[0].id).toMatch(/^results-w10/)
    expect(week10[6].id).toMatch(/^vs-w11/)
    const week11 = getWeekGraphicsSlides(2026, 11)
    expect(week11[0].id).toMatch(/^results-w11/)
    expect(week11[6].id).toMatch(/^vs-w12/)
    const week12 = getWeekGraphicsSlides(2026, 12)
    expect(week12[0].id).toMatch(/^results-w12/)
    expect(week12[6].id).toMatch(/^vs-w13/)
    const week13 = getWeekGraphicsSlides(2026, 13)
    expect(week13[0].id).toMatch(/^results-w13/)
    expect(week13[6].id).toMatch(/^vs-w14/)
    const week14 = getWeekGraphicsSlides(2026, 14)
    expect(week14[0].id).toMatch(/^results-w14/)
    expect(week14[6].id).toMatch(/^vs-w15/)
    const week15 = getWeekGraphicsSlides(2026, 15)
    expect(week15[0].id).toMatch(/^results-w15/)
    expect(week15[4].id).toMatch(/^vs-w16/)
    const week16 = getWeekGraphicsSlides(2026, 16)
    expect(week16[0].id).toMatch(/^results-w16/)
    expect(week16[6].id).toMatch(/^vs-w17/)
  })

  it('week 16 has results and week 17 matchup previews', () => {
    const sections = getWeekGraphicsSections(2026, 16)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'matchups'])
    expect(sections[0].slides.map((s) => s.id)).toEqual([
      'results-w16-m1',
      'results-w16-m2',
      'results-w16-m3',
      'results-w16-m4',
      'results-w16-m5',
      'results-w16-m6',
    ])
    expect(sections[0].slides[0].title).toBe(
      'Saints & Sinners 139.20 - ramonguaraguao 119.64',
    )
    expect(sections[1].slides.map((s) => s.id)).toEqual([
      'vs-w17-m1',
      'vs-w17-m2',
      'vs-w17-m3',
      'vs-w17-m4',
    ])
    expect(sections[1].slides[0].title).toBe(
      'Saints & Sinners vs MahomiesRidley4MooreJeffe',
    )
    expect(sections[1].heading).toBe('Week 17 matchup previews')
    expect(sections[1].previewWeek).toBe(17)
  })

  it('empty state for 2026 week 17 and 2025 week 5', () => {
    expect(getWeekGraphicsSections(2026, 17)).toEqual([])
    expect(getWeekGraphicsSections(2025, 5)).toEqual([])
    expect(weekGraphicsEmptyMessage(17)).toBe("Week 17 cards aren't posted yet.")
    expect(weekGraphicsEmptyMessage(5)).toBe("Week 5 cards aren't posted yet.")
  })

  it('defaults the graphics week to the latest week with a report or cards', () => {
    expect(latestGraphicsContentWeek(2026)).toBe(16)
    expect(weekHasPublishedGraphics(2026, 8)).toBe(true)
    expect(weekHasPublishedGraphics(2026, 9)).toBe(true)
    expect(weekHasPublishedGraphics(2026, 10)).toBe(true)
    expect(weekHasPublishedGraphics(2026, 11)).toBe(true)
    expect(weekHasPublishedGraphics(2026, 12)).toBe(true)
    expect(weekHasPublishedGraphics(2026, 13)).toBe(true)
    expect(weekHasPublishedGraphics(2026, 14)).toBe(true)
    expect(weekHasPublishedGraphics(2026, 15)).toBe(true)
    expect(weekHasPublishedGraphics(2026, 16)).toBe(true)
    expect(latestGraphicsContentWeek(2025)).toBeNull()
    expect(
      resolveGraphicsWeek({
        selectedWeek: 7,
        pinnedWeek: null,
        season: 2026,
      }),
    ).toBe(7)
    expect(
      resolveGraphicsWeek({
        selectedWeek: 5,
        pinnedWeek: null,
        season: 2026,
      }),
    ).toBe(5)
    expect(
      resolveGraphicsWeek({
        selectedWeek: 14,
        pinnedWeek: null,
        season: 2026,
      }),
    ).toBe(14)
    expect(
      resolveGraphicsWeek({
        selectedWeek: 15,
        pinnedWeek: null,
        season: 2026,
      }),
    ).toBe(15)
    expect(
      resolveGraphicsWeek({
        selectedWeek: 16,
        pinnedWeek: null,
        season: 2026,
      }),
    ).toBe(16)
    expect(
      resolveGraphicsWeek({
        selectedWeek: 17,
        pinnedWeek: null,
        season: 2026,
      }),
    ).toBe(16)
  })

  it('keeps an explicit empty week so the empty state can link back', () => {
    expect(
      resolveGraphicsWeek({
        selectedWeek: 6,
        pinnedWeek: 16,
        season: 2026,
      }),
    ).toBe(16)
    expect(
      resolveGraphicsWeek({
        selectedWeek: 7,
        pinnedWeek: null,
        season: 2019,
      }),
    ).toBe(7)
  })

  it('does not throw for week 18 or season 2019', () => {
    expect(() => getWeekGraphicsSections(2026, 18)).not.toThrow()
    expect(() => getWeekGraphicsSections(2019, 5)).not.toThrow()
    expect(getWeekGraphicsSections(2019, 18)).toEqual([])
    expect(getWeekGraphicsSlides(2019, 1)).toEqual([])
  })
})
