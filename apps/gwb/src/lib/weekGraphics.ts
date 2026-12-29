import type { PublishedSlide } from './publishedSlides'
import { HELD_BACK_SLIDES } from './publishedSlides'
import { slideHeadline } from './slideHeadlines'

export type GraphicsSectionKind = 'matchups' | 'results' | 'report'

export type WeekGraphicsSection = {
  kind: GraphicsSectionKind
  heading: string
  slides: PublishedSlide[]
}

const HELD = new Set(HELD_BACK_SLIDES.map((s) => s.id))

function publish(slides: PublishedSlide[]): PublishedSlide[] {
  return slides.filter((s) => !HELD.has(s.id))
}

/** Finished week: results (and report) first, preview matchups last; upcoming weeks may be matchups only. */
export function getWeekGraphicsSlides(week: number): PublishedSlide[] {
  return getWeekGraphicsSections(week).flatMap((s) => s.slides)
}

export function getWeekGraphicsSections(week: number): WeekGraphicsSection[] {
  const sections: WeekGraphicsSection[] = []

  const matchupsByWeek: Record<number, PublishedSlide[]> = {
    1: publish(WEEK_1_MATCHUPS),
    2: publish(WEEK_2_MATCHUPS),
    3: publish(WEEK_3_MATCHUPS),
    4: publish(WEEK_4_MATCHUPS),
    5: publish(WEEK_5_MATCHUPS),
    6: publish(WEEK_6_MATCHUPS),
    7: publish(WEEK_7_MATCHUPS),
    8: publish(WEEK_8_MATCHUPS),
    9: publish(WEEK_9_MATCHUPS),
    10: publish(WEEK_10_MATCHUPS),
    11: publish(WEEK_11_MATCHUPS),
    12: publish(WEEK_12_MATCHUPS),
    13: publish(WEEK_13_MATCHUPS),
    14: publish(WEEK_14_MATCHUPS),
    15: publish(WEEK_15_MATCHUPS),
    16: publish(WEEK_16_MATCHUPS),
  }
  const resultsByWeek: Record<number, PublishedSlide[]> = {
    1: publish(RESULTS_W1),
    2: publish(RESULTS_W2),
    3: publish(RESULTS_W3),
    4: publish(RESULTS_W4),
    5: publish(RESULTS_W5),
    6: publish(RESULTS_W6),
    7: publish(RESULTS_W7),
    8: publish(RESULTS_W8),
    9: publish(RESULTS_W9),
    10: publish(RESULTS_W10),
    11: publish(RESULTS_W11),
    12: publish(RESULTS_W12),
    13: publish(RESULTS_W13),
    14: publish(RESULTS_W14),
    15: publish(RESULTS_W15),
    16: publish(RESULTS_W16),
  }
  const results = resultsByWeek[week]
  if (results?.length) {
    sections.push({ kind: 'results', heading: 'Results', slides: results })
  }

  const reportByWeek: Record<number, PublishedSlide[]> = {
    1: publish(WEEK_1_REPORT),
    2: publish(WEEK_2_REPORT),
    3: publish(WEEK_3_REPORT),
    4: publish(WEEK_4_REPORT),
    5: publish(WEEK_5_REPORT),
    6: publish(WEEK_6_REPORT),
    7: publish(WEEK_7_REPORT),
    8: publish(WEEK_8_REPORT),
    9: publish(WEEK_9_REPORT),
    10: publish(WEEK_10_REPORT),
    11: publish(WEEK_11_REPORT),
    12: publish(WEEK_12_REPORT),
    13: publish(WEEK_13_REPORT),
    14: publish(WEEK_14_REPORT),
    15: publish(WEEK_15_REPORT),
    16: publish(WEEK_16_REPORT),
  }
  const report = reportByWeek[week]
  if (report?.length) {
    sections.push({ kind: 'report', heading: 'Report', slides: report })
  }

  const matchups = matchupsByWeek[week]
  if (matchups?.length) {
    sections.push({ kind: 'matchups', heading: 'Matchups', slides: matchups })
  }

  return sections
}

/** Recap deck slides (wN-slide-NN) — 4:5 at 1080×1350. */
const RECAP_SLIDE_SIZE = { width: 1080, height: 1350 }

/** Muse designer result / matchup cards — 5:7 at 1000×1400. */
export const MUSE_CARD_SLIDE_SIZE = { width: 1000, height: 1400 }

function titled(
  id: string,
  fallback: string,
  size: { width: number; height: number } = RECAP_SLIDE_SIZE,
): PublishedSlide {
  return {
    id,
    title: slideHeadline(id, fallback),
    basename: id,
    ...size,
  }
}

function w4(id: string, title: string): PublishedSlide {
  return titled(id, title)
}

function reportSlide(week: 1 | 2 | 3, index: number, title: string): PublishedSlide {
  const id = `w${week}-slide-${String(index).padStart(2, '0')}`
  return titled(id, title)
}

