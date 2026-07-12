'use client'

import { useState, useMemo } from 'react'
import { useAppStore } from '@/lib/store'
import { buildMonthGrid, formatDate } from '@/lib/utils'
import { CalendarDay } from '@/lib/types'

const DAY_NAMES = ['ح', 'ن', 'ث', 'ر', 'خ', 'ج', 'س']

export default function Calendar() {
  const { periodEntries, members } = useAppStore()
  const today = new Date()
  const [year, setYear] = useState(today.getFullYear())
  const [month, setMonth] = useState(today.getMonth())
  const [selectedDay, setSelectedDay] = useState<CalendarDay | null>(null)

  const grid = useMemo(
    () => buildMonthGrid(periodEntries, year, month, selectedDay?.date),
    [periodEntries, year, month, selectedDay?.date]
  )

  const firstDayOfMonth = new Date(year, month, 1).getDay()

  const prevMonth = () => {
    if (month === 0) { setYear(y => y - 1); setMonth(11) }
    else setMonth(m => m - 1)
    setSelectedDay(null)
  }

  const nextMonth = () => {
    if (month === 11) { setYear(y => y + 1); setMonth(0) }
    else setMonth(m => m + 1)
    setSelectedDay(null)
  }

  const monthName = new Date(year, month).toLocaleDateString('ar-SA', {
    month: 'long', year: 'numeric',
  })

  if (periodEntries.length === 0) {
    return (
      <div className="text-center py-12 text-lavender-400 space-y-2">
        <p className="text-lg">التقويم المشترك</p>
        <p className="text-sm">لا توجد أي فترات مسجلة بعد</p>
      </div>
    )
  }

  const usersWithData = new Set(periodEntries.map(p => p.userId)).size

  return (
    <div className="space-y-4">
      <p className="text-xs text-lavender-400 text-center">
        {usersWithData} من {members.length} عضوات أدخلن أيامهن
      </p>

      <div className="flex items-center justify-between">
        <button onClick={prevMonth} className="p-2 rounded-xl hover:bg-lavender-100 transition-colors">
          <svg className="w-5 h-5 text-lavender-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className="text-lg font-bold text-lavender-800">{monthName}</h2>
        <button onClick={nextMonth} className="p-2 rounded-xl hover:bg-lavender-100 transition-colors">
          <svg className="w-5 h-5 text-lavender-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {DAY_NAMES.map((name) => (
          <div key={name} className="text-center text-xs font-bold text-lavender-400 py-2">{name}</div>
        ))}

        {Array(firstDayOfMonth).fill(null).map((_, i) => (
          <div key={`e-${i}`} />
        ))}

        {grid.map((day) => {
          const isSelected = selectedDay?.date === day.date
          const classes = [
            'relative rounded-xl py-2 text-center text-sm font-medium transition-all cursor-pointer select-none',
            day.isPast && !isSelected ? 'opacity-30' : '',
            day.isToday && !isSelected ? 'ring-2 ring-lavender-300' : '',
            isSelected ? 'ring-2 ring-lavender-500 bg-lavender-100' : '',
            day.isAvailable ? 'bg-mint-100 text-mint-700 hover:bg-mint-200' : 'bg-gray-100 text-gray-400 hover:bg-gray-200',
          ].filter(Boolean).join(' ')

          return (
            <button key={day.date} className={classes} onClick={() => setSelectedDay(day)}>
              {day.dayOfMonth}
              {!day.isAvailable && day.conflictCount > 0 && (
                <span className="block text-[9px] mt-0.5 text-gray-400 font-bold">
                  {day.conflictCount}
                </span>
              )}
              {day.isAvailable && !day.isPast && (
                <span className="block text-[8px] mt-0.5 text-mint-500">🏊</span>
              )}
            </button>
          )
        })}
      </div>

      {selectedDay && (
        <div className="bg-white rounded-xl p-4 border border-lavender-100 space-y-1">
          <p className="text-sm text-lavender-500">{formatDate(selectedDay.date)}</p>
          {selectedDay.isAvailable ? (
            <p className="font-bold text-mint-600">✅ يوم متاح للجميع</p>
          ) : (
            <p className="font-bold text-gray-500">
              ❌ تعارض مع {selectedDay.conflictCount} {selectedDay.conflictCount === 1 ? 'عضوة' : 'عضوات'}
            </p>
          )}
        </div>
      )}
    </div>
  )
}
