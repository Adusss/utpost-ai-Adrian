import { describe, it, expect } from 'vitest'
import { walkingMinutes, formatDuration } from './duration'

const gangtid = (km: number, svårighet: string) => formatDuration(walkingMinutes(km, svårighet))

describe('walkingMinutes', () => {
  describe('specifikationens exempel', () => {
    it('10 km lätt tar 2 h 30 min', () => {
      expect(walkingMinutes(10, 'lätt')).toBe(150)
      expect(gangtid(10, 'lätt')).toBe('2 h 30 min')
    })

    it('7 km medel tar 2 h 15 min', () => {
      expect(walkingMinutes(7, 'medel')).toBe(135)
      expect(gangtid(7, 'medel')).toBe('2 h 15 min')
    })

    it('9 km medel tar 3 h', () => {
      expect(walkingMinutes(9, 'medel')).toBe(180)
      expect(gangtid(9, 'medel')).toBe('3 h')
    })

    it('15 km lätt tar 4 h 15 min, rasten inr├Ąknad', () => {
      expect(walkingMinutes(15, 'lätt')).toBe(255)
      expect(gangtid(15, 'lätt')).toBe('4 h 15 min')
    })

    it('20 km svår tar 8 h, rasten inr├Ąknad', () => {
      expect(walkingMinutes(20, 'svår')).toBe(480)
      expect(gangtid(20, 'svår')).toBe('8 h')
    })
  })

  describe('grundtempo', () => {
    it('en kilometer lätt tar 15 minuter', () => {
      expect(walkingMinutes(1, 'lätt')).toBe(15)
    })

    it('en tur p├ą 0 km tar 0 minuter', () => {
      expect(walkingMinutes(0, 'lätt')).toBe(0)
    })
  })

  describe('svårighetsgrad', () => {
    it('lätt ger grundtempot of├Âr├Ąndrat', () => {
      expect(walkingMinutes(4, 'lätt')).toBe(60)
    })

    it('medel tar en fj├Ąrdedel l├Ąngre tid ├Ąn lätt', () => {
      expect(walkingMinutes(4, 'medel')).toBe(75)
    })

    it('svår tar h├Ąlften l├Ąngre tid ├Ąn lätt', () => {
      expect(walkingMinutes(4, 'svår')).toBe(90)
    })

    it('en ok├Ąnd svårighetsgrad r├Ąknas som lätt', () => {
      expect(walkingMinutes(4, 'extrem')).toBe(walkingMinutes(4, 'lätt'))
    })

    it('en tom svårighetsgrad r├Ąknas som lätt', () => {
      expect(walkingMinutes(4, '')).toBe(walkingMinutes(4, 'lätt'))
    })

    it('en saknad svårighetsgrad r├Ąknas som lätt', () => {
      expect(walkingMinutes(4, undefined as unknown as string)).toBe(walkingMinutes(4, 'lätt'))
    })
  })

  describe('rast', () => {
    it('en tur strax under 15 km f├ąr ingen rast', () => {
      // 14,9 ├Ś 15 = 223,5 min, upp├ąt till 225
      expect(walkingMinutes(14.9, 'lätt')).toBe(225)
    })

    it('en tur p├ą exakt 15 km f├ąr rast', () => {
      expect(walkingMinutes(15, 'lätt')).toBe(255)
    })

    it('en tur ├Âver 15 km f├ąr rast', () => {
      // 16 ├Ś 15 = 240 min, plus rast 30 min
      expect(walkingMinutes(16, 'lätt')).toBe(270)
    })

    it('rasten l├Ąggs till efter att svårighetsgraden r├Ąknats in', () => {
      // 15 ├Ś 15 ├Ś 1,5 = 337,5 min, plus rast 30 = 367,5, upp├ąt till 375
      expect(walkingMinutes(15, 'svår')).toBe(375)
    })

    it('rasten f├Ârl├Ąngs inte av svårighetsgraden f├Âr medel', () => {
      // 15 ├Ś 15 ├Ś 1,25 = 281,25 min, plus rast 30 = 311,25, upp├ąt till 315
      expect(walkingMinutes(15, 'medel')).toBe(315)
    })
  })

  describe('avrundning', () => {
    it('en tid som redan ├Ąr en hel kvart ├Ąndras inte', () => {
      expect(walkingMinutes(8, 'lätt')).toBe(120)
    })

    it('en tid strax ├Âver en hel kvart avrundas upp├ąt till n├Ąsta kvart', () => {
      // 8,1 ├Ś 15 = 121,5 min, upp├ąt till 135
      expect(walkingMinutes(8.1, 'lätt')).toBe(135)
      expect(gangtid(8.1, 'lätt')).toBe('2 h 15 min')
    })

    it('en tid strax under en hel kvart avrundas upp├ąt till den kvarten', () => {
      // 7,9 ├Ś 15 = 118,5 min, upp├ąt till 120
      expect(walkingMinutes(7.9, 'lätt')).toBe(120)
    })

    it('en tid mitt emellan tv├ą kvartar avrundas upp├ąt', () => {
      // 0,5 ├Ś 15 = 7,5 min, upp├ąt till 15
      expect(walkingMinutes(0.5, 'lätt')).toBe(15)
    })

    it('resultatet ├Ąr alltid en hel kvart', () => {
      for (const km of [0.3, 1.7, 3.33, 6.1, 12.4, 14.99, 15.01, 22.2]) {
        for (const svårighet of ['lätt', 'medel', 'svår']) {
          expect(walkingMinutes(km, svårighet) % 15).toBe(0)
        }
      }
    })

    it('resultatet ├Ąr aldrig kortare ├Ąn den oavrundade tiden', () => {
      for (const km of [0.3, 1.7, 3.33, 6.1, 12.4, 14.99, 15.01, 22.2]) {
        expect(walkingMinutes(km, 'medel')).toBeGreaterThanOrEqual(
          km * 15 * 1.25 + (km >= 15 ? 30 : 0),
        )
      }
    })
  })
})

describe('formatDuration', () => {
  it('visar timmar och minuter', () => {
    expect(formatDuration(150)).toBe('2 h 30 min')
  })

  it('visar bara timmar n├Ąr minuterna ├Ąr noll', () => {
    expect(formatDuration(180)).toBe('3 h')
  })

  it('visar exakt en timme som timmar', () => {
    expect(formatDuration(60)).toBe('1 h')
  })

  it('visar bara minuter n├Ąr tiden ├Ąr under en timme', () => {
    expect(formatDuration(45)).toBe('45 min')
  })

  it('visar en kvart som minuter', () => {
    expect(formatDuration(15)).toBe('15 min')
  })

  it('visar en timme och en kvart med b├ąde timmar och minuter', () => {
    expect(formatDuration(75)).toBe('1 h 15 min')
  })
})