function finalReportDeck(week: 1 | 2 | 3, titles: string[]): PublishedSlide[] {
  return titles.map((title, i) => reportSlide(week, i + 1, title))
}

const WEEK_1_REPORT: PublishedSlide[] = finalReportDeck(1, [
  'We are so back',
  'Slide 2',
  'Slide 3',
  'Slide 4',
  'Slide 5',
  'Slide 6',
  'Slide 7',
  'Slide 8',
  'Slide 9',
  'Slide 10',
  'Slide 11',
  'Slide 12',
  'Slide 13',
  'Slide 14',
  'Slide 15',
  'Slide 16',
])

const WEEK_2_REPORT: PublishedSlide[] = finalReportDeck(2, [
  'Week 2 final report',
  'Slide 2',
  'Slide 3',
  'Slide 4',
  'Slide 5',
  'Slide 6',
  'Slide 7',
  'Slide 8',
  'Slide 9',
  'Slide 10',
  'Slide 11',
  'Slide 12',
  'Slide 13',
  'Slide 14',
  'Slide 15',
  'Slide 16',
])

const WEEK_3_REPORT: PublishedSlide[] = finalReportDeck(3, [
  'Week 3 final report',
  'Slide 2',
  'Slide 3',
  'Slide 4',
  'Slide 5',
  'Slide 6',
  'Slide 7',
  'Slide 8',
  'Slide 9',
  'Slide 10',
  'Slide 11',
  'Slide 12',
  'Slide 13',
  'Slide 14',
  'Slide 15',
  'Slide 16',
])

function vs(id: string, title: string): PublishedSlide {
  return titled(id, title, MUSE_CARD_SLIDE_SIZE)
}

function result(id: string, title: string): PublishedSlide {
  return titled(id, title, MUSE_CARD_SLIDE_SIZE)
}

const WEEK_1_MATCHUPS: PublishedSlide[] = [
  vs('vs-w1-m1', 'Mauricio vs Crooke'),
  vs('vs-w1-m2', 'Kayser vs Hady'),
  vs('vs-w1-m3', 'Matt vs Narking'),
  vs('vs-w1-m4', 'Jamil vs Danny'),
  vs('vs-w1-m5', 'Steven vs Frankie'),
  vs('vs-w1-m6', 'Manny vs Eric'),
]

const WEEK_2_MATCHUPS: PublishedSlide[] = [
  vs('vs-w2-m1', 'Hady vs Crooke'),
  vs('vs-w2-m2', 'Narking vs Mauricio'),
  vs('vs-w2-m3', 'Kayser vs Danny'),
  vs('vs-w2-m4', 'Steven vs Matt'),
  vs('vs-w2-m5', 'Manny vs Jamil'),
  vs('vs-w2-m6', 'Eric vs Frankie'),
]

const WEEK_3_MATCHUPS: PublishedSlide[] = [
  vs('vs-w3-m1', 'Crooke vs Narking'),
  vs('vs-w3-m2', 'Hady vs Danny'),
  vs('vs-w3-m3', 'Steven vs Mauricio'),
  vs('vs-w3-m4', 'Kayser vs Manny'),
  vs('vs-w3-m5', 'Eric vs Matt'),
  vs('vs-w3-m6', 'Jamil vs Frankie'),
]

const WEEK_4_MATCHUPS: PublishedSlide[] = [
  vs('vs-w4-m1', 'Steven vs Narking'),
  vs('vs-w4-m2', 'Frankie vs Kayser'),
  vs('vs-w4-m3', 'Hady vs Manny'),
  vs('vs-w4-m4', 'Jamil vs Matt'),
  vs('vs-w4-m5', 'Mauricio vs Eric'),
  vs('vs-w4-m6', 'Danny vs Crooke'),
]

const WEEK_5_MATCHUPS: PublishedSlide[] = [
  vs('vs-w5-m1', 'Crooke vs Steven'),
  vs('vs-w5-m2', 'Danny vs Manny'),
  vs('vs-w5-m3', 'Eric vs Narking'),
  vs('vs-w5-m4', 'Hady vs Frankie'),
  vs('vs-w5-m5', 'Mauricio vs Jamil'),
  vs('vs-w5-m6', 'Matt vs Kayser'),
]

const WEEK_6_MATCHUPS: PublishedSlide[] = [
  vs('vs-w6-m1', 'Crooke vs Manny'),
  vs('vs-w6-m2', 'Eric vs Steven'),
  vs('vs-w6-m3', 'Danny vs Frankie'),
  vs('vs-w6-m4', 'Narking vs Jamil'),
  vs('vs-w6-m5', 'Hady vs Matt'),
  vs('vs-w6-m6', 'Mauricio vs Kayser'),
]

