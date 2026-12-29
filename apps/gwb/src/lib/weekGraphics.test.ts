import { describe, expect, it } from 'vitest'
import {
  MUSE_CARD_SLIDE_SIZE,
  getWeekGraphicsSections,
  getWeekGraphicsSlides,
} from './weekGraphics'

describe('getWeekGraphicsSections week 4', () => {
  it('lists Results, Report, and Matchups for finished Week 4', () => {
    const sections = getWeekGraphicsSections(4)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'report', 'matchups'])
    expect(sections.map((s) => s.heading)).toEqual([
      'Results',
      'Report',
      'Matchups',
    ])
    const matchups = sections.find((s) => s.kind === 'matchups')
    expect(matchups?.slides).toHaveLength(6)
    expect(matchups?.slides[0]).toMatchObject({
      id: 'vs-w4-m1',
      basename: 'vs-w4-m1',
      title: 'Week 4 · Steven vs Narking',
      ...MUSE_CARD_SLIDE_SIZE,
    })
    expect(sections.find((s) => s.kind === 'results')?.slides).toHaveLength(6)
    expect(sections.find((s) => s.kind === 'report')?.slides).toHaveLength(16)
  })

  it('uses restored Week 1 deck titles from slide-headlines.json', () => {
    const report = getWeekGraphicsSections(1).find((s) => s.kind === 'report')
    expect(report?.slides[0]?.title).toBe('We Are So Back')
    expect(report?.slides[1]?.title).toBe('199.39: One Point From 200')
  })

  it('lists results, report, then Muse preview matchups for finished weeks 1–3', () => {
    for (const week of [1, 2, 3]) {
      const sections = getWeekGraphicsSections(week)
      expect(sections.map((s) => s.kind)).toEqual(['results', 'report', 'matchups'])
      const matchups = sections.find((s) => s.kind === 'matchups')
      expect(matchups?.slides).toHaveLength(6)
      expect(matchups?.slides[0]).toMatchObject(MUSE_CARD_SLIDE_SIZE)
      expect(sections.find((s) => s.kind === 'results')?.slides).toHaveLength(6)
    }
  })

  it('uses Week · team headlines for Fuse preview cards', () => {
    const matchups = getWeekGraphicsSections(3).find((s) => s.kind === 'matchups')
    expect(matchups?.slides[1]?.title).toBe('Week 3 · Hady vs Danny')
    expect(matchups?.slides.map((s) => s.id)).toEqual([
      'vs-w3-m1',
      'vs-w3-m2',
      'vs-w3-m3',
      'vs-w3-m4',
      'vs-w3-m5',
      'vs-w3-m6',
    ])
  })

  it('publishes the sixteen Week 4 recap slides in order', () => {
    const report = getWeekGraphicsSections(4).find((s) => s.kind === 'report')
    expect(report?.slides.map((s) => [s.id, s.title])).toEqual([
      ['w4-slide-01', 'The Frankie Zone Has Been Evacuated'],
      ['w4-slide-02', 'Steven 180.56 def Narking'],
      ['w4-slide-03', 'Mauricio 141.24 def Eric'],
      ['w4-slide-04', 'Frankie 144.80 def Kayser'],
      ['w4-slide-05', 'Danny 163.91 def Crooke'],
      ['w4-slide-06', 'Hady 141.65 def Manny'],
      ['w4-slide-07', 'Jamil 162.83 def Matt'],
      ['w4-slide-08', 'Kayser Mulligan #7: Good Mulligan, Lost Anyway'],
      ['w4-slide-09', 'Frankie Zone Temporarily Closed'],
      ['w4-slide-10', 'But One Very Nice Website'],
      ['w4-slide-11', 'Final Week 4 Scoring'],
      ['w4-slide-12', 'Stat of the Week: 0.03'],
      ['w4-slide-13', 'Standings After Week 4'],
      ['w4-slide-14', 'AI Hady Got Cooked'],
      ['w4-slide-15', 'Week 4 Awards'],
      ['w4-slide-16', 'Week 5: We Run It Back'],
    ])
  })

  it('lists Results, Report, and Matchups for finished Week 5', () => {
    const sections = getWeekGraphicsSections(5)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'report', 'matchups'])
    const matchups = sections.find((s) => s.kind === 'matchups')
    expect(matchups?.slides).toHaveLength(6)
    expect(matchups?.slides[0]).toMatchObject({
      id: 'vs-w5-m1',
      title: 'Week 5 · Crooke vs Steven',
      ...MUSE_CARD_SLIDE_SIZE,
    })
    expect(sections.find((s) => s.kind === 'results')?.slides).toHaveLength(6)
    expect(sections.find((s) => s.kind === 'report')?.slides).toHaveLength(16)
    expect(sections.find((s) => s.kind === 'results')?.slides[3]?.title).toBe(
      'FINAL: HADY TAKES IT',
    )
  })

  it('lists Results then Matchups for finished Week 6 at Muse card size', () => {
    const sections = getWeekGraphicsSections(6)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'report', 'matchups'])
    expect(sections.map((s) => s.heading)).toEqual([
      'Results',
      'Report',
      'Matchups',
    ])
    const matchups = sections.find((s) => s.kind === 'matchups')
    expect(matchups?.slides.map((s) => [s.id, s.basename, s.title])).toEqual([
      ['vs-w6-m1', 'vs-w6-m1', 'Crooke vs Manny'],
      ['vs-w6-m2', 'vs-w6-m2', 'Eric vs Steven'],
      ['vs-w6-m3', 'vs-w6-m3', 'Danny vs Frankie'],
      ['vs-w6-m4', 'vs-w6-m4', 'Narking vs Jamil'],
      ['vs-w6-m5', 'vs-w6-m5', 'Hady vs Matt'],
      ['vs-w6-m6', 'vs-w6-m6', 'Mauricio vs Kayser'],
    ])
    expect(matchups?.slides[0]).toMatchObject(MUSE_CARD_SLIDE_SIZE)
    const results = sections.find((s) => s.kind === 'results')
    expect(results?.slides).toHaveLength(6)
    expect(results?.slides[0]?.title).toBe('FINAL: CROOKE TAKES IT')
  })

  it('lists Results then Matchups for finished Week 7 at Muse card size', () => {
    const sections = getWeekGraphicsSections(7)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'report', 'matchups'])
    expect(sections.map((s) => s.heading)).toEqual([
      'Results',
      'Report',
      'Matchups',
    ])
    const matchups = sections.find((s) => s.kind === 'matchups')
    expect(matchups?.slides.map((s) => [s.id, s.basename, s.title])).toEqual([
      ['vs-w7-m1', 'vs-w7-m1', 'Eric vs Crooke'],
      ['vs-w7-m2', 'vs-w7-m2', 'Manny vs Frankie'],
      ['vs-w7-m3', 'vs-w7-m3', 'Steven vs Jamil'],
      ['vs-w7-m4', 'vs-w7-m4', 'Danny vs Matt'],
      ['vs-w7-m5', 'vs-w7-m5', 'Narking vs Kayser'],
      ['vs-w7-m6', 'vs-w7-m6', 'Mauricio vs Hady'],
    ])
    expect(matchups?.slides[0]).toMatchObject(MUSE_CARD_SLIDE_SIZE)
    const results = sections.find((s) => s.kind === 'results')
    expect(results?.slides.map((s) => [s.id, s.basename, s.title])).toEqual([
      ['results-w7-m1', 'results-w7-m1', 'Crooke beats Eric 136.45-110.86'],
      ['results-w7-m2', 'results-w7-m2', 'Frankie beats Manny 161.66-124.44'],
      ['results-w7-m3', 'results-w7-m3', 'Steven beats Jamil 187.82-163.40'],
      ['results-w7-m4', 'results-w7-m4', 'Matt beats Danny 139.98-135.83'],
      ['results-w7-m5', 'results-w7-m5', 'Narking beats Kayser 129.70-87.97'],
      ['results-w7-m6', 'results-w7-m6', 'Hady beats Mauricio 141.51-118.30'],
    ])
    expect(results?.slides[0]).toMatchObject(MUSE_CARD_SLIDE_SIZE)
  })

  it('lists Results then Matchups for finished Week 8 at Muse card size', () => {
    const sections = getWeekGraphicsSections(8)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'report', 'matchups'])
    expect(sections.map((s) => s.heading)).toEqual([
      'Results',
      'Report',
      'Matchups',
    ])
    const matchups = sections.find((s) => s.kind === 'matchups')
    expect(matchups?.slides.map((s) => [s.id, s.basename, s.title])).toEqual([
      ['vs-w8-m1', 'vs-w8-m1', 'Crooke vs Frankie'],
      ['vs-w8-m2', 'vs-w8-m2', 'Eric vs Jamil'],
      ['vs-w8-m3', 'vs-w8-m3', 'Manny vs Matt'],
      ['vs-w8-m4', 'vs-w8-m4', 'Kayser vs Steven'],
      ['vs-w8-m5', 'vs-w8-m5', 'Danny vs Mauricio'],
      ['vs-w8-m6', 'vs-w8-m6', 'Narking vs Hady'],
    ])
    expect(matchups?.slides[0]).toMatchObject(MUSE_CARD_SLIDE_SIZE)
    const results = sections.find((s) => s.kind === 'results')
    expect(results?.slides.map((s) => [s.id, s.basename, s.title])).toEqual([
      ['results-w8-m1', 'results-w8-m1', 'Frankie beats Crooke 234.85-116.83'],
      ['results-w8-m2', 'results-w8-m2', 'Eric beats Jamil 162.00-141.62'],
      ['results-w8-m3', 'results-w8-m3', 'Matt beats Manny 151.46-97.85'],
      ['results-w8-m4', 'results-w8-m4', 'Steven beats Kayser 137.64-94.32'],
      ['results-w8-m5', 'results-w8-m5', 'Mauricio beats Danny 121.69-112.27'],
      ['results-w8-m6', 'results-w8-m6', 'Hady beats Narking 179.93-97.97'],
    ])
    expect(results?.slides[0]).toMatchObject(MUSE_CARD_SLIDE_SIZE)
  })

  it('lists Results then Matchups for finished Week 9 at Muse card size', () => {
    const sections = getWeekGraphicsSections(9)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'report', 'matchups'])
    expect(sections.map((s) => s.heading)).toEqual([
      'Results',
      'Report',
      'Matchups',
    ])
    const matchups = sections.find((s) => s.kind === 'matchups')
    expect(matchups?.slides.map((s) => [s.id, s.basename, s.title])).toEqual([
      ['vs-w9-m1', 'vs-w9-m1', 'Crooke vs Jamil'],
      ['vs-w9-m2', 'vs-w9-m2', 'Frankie vs Matt'],
      ['vs-w9-m3', 'vs-w9-m3', 'Kayser vs Eric'],
      ['vs-w9-m4', 'vs-w9-m4', 'Mauricio vs Manny'],
      ['vs-w9-m5', 'vs-w9-m5', 'Hady vs Steven'],
      ['vs-w9-m6', 'vs-w9-m6', 'Danny vs Narking'],
    ])
    expect(matchups?.slides[0]).toMatchObject(MUSE_CARD_SLIDE_SIZE)
    const results = sections.find((s) => s.kind === 'results')
    expect(results?.slides.map((s) => [s.id, s.basename, s.title])).toEqual([
      ['results-w9-m1', 'results-w9-m1', 'Crooke beats Jamil 212.03-168.18'],
      ['results-w9-m2', 'results-w9-m2', 'Matt beats Frankie 151.58-125.26'],
      ['results-w9-m3', 'results-w9-m3', 'Eric beats Kayser 127.45-89.08'],
      ['results-w9-m4', 'results-w9-m4', 'Manny beats Mauricio 136.11-110.89'],
      ['results-w9-m5', 'results-w9-m5', 'Hady beats Steven 132.83-114.13'],
      ['results-w9-m6', 'results-w9-m6', 'Danny beats Narking 156.01-118.34'],
    ])
    expect(results?.slides[0]).toMatchObject(MUSE_CARD_SLIDE_SIZE)
    expect(sections[0]?.slides[0]?.id).toBe('results-w9-m1')
    expect(getWeekGraphicsSlides(9)[0]?.id).toBe('results-w9-m1')
  })

  it('lists Results then Matchups for finished Week 10 at Muse card size', () => {
    const sections = getWeekGraphicsSections(10)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'report', 'matchups'])
    expect(sections.map((s) => s.heading)).toEqual([
      'Results',
      'Report',
      'Matchups',
    ])
    const matchups = sections.find((s) => s.kind === 'matchups')
    expect(matchups?.slides.map((s) => [s.id, s.basename, s.title])).toEqual([
      ['vs-w10-m1', 'vs-w10-m1', 'Crooke vs Matt'],
      ['vs-w10-m2', 'vs-w10-m2', 'Kayser vs Jamil'],
      ['vs-w10-m3', 'vs-w10-m3', 'Mauricio vs Frankie'],
      ['vs-w10-m4', 'vs-w10-m4', 'Eric vs Hady'],
      ['vs-w10-m5', 'vs-w10-m5', 'Narking vs Manny'],
      ['vs-w10-m6', 'vs-w10-m6', 'Danny vs Steven'],
    ])
    expect(matchups?.slides[0]).toMatchObject(MUSE_CARD_SLIDE_SIZE)
    const results = sections.find((s) => s.kind === 'results')
    expect(results?.slides.map((s) => [s.id, s.basename, s.title])).toEqual([
      ['results-w10-m1', 'results-w10-m1', 'Matt beats Crooke 198.73-166.04'],
      ['results-w10-m2', 'results-w10-m2', 'Kayser beats Jamil 108.58-105.98'],
      ['results-w10-m3', 'results-w10-m3', 'Mauricio beats Frankie 195.10-135.40'],
      ['results-w10-m4', 'results-w10-m4', 'Hady beats Eric 187.16-168.88'],
      ['results-w10-m5', 'results-w10-m5', 'Manny beats Narking 188.22-139.86'],
      ['results-w10-m6', 'results-w10-m6', 'Steven beats Danny 147.78-111.08'],
    ])
    expect(results?.slides[0]).toMatchObject(MUSE_CARD_SLIDE_SIZE)
    expect(sections[0]?.slides[0]?.id).toBe('results-w10-m1')
    expect(getWeekGraphicsSlides(10)[0]?.id).toBe('results-w10-m1')
  })

  it('lists Results then Matchups for finished Week 11 at Muse card size', () => {
    const sections = getWeekGraphicsSections(11)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'report', 'matchups'])
    expect(sections.map((s) => s.heading)).toEqual([
      'Results',
      'Report',
      'Matchups',
    ])
    const results = sections.find((s) => s.kind === 'results')
    expect(results?.slides.map((s) => [s.id, s.basename, s.title])).toEqual([
      ['results-w11-m1', 'results-w11-m1', 'Crooke beats Kayser 143.00-115.88'],
      ['results-w11-m2', 'results-w11-m2', 'Mauricio beats Matt 153.42-143.87'],
      ['results-w11-m3', 'results-w11-m3', 'Hady beats Jamil 113.49-83.91'],
      ['results-w11-m4', 'results-w11-m4', 'Narking beats Frankie 142.38-84.40'],
      ['results-w11-m5', 'results-w11-m5', 'Eric beats Danny 170.68-106.77'],
      ['results-w11-m6', 'results-w11-m6', 'Manny beats Steven 154.61-114.96'],
    ])
    expect(results?.slides[0]).toMatchObject(MUSE_CARD_SLIDE_SIZE)
    const matchups = sections.find((s) => s.kind === 'matchups')
    expect(matchups?.slides.map((s) => [s.id, s.basename, s.title])).toEqual([
      ['vs-w11-m1', 'vs-w11-m1', 'Kayser vs Crooke'],
      ['vs-w11-m2', 'vs-w11-m2', 'Mauricio vs Matt'],
      ['vs-w11-m3', 'vs-w11-m3', 'Hady vs Jamil'],
      ['vs-w11-m4', 'vs-w11-m4', 'Narking vs Frankie'],
      ['vs-w11-m5', 'vs-w11-m5', 'Danny vs Eric'],
      ['vs-w11-m6', 'vs-w11-m6', 'Steven vs Manny'],
    ])
    expect(matchups?.slides[0]).toMatchObject(MUSE_CARD_SLIDE_SIZE)
    expect(sections[0]?.slides[0]?.id).toBe('results-w11-m1')
    expect(getWeekGraphicsSlides(11)[0]?.id).toBe('results-w11-m1')
  })

  it('lists Results then Matchups for finished Week 12 at Muse card size', () => {
    const sections = getWeekGraphicsSections(12)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'report', 'matchups'])
    expect(sections.map((s) => s.heading)).toEqual([
      'Results',
      'Report',
      'Matchups',
    ])
    const results = sections.find((s) => s.kind === 'results')
    expect(results?.slides.map((s) => [s.id, s.basename, s.title])).toEqual([
      ['results-w12-m1', 'results-w12-m1', 'Mauricio beats Crooke 142.07-117.48'],
      ['results-w12-m2', 'results-w12-m2', 'Hady beats Kayser 190.66-112.78'],
      ['results-w12-m3', 'results-w12-m3', 'Matt beats Narking 159.53-127.59'],
      ['results-w12-m4', 'results-w12-m4', 'Jamil beats Danny 195.14-156.39'],
      ['results-w12-m5', 'results-w12-m5', 'Steven beats Frankie 184.92-43.55'],
      ['results-w12-m6', 'results-w12-m6', 'Manny beats Eric 166.92-125.60'],
    ])
    expect(results?.slides[0]).toMatchObject(MUSE_CARD_SLIDE_SIZE)
    const matchups = sections.find((s) => s.kind === 'matchups')
    expect(matchups?.slides.map((s) => [s.id, s.basename, s.title])).toEqual([
      ['vs-w12-m1', 'vs-w12-m1', 'Mauricio vs Crooke'],
      ['vs-w12-m2', 'vs-w12-m2', 'Kayser vs Hady'],
      ['vs-w12-m3', 'vs-w12-m3', 'Narking vs Matt'],
      ['vs-w12-m4', 'vs-w12-m4', 'Danny vs Jamil'],
      ['vs-w12-m5', 'vs-w12-m5', 'Steven vs Frankie'],
      ['vs-w12-m6', 'vs-w12-m6', 'Eric vs Manny'],
    ])
    expect(matchups?.slides[0]).toMatchObject(MUSE_CARD_SLIDE_SIZE)
    expect(sections[0]?.slides[0]?.id).toBe('results-w12-m1')
    expect(getWeekGraphicsSlides(12)[0]?.id).toBe('results-w12-m1')
  })

  it('lists Results then Matchups for finished Week 13 at Muse card size', () => {
    const sections = getWeekGraphicsSections(13)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'report', 'matchups'])
    expect(sections.map((s) => s.heading)).toEqual([
      'Results',
      'Report',
      'Matchups',
    ])
    const results = sections.find((s) => s.kind === 'results')
    expect(results?.slides.map((s) => [s.id, s.basename, s.title])).toEqual([
      ['results-w13-m1', 'results-w13-m1', 'Crooke beats Hady 91.45-87.25'],
      ['results-w13-m2', 'results-w13-m2', 'Narking beats Mauricio 172.74-166.19'],
      ['results-w13-m3', 'results-w13-m3', 'Danny beats Kayser 102.98-72.24'],
      ['results-w13-m4', 'results-w13-m4', 'Matt beats Steven 144.34-54.00'],
      ['results-w13-m5', 'results-w13-m5', 'Manny beats Jamil 174.98-116.98'],
      ['results-w13-m6', 'results-w13-m6', 'Eric beats Frankie 157.75-129.40'],
    ])
    expect(results?.slides[0]).toMatchObject(MUSE_CARD_SLIDE_SIZE)
    const matchups = sections.find((s) => s.kind === 'matchups')
    expect(matchups?.slides.map((s) => [s.id, s.basename, s.title])).toEqual([
      ['vs-w13-m1', 'vs-w13-m1', 'Hady vs Crooke'],
      ['vs-w13-m2', 'vs-w13-m2', 'Mauricio vs Narking'],
      ['vs-w13-m3', 'vs-w13-m3', 'Danny vs Kayser'],
      ['vs-w13-m4', 'vs-w13-m4', 'Steven vs Matt'],
      ['vs-w13-m5', 'vs-w13-m5', 'Manny vs Jamil'],
      ['vs-w13-m6', 'vs-w13-m6', 'Eric vs Frankie'],
    ])
    expect(matchups?.slides[0]).toMatchObject(MUSE_CARD_SLIDE_SIZE)
    expect(sections[0]?.slides[0]?.id).toBe('results-w13-m1')
    expect(getWeekGraphicsSlides(13)[0]?.id).toBe('results-w13-m1')
  })

  it('lists Week 15 playoff preview matchups at Muse card size', () => {
    const sections = getWeekGraphicsSections(15)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'report', 'matchups'])
    expect(sections.map((s) => s.heading)).toEqual([
      'Results',
      'Report',
      'Matchups',
    ])
    const report = sections.find((s) => s.kind === 'report')
    expect(report?.slides).toHaveLength(16)
    const matchups = sections.find((s) => s.kind === 'matchups')
    expect(matchups?.slides.map((s) => [s.id, s.basename, s.title])).toEqual([
      ['vs-w15-m1', 'vs-w15-m1', 'Manny vs Mauricio'],
      ['vs-w15-m2', 'vs-w15-m2', 'Matt vs Eric'],
      ['vs-w15-m3', 'vs-w15-m3', 'Danny vs Narking'],
      ['vs-w15-m4', 'vs-w15-m4', 'Crooke vs Jamil'],
    ])
    expect(matchups?.slides[0]).toMatchObject(MUSE_CARD_SLIDE_SIZE)
    expect(getWeekGraphicsSlides(15)[0]?.id).toBe('results-w15-m1')
    expect(
      getWeekGraphicsSlides(15)
        .filter((s) => s.id.startsWith('vs-w15-'))
        .map((s) => s.id),
    ).toEqual(['vs-w15-m1', 'vs-w15-m2', 'vs-w15-m3', 'vs-w15-m4'])
  })

  it('lists Results, Report, and Matchups for finished Week 14 at Muse card size', () => {
    const sections = getWeekGraphicsSections(14)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'report', 'matchups'])
    expect(sections.map((s) => s.heading)).toEqual([
      'Results',
      'Report',
      'Matchups',
    ])
    const matchups = sections.find((s) => s.kind === 'matchups')
    expect(matchups?.slides).toHaveLength(6)
    expect(matchups?.slides[0]?.id).toBe('vs-w14-m1')
    const results = sections.find((s) => s.kind === 'results')
    expect(results?.slides.map((s) => [s.id, s.basename, s.title])).toEqual([
      ['results-w14-m1', 'results-w14-m1', 'Narking beats Crooke 182.38-90.32'],
      ['results-w14-m2', 'results-w14-m2', 'Hady beats Danny 173.34-132.43'],
      ['results-w14-m3', 'results-w14-m3', 'Steven beats Mauricio 175.94-154.25'],
      ['results-w14-m4', 'results-w14-m4', 'Manny beats Kayser 180.17-97.45'],
      ['results-w14-m5', 'results-w14-m5', 'Eric beats Matt 177.79-171.55'],
      ['results-w14-m6', 'results-w14-m6', 'Frankie beats Jamil 116.84-116.58'],
    ])
    expect(results?.slides[0]).toMatchObject(MUSE_CARD_SLIDE_SIZE)
    expect(sections[0]?.slides[0]?.id).toBe('results-w14-m1')
    expect(getWeekGraphicsSlides(14)[0]?.id).toBe('results-w14-m1')
  })

  it('lists Results, Report, and Matchups for finished Week 15 at Muse card size', () => {
    const sections = getWeekGraphicsSections(15)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'report', 'matchups'])
    expect(sections.map((s) => s.heading)).toEqual([
      'Results',
      'Report',
      'Matchups',
    ])
    const results = sections.find((s) => s.kind === 'results')
    expect(results?.slides.map((s) => [s.id, s.basename, s.title])).toEqual([
      ['results-w15-m1', 'results-w15-m1', 'Manny beats Mauricio 153.90-153.38'],
      ['results-w15-m2', 'results-w15-m2', 'Matt beats Eric 199.33-126.51'],
      ['results-w15-m4', 'results-w15-m4', 'Narking beats Danny 126.71-112.59'],
      ['results-w15-m5', 'results-w15-m5', 'Jamil beats Crooke 157.71-119.85'],
    ])
    expect(results?.slides[0]).toMatchObject(MUSE_CARD_SLIDE_SIZE)
    expect(sections[0]?.slides[0]?.id).toBe('results-w15-m1')
    expect(getWeekGraphicsSlides(15)[0]?.id).toBe('results-w15-m1')
  })

  it('lists Results, Report, and Matchups for finished Week 16 at Muse card size', () => {
    const sections = getWeekGraphicsSections(16)
    expect(sections.map((s) => s.kind)).toEqual(['results', 'report', 'matchups'])
    expect(sections.map((s) => s.heading)).toEqual([
      'Results',
      'Report',
      'Matchups',
    ])
    const results = sections.find((s) => s.kind === 'results')
    expect(results?.slides.map((s) => [s.id, s.basename, s.title])).toEqual([
      ['results-w16-m1', 'results-w16-m1', 'Hady beats Manny 157.95-142.84'],
      ['results-w16-m2', 'results-w16-m2', 'Matt beats Steven 149.00-138.44'],
      ['results-w16-m3', 'results-w16-m3', 'Eric beats Mauricio 142.59-121.63'],
      ['results-w16-m4', 'results-w16-m4', 'Kayser beats Danny 109.20-107.15'],
      ['results-w16-m5', 'results-w16-m5', 'Crooke beats Frankie 146.54-131.94'],
      ['results-w16-m6', 'results-w16-m6', 'Jamil beats Narking 115.59-94.70'],
    ])
    expect(results?.slides[0]).toMatchObject(MUSE_CARD_SLIDE_SIZE)
    const report = sections.find((s) => s.kind === 'report')
    expect(report?.slides).toHaveLength(16)
    expect(report?.slides[0]?.id).toBe('w16-slide-01')
    const matchups = sections.find((s) => s.kind === 'matchups')
    expect(matchups?.slides.map((s) => [s.id, s.basename, s.title])).toEqual([
      ['vs-w16-m1', 'vs-w16-m1', 'Hady vs Manny'],
      ['vs-w16-m2', 'vs-w16-m2', 'Steven vs Matt'],
      ['vs-w16-m3', 'vs-w16-m3', 'Mauricio vs Eric'],
      ['vs-w16-m4', 'vs-w16-m4', 'Danny vs Kayser'],
      ['vs-w16-m5', 'vs-w16-m5', 'Crooke vs Frankie'],
      ['vs-w16-m6', 'vs-w16-m6', 'Narking vs Jamil'],
    ])
    expect(sections[0]?.slides[0]?.id).toBe('results-w16-m1')
    expect(getWeekGraphicsSlides(16)[0]?.id).toBe('results-w16-m1')
  })

  it('includes 16 report slides for finished weeks 6–14', () => {
    for (const week of [6, 10, 14]) {
      const report = getWeekGraphicsSections(week).find((s) => s.kind === 'report')
      expect(report?.slides).toHaveLength(16)
      expect(report?.slides[0]?.id).toBe(`w${week}-slide-01`)
    }
  })

  it('publishes the six final result cards with approved headlines', () => {
    const results = getWeekGraphicsSections(4).find((s) => s.kind === 'results')
    expect(results?.slides.map((s) => [s.id, s.title])).toEqual([
      ['results-w4-m1', 'FINAL: STEVEN TAKES IT'],
      ['results-w4-m2', 'FINAL: FRANKIE TAKES IT'],
      ['results-w4-m3', 'FINAL: Hady TAKES IT'],
      ['results-w4-m4', 'FINAL: JAMIL TAKES IT'],
      ['results-w4-m5', 'FINAL: MAURICIO TAKES IT'],
      ['results-w4-m6', 'FINAL: DANNY TAKES IT'],
    ])
  })
})
