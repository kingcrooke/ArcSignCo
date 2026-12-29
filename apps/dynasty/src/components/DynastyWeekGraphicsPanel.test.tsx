import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { DynastyWeekGraphicsPanel } from './DynastyWeekGraphicsPanel'

describe('DynastyWeekGraphicsPanel empty week', () => {
  it('links a week with no cards or report to the latest content week', () => {
    const onSelectWeek = vi.fn()
    render(
      <DynastyWeekGraphicsPanel
        season="2026"
        week={17}
        weekComplete={false}
        latestContentWeek={16}
        onSelectWeek={onSelectWeek}
      />,
    )
    const links = screen.getAllByRole('button', { name: 'View Week 16' })
    expect(links.length).toBeGreaterThan(0)
    expect(screen.getByText(/Week 17 cards aren't posted yet/)).toBeInTheDocument()
    fireEvent.click(links[0])
    expect(onSelectWeek).toHaveBeenCalledWith(16)
  })

  it('wraps long matchup titles under Graphics thumbnails', () => {
    render(
      <DynastyWeekGraphicsPanel
        season="2026"
        week={1}
        weekComplete
        teams={new Map()}
      />,
    )
    const title =
      'A-Lamb-e que tengo hambre 162.96 - MahomiesRidley4MooreJeffe 147.90'
    const caption = screen.getByText(title)
    expect(caption.tagName).toBe('P')
    expect(caption.className).toContain('break-words')
    expect(caption.className).not.toContain('truncate')

    fireEvent.click(screen.getByRole('button', { name: `Open ${title}` }))
    const dialogTitle = screen.getByRole('dialog').querySelector('p')
    expect(dialogTitle?.textContent).toContain(title)
    expect(dialogTitle?.className).toContain('break-words')
    expect(dialogTitle?.className).not.toContain('truncate')
  })

  it('labels week 1 results and week 1 and 2 matchup previews', () => {
    render(
      <DynastyWeekGraphicsPanel
        season="2026"
        week={1}
        weekComplete
        teams={new Map()}
      />,
    )
    expect(screen.getByRole('heading', { name: 'Results' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Week 1 matchup previews' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Week 2 matchup previews' }),
    ).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Matchups' })).toBeNull()
  })

  it('labels week 11 results and week 12 matchup previews', () => {
    render(
      <DynastyWeekGraphicsPanel
        season="2026"
        week={11}
        weekComplete
        teams={new Map()}
      />,
    )
    expect(screen.getByRole('heading', { name: 'Results' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Week 12 matchup previews' }),
    ).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Matchups' })).toBeNull()
  })

  it('labels week 12 results and week 13 matchup previews', () => {
    render(
      <DynastyWeekGraphicsPanel
        season="2026"
        week={12}
        weekComplete
        teams={new Map()}
      />,
    )
    expect(screen.getByRole('heading', { name: 'Results' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Week 13 matchup previews' }),
    ).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Matchups' })).toBeNull()
  })

  it('labels week 13 results and week 14 matchup previews', () => {
    render(
      <DynastyWeekGraphicsPanel
        season="2026"
        week={13}
        weekComplete
        teams={new Map()}
      />,
    )
    expect(screen.getByRole('heading', { name: 'Results' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Week 14 matchup previews' }),
    ).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Week 13 matchup previews' })).toBeNull()
    expect(screen.queryByRole('heading', { name: 'Matchups' })).toBeNull()
    expect(
      screen.getByText('Chase’n Dubs 120.20 - Wolf Pack 91.74'),
    ).toBeInTheDocument()
    expect(screen.getByText('BigBlue vs MahomiesRidley4MooreJeffe')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Report' })).toBeInTheDocument()
    expect(screen.getByText(/High score Saints & Sinners 159\.16/)).toBeInTheDocument()
    expect(
      screen.getByText(/Top player: Justin Jefferson 42\.90 \(MahomiesRidley4MooreJeffe, started\)/),
    ).toBeInTheDocument()
  })

  it('labels week 14 results and week 15 matchup previews', () => {
    render(
      <DynastyWeekGraphicsPanel
        season="2026"
        week={14}
        weekComplete
        teams={new Map()}
      />,
    )
    expect(screen.getByRole('heading', { name: 'Results' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Week 15 matchup previews' }),
    ).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Week 14 matchup previews' })).toBeNull()
    expect(screen.queryByRole('heading', { name: 'Matchups' })).toBeNull()
    expect(
      screen.getByText('Chase’n Dubs 172.24 - Team Name Hoes 116.44'),
    ).toBeInTheDocument()
    expect(screen.getByText('Saints & Sinners vs Wolf Pack')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Report' })).toBeInTheDocument()
    expect(
      screen.getByText(/High score MahomiesRidley4MooreJeffe 184\.48/),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Top player: Jaxon Smith-Njigba 44\.10 \(Chase’n Dubs, started\)/),
    ).toBeInTheDocument()
  })

  it('labels week 15 results and week 16 matchup previews', () => {
    render(
      <DynastyWeekGraphicsPanel
        season="2026"
        week={15}
        weekComplete
        teams={new Map()}
      />,
    )
    expect(screen.getByRole('heading', { name: 'Results' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Week 16 matchup previews' }),
    ).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Week 15 matchup previews' })).toBeNull()
    expect(screen.queryByRole('heading', { name: 'Matchups' })).toBeNull()
    expect(
      screen.getByText('Saints & Sinners 143.70 - Wolf Pack 108.48'),
    ).toBeInTheDocument()
    expect(screen.getByText('Saints & Sinners vs ramonguaraguao')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Report' })).toBeInTheDocument()
    expect(
      screen.getByText(/High score A-Lamb-e que tengo hambre 170\.54/),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Top player: Bryce Young 38\.50 \(Rubuilding, started\)/),
    ).toBeInTheDocument()
  })

  it('labels week 16 results and week 17 matchup previews', () => {
    render(
      <DynastyWeekGraphicsPanel
        season="2026"
        week={16}
        weekComplete
        teams={new Map()}
      />,
    )
    expect(screen.getByRole('heading', { name: 'Results' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Week 17 matchup previews' }),
    ).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Week 16 matchup previews' })).toBeNull()
    expect(screen.queryByRole('heading', { name: 'Matchups' })).toBeNull()
    expect(
      screen.getByText('Saints & Sinners 139.20 - ramonguaraguao 119.64'),
    ).toBeInTheDocument()
    expect(
      screen.getByText('Saints & Sinners vs MahomiesRidley4MooreJeffe'),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Report' })).toBeInTheDocument()
    expect(
      screen.getByText(/High score Saints & Sinners 139\.20/),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/Top player: George Pickens 31\.30 \(Love Thy Nabers, started\)/),
    ).toBeInTheDocument()
  })

  it('does not offer a jump link on a week that already has cards', () => {
    render(
      <DynastyWeekGraphicsPanel
        season="2026"
        week={6}
        weekComplete
        teams={new Map()}
        latestContentWeek={6}
        onSelectWeek={() => {}}
      />,
    )
    expect(screen.queryByRole('button', { name: /View Week/ })).toBeNull()
  })
})