const WEEK_7_MATCHUPS: PublishedSlide[] = [
  vs('vs-w7-m1', 'Eric vs Crooke'),
  vs('vs-w7-m2', 'Manny vs Frankie'),
  vs('vs-w7-m3', 'Steven vs Jamil'),
  vs('vs-w7-m4', 'Danny vs Matt'),
  vs('vs-w7-m5', 'Narking vs Kayser'),
  vs('vs-w7-m6', 'Mauricio vs Hady'),
]

const WEEK_8_MATCHUPS: PublishedSlide[] = [
  vs('vs-w8-m1', 'Crooke vs Frankie'),
  vs('vs-w8-m2', 'Eric vs Jamil'),
  vs('vs-w8-m3', 'Manny vs Matt'),
  vs('vs-w8-m4', 'Kayser vs Steven'),
  vs('vs-w8-m5', 'Danny vs Mauricio'),
  vs('vs-w8-m6', 'Narking vs Hady'),
]

const WEEK_9_MATCHUPS: PublishedSlide[] = [
  vs('vs-w9-m1', 'Crooke vs Jamil'),
  vs('vs-w9-m2', 'Frankie vs Matt'),
  vs('vs-w9-m3', 'Kayser vs Eric'),
  vs('vs-w9-m4', 'Mauricio vs Manny'),
  vs('vs-w9-m5', 'Hady vs Steven'),
  vs('vs-w9-m6', 'Danny vs Narking'),
]

const WEEK_10_MATCHUPS: PublishedSlide[] = [
  vs('vs-w10-m1', 'Crooke vs Matt'),
  vs('vs-w10-m2', 'Kayser vs Jamil'),
  vs('vs-w10-m3', 'Mauricio vs Frankie'),
  vs('vs-w10-m4', 'Eric vs Hady'),
  vs('vs-w10-m5', 'Narking vs Manny'),
  vs('vs-w10-m6', 'Danny vs Steven'),
]

const WEEK_11_MATCHUPS: PublishedSlide[] = [
  vs('vs-w11-m1', 'Kayser vs Crooke'),
  vs('vs-w11-m2', 'Mauricio vs Matt'),
  vs('vs-w11-m3', 'Hady vs Jamil'),
  vs('vs-w11-m4', 'Narking vs Frankie'),
  vs('vs-w11-m5', 'Danny vs Eric'),
  vs('vs-w11-m6', 'Steven vs Manny'),
]

const WEEK_12_MATCHUPS: PublishedSlide[] = [
  vs('vs-w12-m1', 'Mauricio vs Crooke'),
  vs('vs-w12-m2', 'Kayser vs Hady'),
  vs('vs-w12-m3', 'Narking vs Matt'),
  vs('vs-w12-m4', 'Danny vs Jamil'),
  vs('vs-w12-m5', 'Steven vs Frankie'),
  vs('vs-w12-m6', 'Eric vs Manny'),
]

const WEEK_13_MATCHUPS: PublishedSlide[] = [
  vs('vs-w13-m1', 'Hady vs Crooke'),
  vs('vs-w13-m2', 'Mauricio vs Narking'),
  vs('vs-w13-m3', 'Danny vs Kayser'),
  vs('vs-w13-m4', 'Steven vs Matt'),
  vs('vs-w13-m5', 'Manny vs Jamil'),
  vs('vs-w13-m6', 'Eric vs Frankie'),
]



const WEEK_14_MATCHUPS: PublishedSlide[] = [
  vs('vs-w14-m1', 'Narking vs Crooke'),
  vs('vs-w14-m2', 'Danny vs Hady'),
  vs('vs-w14-m3', 'Mauricio vs Steven'),
  vs('vs-w14-m4', 'Kayser vs Manny'),
  vs('vs-w14-m5', 'Eric vs Matt'),
  vs('vs-w14-m6', 'Jamil vs Frankie'),
]

const WEEK_16_MATCHUPS: PublishedSlide[] = [
  vs('vs-w16-m1', 'Hady vs Manny'),
  vs('vs-w16-m2', 'Steven vs Matt'),
  vs('vs-w16-m3', 'Mauricio vs Eric'),
  vs('vs-w16-m4', 'Danny vs Kayser'),
  vs('vs-w16-m5', 'Crooke vs Frankie'),
  vs('vs-w16-m6', 'Narking vs Jamil'),
]

const WEEK_15_MATCHUPS: PublishedSlide[] = [
  vs('vs-w15-m1', 'Manny vs Mauricio'),
  vs('vs-w15-m2', 'Matt vs Eric'),
  vs('vs-w15-m3', 'Danny vs Narking'),
  vs('vs-w15-m4', 'Crooke vs Jamil'),
]

