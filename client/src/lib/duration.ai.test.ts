import { describe, it, expect } from 'vitest'
import { walkingMinutes, formatDuration } from './duration'

describe('walkingMinutes', () => {
  it('ger 15 minuter per kilometer f├Âr en lätt guide', () => {
    expect(walkingMinutes(10, 'lätt')).toBe(150)
    expect(walkingMinutes(1, 'lätt')).toBe(15)
  })

  it('ger noll minuter f├Âr en guide utan l├Ąngd', () => {
    expect(walkingMinutes(0, 'lätt')).toBe(0)
    expect(walkingMinutes(0, 'svår')).toBe(0)
  })

  it('r├Ąknar en medelsvår guide som 1,25 g├ąnger den lätta tiden, avrundat till hel kvart', () => {
    expect(walkingMinutes(4, 'medel')).toBe(75)
    expect(walkingMinutes(10, 'medel')).toBe(195)
  })

  it('r├Ąknar en svår guide som 1,5 g├ąnger den lätta tiden', () => {
    expect(walkingMinutes(10, 'svår')).toBe(225)
    expect(walkingMinutes(2, 'svår')).toBe(45)
  })

  it('r├Ąknar en ok├Ąnd svårighetsgrad som lätt', () => {
    expect(walkingMinutes(10, 'ok├Ąnd')).toBe(150)
    expect(walkingMinutes(10, '')).toBe(150)
    expect(walkingMinutes(10, 'Sv├ąr')).toBe(150)
  })

  it('avrundar till n├Ąrmaste hela kvart', () => {
    expect(walkingMinutes(0.4, 'lätt')).toBe(15)
    expect(walkingMinutes(0.6, 'lätt')).toBe(15)
    expect(walkingMinutes(15, 'medel')).toBe(315)
  })

  it('avrundar upp├ąt n├Ąr tiden ligger exakt mitt mellan tv├ą kvartar', () => {
    expect(walkingMinutes(0.5, 'lätt')).toBe(15)
    expect(walkingMinutes(15, 'svår')).toBe(375)
  })

  it('l├Ągger inte till n├ągon rast f├Âr en guide p├ą exakt 15 km', () => {
    expect(walkingMinutes(15, 'lätt')).toBe(255)
  })

  it('l├Ągger till 30 minuters rast f├Âr en guide l├Ąngre ├Ąn 15 km', () => {
    expect(walkingMinutes(16, 'lätt')).toBe(270)
    expect(walkingMinutes(16, 'svår')).toBe(390)
  })

  it('l├Ągger till rasten redan strax ├Âver 15 km', () => {
    expect(walkingMinutes(15.1, 'lätt')).toBe(270)
  })
})

describe('formatDuration', () => {
  it('visar noll minuter som "0 min"', () => {
    expect(formatDuration(0)).toBe('0 min')
  })

  it('visar tider under en timme i enbart minuter', () => {
    expect(formatDuration(45)).toBe('45 min')
    expect(formatDuration(59)).toBe('59 min')
  })

  it('visar j├Ąmna timmar utan minutdel', () => {
    expect(formatDuration(60)).toBe('1 h')
    expect(formatDuration(180)).toBe('3 h')
  })

  it('visar b├ąde timmar och minuter n├Ąr det finns en rest', () => {
    expect(formatDuration(61)).toBe('1 h 1 min')
    expect(formatDuration(150)).toBe('2 h 30 min')
    expect(formatDuration(119)).toBe('1 h 59 min')
  })

  it('hanterar tider ├Âver ett dygn i timmar', () => {
    expect(formatDuration(1500)).toBe('25 h')
  })
})
