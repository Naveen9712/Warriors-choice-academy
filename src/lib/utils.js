import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { DAYS } from '../data/mockData'

export const cn = (...classes) => classes.filter(Boolean).join(' ')

export const uid = (prefix = 'ID') =>
  `${prefix}-${Date.now().toString(36).toUpperCase().slice(-5)}${Math.random().toString(36).slice(2, 4).toUpperCase()}`

/** True when the current route lives under /admin. Shared pages use it to switch to management mode. */
export function useIsAdmin() {
  return useLocation().pathname.startsWith('/admin')
}

/** Short simulated network delay so pages can show their loading skeletons. */
export function useFakeLoading(ms = 550) {
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), ms)
    return () => clearTimeout(t)
  }, [ms])
  return loading
}

export function useNow(intervalMs = 30000) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), intervalMs)
    return () => clearInterval(t)
  }, [intervalMs])
  return now
}

export const todayName = (d = new Date()) => DAYS[(d.getDay() + 6) % 7]

const toMinutes = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

const fromMinutes = (mins) => {
  const m = ((mins % 1440) + 1440) % 1440
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
}

export const formatTime = (hhmm) => {
  const [h, m] = hhmm.split(':').map(Number)
  const suffix = h >= 12 ? 'PM' : 'AM'
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, '0')} ${suffix}`
}

export const formatClock = (iso) =>
  new Date(iso).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true })

/**
 * Demo helper: re-times today's classes around the current clock so a client
 * demo always shows one class "Live now", one completed and the rest upcoming.
 */
export function withDemoToday(timetable, now = new Date()) {
  const today = todayName(now)
  const current = now.getHours() * 60 + now.getMinutes()
  const anchor = Math.floor(current / 30) * 30 - 30 // live class started up to 30 min ago
  let offset = -120
  return timetable.map((c) => {
    if (c.day !== today || c.custom) return c
    const len = toMinutes(c.end) - toMinutes(c.start)
    const start = anchor + offset
    offset += len + 30 > 120 ? len + 30 : 120
    return { ...c, start: fromMinutes(start), end: fromMinutes(start + len) }
  })
}

export function classStatus(c, now = new Date()) {
  const today = todayName(now)
  const dayIdx = DAYS.indexOf(c.day)
  const todayIdx = DAYS.indexOf(today)
  if (dayIdx < todayIdx) return 'completed'
  if (dayIdx > todayIdx) return 'upcoming'
  const mins = now.getHours() * 60 + now.getMinutes()
  if (mins < toMinutes(c.start)) return 'upcoming'
  if (mins >= toMinutes(c.end)) return 'completed'
  return 'live'
}

export const sortByTime = (a, b) => toMinutes(a.start) - toMinutes(b.start)

export const daysUntil = (iso, now = new Date()) => {
  const a = new Date(iso)
  a.setHours(0, 0, 0, 0)
  const b = new Date(now)
  b.setHours(0, 0, 0, 0)
  return Math.round((a - b) / 86400000)
}

export const initials = (name = '') =>
  name
    .replace(/^(Dr\.|Prof\.|Mr\.|Ms\.|Mrs\.)\s*/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()

export const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v).trim())
export const isPhone = (v) => /^(\+91[\s-]?)?[6-9]\d{4}[\s-]?\d{5}$/.test(String(v).trim())