const WEEK_4_REPORT: PublishedSlide[] = [
  w4('w4-slide-01', 'The Frankie Zone Has Been Evacuated'),
  w4('w4-slide-02', 'Steven 180.56 def Narking'),
  w4('w4-slide-03', 'Mauricio 141.24 def Eric'),
  w4('w4-slide-04', 'Frankie 144.80 def Kayser'),
  w4('w4-slide-05', 'Danny 163.91 def Crooke'),
  w4('w4-slide-06', 'Hady 141.65 def Manny'),
  w4('w4-slide-07', 'Jamil 162.83 def Matt'),
  w4('w4-slide-08', 'Kayser Mulligan #7: Good Mulligan, Lost Anyway'),
  w4('w4-slide-09', 'Frankie Zone Temporarily Closed'),
  w4('w4-slide-10', 'But One Very Nice Website'),
  w4('w4-slide-11', 'Final Week 4 Scoring'),
  w4('w4-slide-12', 'Stat of the Week: 0.03'),
  w4('w4-slide-13', 'Standings After Week 4'),
  w4('w4-slide-14', 'AI Hady Got Cooked'),
  w4('w4-slide-15', 'Week 4 Awards'),
  w4('w4-slide-16', 'Week 5: We Run It Back'),
]

const RESULTS_W1: PublishedSlide[] = [
  result('results-w1-m1', 'Mauricio 137.1 – Crooke 124.5'),
  result('results-w1-m2', 'Kayser 138.7 – Hady 119.4'),
  result('results-w1-m3', 'Matt 175.1 – Narking 158.2'),
  result('results-w1-m4', 'Jamil 171.7 – Danny 111.9'),
  result('results-w1-m5', 'Steven 199.4 – Frankie 135.4'),
  result('results-w1-m6', 'Manny 133.2 – Eric 129.1'),
]

const RESULTS_W2: PublishedSlide[] = [
  result('results-w2-m1', 'Hady 151.0 – Crooke 123.7'),
  result('results-w2-m2', 'Narking 131.9 – Mauricio 99.8'),
  result('results-w2-m3', 'Kayser 170.9 – Danny 143.0'),
  result('results-w2-m4', 'Steven 134.9 – Matt 130.5'),
  result('results-w2-m5', 'Manny 184.0 – Jamil 138.9'),
  result('results-w2-m6', 'Eric 142.7 – Frankie 105.2'),
]

const RESULTS_W3: PublishedSlide[] = [
  result('results-w3-m1', 'Crooke 167.7 – Narking 136.7'),
  result('results-w3-m2', 'Hady 132.0 – Danny 121.7'),
  result('results-w3-m3', 'Steven 199.2 – Mauricio 123.9'),
  result('results-w3-m4', 'Kayser 151.9 – Manny 129.7'),
  result('results-w3-m5', 'Eric 130.4 – Matt 128.6'),
  result('results-w3-m6', 'Jamil 113.6 – Frankie 95.8'),
]

const RESULTS_W4: PublishedSlide[] = [
  result('results-w4-m1', 'Steven 180.6 – Narking 141.2'),
  result('results-w4-m2', 'Frankie 144.8 – Kayser 128.4'),
  result('results-w4-m3', 'Hady 141.7 – Manny 134.9'),
  result('results-w4-m4', 'Jamil 162.8 – Matt 143.6'),
  result('results-w4-m5', 'Mauricio 141.2 – Eric 123.7'),
  result('results-w4-m6', 'Danny 163.9 – Crooke 121.3'),
]

const WEEK_5_REPORT: PublishedSlide[] = [
  w4('w5-slide-01', "Steven's Perfect Season Is Over"),
  w4('w5-slide-02', 'Crooke 159.29 def Steven'),
  w4('w5-slide-03', 'Hady 212.33 def Frankie'),
  w4('w5-slide-04', 'Danny 176.78 def Manny'),
  w4('w5-slide-05', 'Mauricio 204.16 def Jamil'),
  w4('w5-slide-06', 'Matt 176.87 def Kayser'),
  w4('w5-slide-07', 'Eric 145.67 def Narking'),
  w4('w5-slide-08', 'Bench Watch: Left on the Pine'),
  w4('w5-slide-09', 'Frankie Zone Check-In'),
  w4('w5-slide-10', 'Week 5 Top Scorers'),
  w4('w5-slide-11', 'Final Week 5 Scoring'),
  w4('w5-slide-12', 'Closest Game & Biggest Blowout'),
  w4('w5-slide-13', 'Standings After Week 5'),
  w4('w5-slide-14', 'Biggest Blowout: Hady vs Frankie'),
  w4('w5-slide-15', 'Week 5 Awards'),
  w4('w5-slide-16', 'Week 6: No Undefeateds'),
]

const RESULTS_W5: PublishedSlide[] = [
  result('results-w5-m1', 'Crooke 159.3 – Steven 120.8'),
  result('results-w5-m2', 'Danny 176.8 – Manny 122.2'),
  result('results-w5-m3', 'Eric 145.7 – Narking 95.9'),
  result('results-w5-m4', 'Hady 212.3 – Frankie 101.1'),
  result('results-w5-m5', 'Mauricio 204.2 – Jamil 143.5'),
  result('results-w5-m6', 'Matt 176.9 – Kayser 150.3'),
]

