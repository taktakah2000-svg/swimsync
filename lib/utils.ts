import { PeriodEntry, CalendarDay, Vote } from './types'

const BUFFER = 2

function addDays(dateStr: string, days: number): string {
  const d = new Date(dateStr + 'T12:00:00')
  d.setDate(d.getDate() + days)
  return d.toISOString().split('T')[0]
}

function isDateInRange(date: Date, start: string, end: string): boolean {
  const d = date.toISOString().split('T')[0]
  const bufferedStart = addDays(start, -BUFFER)
  const bufferedEnd = addDays(end, BUFFER)
  return d >= bufferedStart && d <= bufferedEnd
}

export function buildMonthGrid(
  entries: PeriodEntry[],
  year: number,
  month: number,
  selectedDate?: string
): CalendarDay[] {
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const today = new Date()
  const todayStr = today.toISOString().split('T')[0]
  const rangeStart = new Date(year, month, 1)
  const rangeEnd = new Date(year, month + 1, 0)

  const conflictByDay = new Map<string, Set<string>>()

  for (const entry of entries) {
    for (let d = new Date(rangeStart); d <= rangeEnd; d.setDate(d.getDate() + 1)) {
      if (isDateInRange(d, entry.startDate, entry.endDate)) {
        const key = d.toISOString().split('T')[0]
        if (!conflictByDay.has(key)) conflictByDay.set(key, new Set())
        conflictByDay.get(key)!.add(entry.userId)
      }
    }
  }

  const grid: CalendarDay[] = []
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day)
    const dateStr = date.toISOString().split('T')[0]
    const conflictUsers = conflictByDay.get(dateStr)
    grid.push({
      date: dateStr,
      dayOfMonth: day,
      isAvailable: !conflictUsers || conflictUsers.size === 0,
      isToday: dateStr === todayStr,
      isPast: date < new Date(todayStr),
      isSelected: dateStr === selectedDate,
      conflictCount: conflictUsers ? conflictUsers.size : 0,
    })
  }

  return grid
}

export function getNextAvailableDates(
  entries: PeriodEntry[],
  count: number = 5
): string[] {
  const today = new Date()
  const results: string[] = []
  let checkDate = new Date(today)

  while (results.length < count && results.length < 365) {
    const dateStr = checkDate.toISOString().split('T')[0]
    let isConflict = false
    for (const entry of entries) {
      if (isDateInRange(checkDate, entry.startDate, entry.endDate)) {
        isConflict = true
        break
      }
    }
    if (!isConflict) results.push(dateStr)
    checkDate.setDate(checkDate.getDate() + 1)
  }

  return results
}

export function formatDate(dateStr: string): string {
  const d = new Date(dateStr + 'T12:00:00')
  return d.toLocaleDateString('ar-SA', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}

export function formatDateShort(dateStr: string): string {
  const d = new Date(dateStr + 'T12:00:00')
  return d.toLocaleDateString('ar-SA', {
    day: 'numeric',
    month: 'short',
  })
}

export function generateRepeatingPeriods(
  userId: string,
  startDate: string,
  duration: number,
  months: number
): PeriodEntry[] {
  const result: PeriodEntry[] = []
  const start = new Date(startDate)
  for (let i = 0; i < months; i++) {
    const s = new Date(start)
    s.setMonth(s.getMonth() + i)
    const e = new Date(s)
    e.setDate(e.getDate() + duration - 1)
    result.push({
      id: `p_${userId}_${Date.now()}_${i}`,
      userId,
      startDate: s.toISOString().split('T')[0],
      endDate: e.toISOString().split('T')[0],
    })
  }
  return result
}

export function sortVotes(votes: Vote[]): Vote[] {
  return [...votes].sort((a, b) => b.userIds.length - a.userIds.length)
}
