'use client'

import { useState } from 'react'
import Button from './ui/Button'
import { useAppStore } from '@/lib/store'
import { formatDate, generateRepeatingPeriods } from '@/lib/utils'

export default function PeriodForm() {
  const { user, periodEntries, addPeriodEntry, removePeriodEntry } = useAppStore()
  const [startDate, setStartDate] = useState('')
  const [duration, setDuration] = useState('5')
  const [repeat, setRepeat] = useState(false)
  const [repeatMonths, setRepeatMonths] = useState('3')

  const userPeriods = periodEntries.filter(p => p.userId === user?.id)

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!startDate || !duration || !user) return

    if (repeat) {
      const entries = generateRepeatingPeriods(user.id, startDate, parseInt(duration), parseInt(repeatMonths))
      for (const entry of entries) {
        await addPeriodEntry(entry.startDate, entry.endDate)
      }
    } else {
      const end = new Date(startDate)
      end.setDate(end.getDate() + parseInt(duration) - 1)
      await addPeriodEntry(startDate, end.toISOString().split('T')[0])
    }

    setStartDate('')
    setDuration('5')
    setRepeat(false)
  }

  return (
    <div className="space-y-4">
      <form onSubmit={handleAdd} className="space-y-3">
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-lavender-700">تاريخ بداية الدورة المتوقعة</label>
          <input
            type="date"
            className="w-full rounded-xl border-2 border-lavender-200 bg-white px-4 py-3 text-lavender-900 focus:border-lavender-500 focus:outline-none"
            value={startDate}
            onChange={e => setStartDate(e.target.value)}
            required
          />
        </div>
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-lavender-700">مدة الحيض المتوقعة (أيام)</label>
          <input
            type="number" min="2" max="10"
            className="w-full rounded-xl border-2 border-lavender-200 bg-white px-4 py-3 text-lavender-900 focus:border-lavender-500 focus:outline-none"
            value={duration}
            onChange={e => setDuration(e.target.value)}
            required
          />
        </div>
        <div className="flex items-center gap-3">
          <input id="repeat" type="checkbox" className="w-5 h-5 rounded border-lavender-300 text-lavender-500 focus:ring-lavender-300"
            checked={repeat} onChange={e => setRepeat(e.target.checked)} />
          <label htmlFor="repeat" className="text-sm text-lavender-600">كرر شهرياً</label>
          {repeat && (
            <div className="flex items-center gap-1 mr-auto">
              <label className="text-xs text-lavender-400">لمدة</label>
              <input type="number" min="2" max="12"
                className="w-16 rounded-lg border border-lavender-200 px-2 py-1 text-sm text-lavender-900 text-center focus:outline-none focus:border-lavender-500"
                value={repeatMonths} onChange={e => setRepeatMonths(e.target.value)} />
              <span className="text-xs text-lavender-400">أشهر</span>
            </div>
          )}
        </div>
        <Button type="submit" size="lg">{repeat ? `إضافة ${repeatMonths} فترات` : 'إضافة فترة'}</Button>
      </form>

      {userPeriods.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-bold text-lavender-600">فتراتك المسجلة ({userPeriods.length}):</p>
          <div className="max-h-48 overflow-y-auto space-y-1">
            {userPeriods.map(p => (
              <div key={p.id} className="flex items-center justify-between bg-lavender-50 rounded-xl px-4 py-2.5">
                <span className="text-sm text-lavender-700">{formatDate(p.startDate)} — {formatDate(p.endDate)}</span>
                <button onClick={() => removePeriodEntry(p.id)} className="text-red-400 hover:text-red-600 p-1 shrink-0">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <p className="text-xs text-lavender-400 text-center leading-relaxed">
        بياناتك خاصة بك. يتم إضافة يومين احتياط قبل وبعد كل فترة.
      </p>
    </div>
  )
}