const RESULTS_W6: PublishedSlide[] = [
  result('results-w6-m1', 'Crooke 128.80 – Manny 124.52'),
  result('results-w6-m2', 'Steven 119.93 – Eric 99.59'),
  result('results-w6-m3', 'Danny 131.40 – Frankie 111.23'),
  result('results-w6-m4', 'Narking 137.59 – Jamil 134.98'),
  result('results-w6-m5', 'Hady 144.85 – Matt 125.69'),
  result('results-w6-m6', 'Mauricio 143.21 – Kayser 93.27'),
]

const RESULTS_W7: PublishedSlide[] = [
  result('results-w7-m1', 'Crooke beats Eric 136.45-110.86'),
  result('results-w7-m2', 'Frankie beats Manny 161.66-124.44'),
  result('results-w7-m3', 'Steven beats Jamil 187.82-163.40'),
  result('results-w7-m4', 'Matt beats Danny 139.98-135.83'),
  result('results-w7-m5', 'Narking beats Kayser 129.70-87.97'),
  result('results-w7-m6', 'Hady beats Mauricio 141.51-118.30'),
]

const RESULTS_W8: PublishedSlide[] = [
  result('results-w8-m1', 'Frankie beats Crooke 234.85-116.83'),
  result('results-w8-m2', 'Eric beats Jamil 162.00-141.62'),
  result('results-w8-m3', 'Matt beats Manny 151.46-97.85'),
  result('results-w8-m4', 'Steven beats Kayser 137.64-94.32'),
  result('results-w8-m5', 'Mauricio beats Danny 121.69-112.27'),
  result('results-w8-m6', 'Hady beats Narking 179.93-97.97'),
]

const RESULTS_W9: PublishedSlide[] = [
  result('results-w9-m1', 'Crooke beats Jamil 212.03-168.18'),
  result('results-w9-m2', 'Matt beats Frankie 151.58-125.26'),
  result('results-w9-m3', 'Eric beats Kayser 127.45-89.08'),
  result('results-w9-m4', 'Manny beats Mauricio 136.11-110.89'),
  result('results-w9-m5', 'Hady beats Steven 132.83-114.13'),
  result('results-w9-m6', 'Danny beats Narking 156.01-118.34'),
]

const WEEK_6_REPORT: PublishedSlide[] = [
  w4('w6-slide-01', "NO MORE UNDEFEATEDS AFTER WEEK 6"),
  w4('w6-slide-02', "CROOKE 128.80"),
  w4('w6-slide-03', "STEVEN 119.93"),
  w4('w6-slide-04', "DANNY 131.40"),
  w4('w6-slide-05', "NARKING 137.59"),
  w4('w6-slide-06', "HADY 144.85"),
  w4('w6-slide-07', "MAURICIO 143.21"),
  w4('w6-slide-08', "LEFT ON THE PINE"),
  w4('w6-slide-09', "STILL OPEN"),
  w4('w6-slide-10', "WEEK 6 LEADERS"),
  w4('w6-slide-11', "FINAL WEEK 6 SCORING"),
  w4('w6-slide-12', "CLOSEST: 2.61 BLOWOUT: 49.94"),
  w4('w6-slide-13', "STANDINGS AFTER WEEK 6"),
  w4('w6-slide-14', "MAURICIO 143.21 KAYSER 93.27"),
  w4('w6-slide-15', "HIGH / LOW MARKS"),
  w4('w6-slide-16', "WEEK 7 WE RUN IT BACK"),
]

const WEEK_7_REPORT: PublishedSlide[] = [
  w4('w7-slide-01', "STEVEN HITS 187 WEEK 7 FINAL"),
  w4('w7-slide-02', "CROOKE 136.45"),
  w4('w7-slide-03', "FRANKIE 161.66"),
  w4('w7-slide-04', "STEVEN 187.82"),
  w4('w7-slide-05', "MATT 139.98"),
  w4('w7-slide-06', "NARKING 129.70"),
  w4('w7-slide-07', "HADY 141.51"),
  w4('w7-slide-08', "LEFT ON THE PINE"),
  w4('w7-slide-09', "STILL OPEN"),
  w4('w7-slide-10', "WEEK 7 LEADERS"),
  w4('w7-slide-11', "FINAL WEEK 7 SCORING"),
  w4('w7-slide-12', "CLOSEST: 4.15 BLOWOUT: 41.73"),
  w4('w7-slide-13', "STANDINGS AFTER WEEK 7"),
  w4('w7-slide-14', "NARKING 129.70 KAYSER 87.97"),
  w4('w7-slide-15', "HIGH / LOW MARKS"),
  w4('w7-slide-16', "WEEK 8 WE RUN IT BACK"),
]

const WEEK_8_REPORT: PublishedSlide[] = [
  w4('w8-slide-01', "FRANKIE EXPLODES 234.85 WEEK 8"),
  w4('w8-slide-02', "FRANKIE 234.85"),
  w4('w8-slide-03', "ERIC 162.00"),
  w4('w8-slide-04', "MATT 151.46"),
  w4('w8-slide-05', "STEVEN 137.64"),
  w4('w8-slide-06', "MAURICIO 121.69"),
  w4('w8-slide-07', "HADY 179.93"),
  w4('w8-slide-08', "LEFT ON THE PINE"),
  w4('w8-slide-09', "STILL OPEN"),
  w4('w8-slide-10', "WEEK 8 LEADERS"),
  w4('w8-slide-11', "FINAL WEEK 8 SCORING"),
  w4('w8-slide-12', "CLOSEST: 9.42 BLOWOUT: 118.02"),
  w4('w8-slide-13', "STANDINGS AFTER WEEK 8"),
  w4('w8-slide-14', "FRANKIE 234.85 CROOKE 116.83"),
  w4('w8-slide-15', "HIGH / LOW MARKS"),
  w4('w8-slide-16', "WEEK 9 WE RUN IT BACK"),
]

const WEEK_9_REPORT: PublishedSlide[] = [
  w4('w9-slide-01', "CROOKE GOES OFF 212.03 WEEK 9"),
  w4('w9-slide-02', "CROOKE 212.03"),
  w4('w9-slide-03', "MATT 151.58"),
  w4('w9-slide-04', "ERIC 127.45"),
  w4('w9-slide-05', "MANNY 136.11"),
  w4('w9-slide-06', "HADY 132.83"),
  w4('w9-slide-07', "DANNY 156.01"),
  w4('w9-slide-08', "LEFT ON THE PINE"),
  w4('w9-slide-09', "STILL OPEN"),
  w4('w9-slide-10', "WEEK 9 LEADERS"),
  w4('w9-slide-11', "FINAL WEEK 9 SCORING"),
  w4('w9-slide-12', "CLOSEST: 18.70 BLOWOUT: 43.85"),
  w4('w9-slide-13', "STANDINGS AFTER WEEK 9"),
  w4('w9-slide-14', "CROOKE 212.03 JAMIL 168.18"),
  w4('w9-slide-15', "HIGH / LOW MARKS"),
  w4('w9-slide-16', "WEEK 10 WE RUN IT BACK"),
]

const WEEK_10_REPORT: PublishedSlide[] = [
  w4('w10-slide-01', "MATT DROPS 198 WEEK 10 FINAL"),
  w4('w10-slide-02', "MATT 198.73"),
  w4('w10-slide-03', "KAYSER 108.58"),
  w4('w10-slide-04', "MAURICIO 195.10"),
  w4('w10-slide-05', "HADY 187.16"),
  w4('w10-slide-06', "MANNY 188.22"),
  w4('w10-slide-07', "STEVEN 147.78"),
  w4('w10-slide-08', "LEFT ON THE PINE"),
  w4('w10-slide-09', "STILL OPEN"),
  w4('w10-slide-10', "WEEK 10 LEADERS"),
  w4('w10-slide-11', "FINAL WEEK 10 SCORING"),
  w4('w10-slide-12', "CLOSEST: 2.60 BLOWOUT: 59.70"),
  w4('w10-slide-13', "STANDINGS AFTER WEEK 10"),
  w4('w10-slide-14', "MAURICIO 195.10 FRANKIE 135.40"),
  w4('w10-slide-15', "HIGH / LOW MARKS"),
  w4('w10-slide-16', "WEEK 11 WE RUN IT BACK"),
]

const WEEK_11_REPORT: PublishedSlide[] = [
  w4('w11-slide-01', "ERIC WINS THE WEEK 170.68 FINAL"),
  w4('w11-slide-02', "CROOKE 143.00"),
  w4('w11-slide-03', "MAURICIO 153.42"),
  w4('w11-slide-04', "HADY 113.49"),
  w4('w11-slide-05', "NARKING 142.38"),
  w4('w11-slide-06', "ERIC 170.68"),
  w4('w11-slide-07', "MANNY 154.61"),
  w4('w11-slide-08', "LEFT ON THE PINE"),
  w4('w11-slide-09', "STILL OPEN"),
  w4('w11-slide-10', "WEEK 11 LEADERS"),
  w4('w11-slide-11', "FINAL WEEK 11 SCORING"),
  w4('w11-slide-12', "CLOSEST: 9.55 BLOWOUT: 63.91"),
  w4('w11-slide-13', "STANDINGS AFTER WEEK 11"),
  w4('w11-slide-14', "ERIC 170.68 DANNY 106.77"),
  w4('w11-slide-15', "HIGH / LOW MARKS"),
  w4('w11-slide-16', "WEEK 12 WE RUN IT BACK"),
]

const WEEK_12_REPORT: PublishedSlide[] = [
  w4('w12-slide-01', "JAMIL RESURRECTED WEEK 12 FINAL"),
  w4('w12-slide-02', "MAURICIO 142.07"),
  w4('w12-slide-03', "HADY 190.66"),
  w4('w12-slide-04', "MATT 159.53"),
  w4('w12-slide-05', "JAMIL 195.14"),
  w4('w12-slide-06', "STEVEN 184.92"),
  w4('w12-slide-07', "MANNY 166.92"),
  w4('w12-slide-08', "LEFT ON THE PINE"),
  w4('w12-slide-09', "NEW FLOOR ALERT"),
  w4('w12-slide-10', "WEEK 12 LEADERS"),
  w4('w12-slide-11', "FINAL WEEK 12 SCORING"),
  w4('w12-slide-12', "CLOSEST: 24.59 BLOWOUT: 141.37"),
  w4('w12-slide-13', "STANDINGS AFTER WEEK 12"),
  w4('w12-slide-14', "STEVEN 184.92 FRANKIE 43.55"),
  w4('w12-slide-15', "HIGH / LOW MARKS"),
  w4('w12-slide-16', "WEEK 13 WE RUN IT BACK"),
]

const WEEK_13_REPORT: PublishedSlide[] = [
  w4('w13-slide-01', "THE STREAK DIES AT ELEVEN WINS"),
  w4('w13-slide-02', "CROOKE 91.45"),
  w4('w13-slide-03', "NARKING 172.74"),
  w4('w13-slide-04', "DANNY 102.98"),
  w4('w13-slide-05', "MATT 144.34"),
  w4('w13-slide-06', "MANNY 174.98"),
  w4('w13-slide-07', "ERIC 157.75"),
  w4('w13-slide-08', "LEFT ON THE PINE"),
  w4('w13-slide-09', "STILL OPEN"),
  w4('w13-slide-10', "WEEK 13 LEADERS"),
  w4('w13-slide-11', "FINAL WEEK 13 SCORING"),
  w4('w13-slide-12', "CLOSEST: 4.20 BLOWOUT: 90.34"),
  w4('w13-slide-13', "STANDINGS AFTER WEEK 13"),
  w4('w13-slide-14', "MATT 144.34 STEVEN 54.00"),
  w4('w13-slide-15', "HIGH / LOW MARKS"),
  w4('w13-slide-16', "WEEK 14 WE RUN IT BACK"),
]

const WEEK_14_REPORT: PublishedSlide[] = [
  w4('w14-slide-01', "REGULAR SEASON LOCKED"),
  w4('w14-slide-02', "NARKING 182.38"),
  w4('w14-slide-03', "HADY 173.34"),
  w4('w14-slide-04', "STEVEN 175.94"),
  w4('w14-slide-05', "MANNY 180.17"),
  w4('w14-slide-06', "ERIC 177.79"),
  w4('w14-slide-07', "FRANKIE 116.84"),
  w4('w14-slide-08', "LEFT ON THE PINE"),
  w4('w14-slide-09', "STILL OPEN"),
  w4('w14-slide-10', "WEEK 14 LEADERS"),
  w4('w14-slide-11', "FINAL WEEK 14 SCORING"),
  w4('w14-slide-12', "CLOSEST: 0.26 BLOWOUT: 92.06"),
  w4('w14-slide-13', "STANDINGS AFTER WEEK 14"),
  w4('w14-slide-14', "NARKING 182.38 CROOKE 90.32"),
  w4('w14-slide-15', "HIGH / LOW MARKS"),
  w4('w14-slide-16', "WEEK 15 PLAYOFFS BEGIN"),
]

const WEEK_15_REPORT: PublishedSlide[] = [
  w4('w15-slide-01', "PLAYOFF ROUND 1 0.52 MARGIN"),
  w4('w15-slide-02', "MANNY 153.90"),
  w4('w15-slide-03', "MATT 199.33"),
  w4('w15-slide-04', "NARKING 126.71"),
  w4('w15-slide-05', "JAMIL 157.71"),
  w4('w15-slide-06', "FOUR TEAMS NO MATCHUP"),
  w4('w15-slide-07', "REGULAR SEASON RECORDS HELD"),
  w4('w15-slide-08', "LEFT ON THE PINE"),
  w4('w15-slide-09', "STILL OPEN"),
  w4('w15-slide-10', "WEEK 15 LEADERS"),
  w4('w15-slide-11', "FINAL WEEK 15 SCORING"),
  w4('w15-slide-12', "CLOSEST: 0.52 BLOWOUT: 72.82"),
  w4('w15-slide-13', "STANDINGS AFTER WEEK 15"),
  w4('w15-slide-14', "MATT 199.33 ERIC 126.51"),
  w4('w15-slide-15', "HIGH / LOW MARKS"),
  w4('w15-slide-16', "WEEK 16 WE RUN IT BACK"),
]

const WEEK_16_REPORT: PublishedSlide[] = [
  w4('w16-slide-01', "PLAYOFF ROUND 2 2.05 MARGIN"),
  w4('w16-slide-02', "HADY 157.95"),
  w4('w16-slide-03', "MATT 149.00"),
  w4('w16-slide-04', "ERIC 142.59"),
  w4('w16-slide-05', "KAYSER 109.20"),
  w4('w16-slide-06', "CROOKE 146.54"),
  w4('w16-slide-07', "JAMIL 115.59"),
  w4('w16-slide-08', "LEFT ON THE PINE"),
  w4('w16-slide-09', "STILL OPEN"),
  w4('w16-slide-10', "WEEK 16 LEADERS"),
  w4('w16-slide-11', "FINAL WEEK 16 SCORING"),
  w4('w16-slide-12', "CLOSEST: 2.05 BLOWOUT: 20.96"),
  w4('w16-slide-13', "STANDINGS AFTER WEEK 16"),
  w4('w16-slide-14', "ERIC 142.59 MAURICIO 121.63"),
  w4('w16-slide-15', "HIGH / LOW MARKS"),
  w4('w16-slide-16', "WEEK 17 NOT POSTED"),
]


const RESULTS_W10: PublishedSlide[] = [
  result('results-w10-m1', 'Matt beats Crooke 198.73-166.04'),
  result('results-w10-m2', 'Kayser beats Jamil 108.58-105.98'),
  result('results-w10-m3', 'Mauricio beats Frankie 195.10-135.40'),
  result('results-w10-m4', 'Hady beats Eric 187.16-168.88'),
  result('results-w10-m5', 'Manny beats Narking 188.22-139.86'),
  result('results-w10-m6', 'Steven beats Danny 147.78-111.08'),
]

const RESULTS_W11: PublishedSlide[] = [
  result('results-w11-m1', 'Crooke beats Kayser 143.00-115.88'),
  result('results-w11-m2', 'Mauricio beats Matt 153.42-143.87'),
  result('results-w11-m3', 'Hady beats Jamil 113.49-83.91'),
  result('results-w11-m4', 'Narking beats Frankie 142.38-84.40'),
  result('results-w11-m5', 'Eric beats Danny 170.68-106.77'),
  result('results-w11-m6', 'Manny beats Steven 154.61-114.96'),
]

const RESULTS_W12: PublishedSlide[] = [
  result('results-w12-m1', 'Mauricio beats Crooke 142.07-117.48'),
  result('results-w12-m2', 'Hady beats Kayser 190.66-112.78'),
  result('results-w12-m3', 'Matt beats Narking 159.53-127.59'),
  result('results-w12-m4', 'Jamil beats Danny 195.14-156.39'),
  result('results-w12-m5', 'Steven beats Frankie 184.92-43.55'),
  result('results-w12-m6', 'Manny beats Eric 166.92-125.60'),
]

const RESULTS_W13: PublishedSlide[] = [
  result('results-w13-m1', 'Crooke beats Hady 91.45-87.25'),
  result('results-w13-m2', 'Narking beats Mauricio 172.74-166.19'),
  result('results-w13-m3', 'Danny beats Kayser 102.98-72.24'),
  result('results-w13-m4', 'Matt beats Steven 144.34-54.00'),
  result('results-w13-m5', 'Manny beats Jamil 174.98-116.98'),
  result('results-w13-m6', 'Eric beats Frankie 157.75-129.40'),
]

const RESULTS_W14: PublishedSlide[] = [
  result('results-w14-m1', 'Narking beats Crooke 182.38-90.32'),
  result('results-w14-m2', 'Hady beats Danny 173.34-132.43'),
  result('results-w14-m3', 'Steven beats Mauricio 175.94-154.25'),
  result('results-w14-m4', 'Manny beats Kayser 180.17-97.45'),
  result('results-w14-m5', 'Eric beats Matt 177.79-171.55'),
  result('results-w14-m6', 'Frankie beats Jamil 116.84-116.58'),
]

const RESULTS_W15: PublishedSlide[] = [
  result('results-w15-m1', 'Manny beats Mauricio 153.90-153.38'),
  result('results-w15-m2', 'Matt beats Eric 199.33-126.51'),
  result('results-w15-m4', 'Narking beats Danny 126.71-112.59'),
  result('results-w15-m5', 'Jamil beats Crooke 157.71-119.85'),
]

const RESULTS_W16: PublishedSlide[] = [
  result('results-w16-m1', 'Hady beats Manny 157.95-142.84'),
  result('results-w16-m2', 'Matt beats Steven 149.00-138.44'),
  result('results-w16-m3', 'Eric beats Mauricio 142.59-121.63'),
  result('results-w16-m4', 'Kayser beats Danny 109.20-107.15'),
  result('results-w16-m5', 'Crooke beats Frankie 146.54-131.94'),
  result('results-w16-m6', 'Jamil beats Narking 115.59-94.70'),
]
