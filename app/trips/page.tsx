'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { useAppStore } from '@/lib/store'
import { getNextAvailableDates, formatDate } from '@/lib/utils'
import TripCard from '@/components/TripCard'
import Button from '@/components/ui/Button'

export default function TripsPage() {
  const { trips, periodEntries, members, user, loading, addTrip } = useAppStore()
  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState('')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [location, setLocation] = useState('')
  const [activityType, setActivityType] = useState('سباحة')
  const nextDates = useMemo(() => getNextAvailableDates(periodEntries, 10), [periodEntries])

  if (loading) return <div className="max-w-lg mx-auto px-4 pt-6" />

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !startDate || !endDate || !location.trim() || !user) return

    addTrip({
      title: title.trim(),
      startDate,
      endDate,
      location: location.trim(),
      activityType,
    })

    setTitle('')
    setStartDate('')
    setEndDate('')
    setLocation('')
    setShowForm(false)
  }

  return (
    <div className="max-w-lg mx-auto px-4 pt-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold text-lavender-800">الرحلات</h1>
        <Button size="sm" onClick={() => setShowForm(!showForm)}>
          {showForm ? 'إلغاء' : '+ رحلة جديدة'}
        </Button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="bg-white rounded-2xl p-5 border border-lavender-100 space-y-3">
          <input
            className="w-full rounded-xl border-2 border-lavender-200 bg-white px-4 py-3 text-lavender-900 placeholder:text-lavender-300 focus:border-lavender-500 focus:outline-none"
            placeholder="اسم الرحلة"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-lavender-500 mb-1">من</label>
              <input
                type="date"
                className="w-full rounded-xl border-2 border-lavender-200 bg-white px-3 py-2 text-sm text-lavender-900 focus:border-lavender-500 focus:outline-none"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-lavender-500 mb-1">إلى</label>
              <input
                type="date"
                className="w-full rounded-xl border-2 border-lavender-200 bg-white px-3 py-2 text-sm text-lavender-900 focus:border-lavender-500 focus:outline-none"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                required
              />
            </div>
          </div>
          <input
            className="w-full rounded-xl border-2 border-lavender-200 bg-white px-4 py-3 text-lavender-900 placeholder:text-lavender-300 focus:border-lavender-500 focus:outline-none"
            placeholder="الموقع (مثال: شاليه، منتجع)"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            required
          />
          <select
            className="w-full rounded-xl border-2 border-lavender-200 bg-white px-4 py-3 text-lavender-900 focus:border-lavender-500 focus:outline-none"
            value={activityType}
            onChange={(e) => setActivityType(e.target.value)}
          >
            <option>سباحة</option>
            <option>شاطئ</option>
            <option>منتجع صحي</option>
            <option>نزهة</option>
            <option>أخرى</option>
          </select>

          {nextDates.length > 0 && (
            <div className="bg-mint-50 rounded-xl p-3">
              <p className="text-xs font-bold text-mint-600 mb-2">أقرب التواريخ المتاحة للجميع:</p>
              <div className="flex flex-wrap gap-1">
                {nextDates.slice(0, 5).map((d) => (
                  <button
                    key={d}
                    type="button"
                    className="text-xs bg-white rounded-lg px-2 py-1 text-mint-700 border border-mint-200 hover:bg-mint-100"
                    onClick={() => {
                      setStartDate(d)
                      setEndDate(d)
                    }}
                  >
                    {formatDate(d)}
                  </button>
                ))}
              </div>
            </div>
          )}

          <Button type="submit" size="lg">إنشاء الرحلة</Button>
        </form>
      )}

      {trips.length === 0 ? (
        <div className="text-center py-12 text-lavender-400">
          <p className="text-lg mb-2">لا توجد رحلات بعد</p>
          <p className="text-sm">أنشئ أول رحلة وابدأ التنسيق</p>
        </div>
      ) : (
        <div className="space-y-4">
          {trips.map((trip) => (
            <TripCard key={trip.id} trip={trip} memberCount={members.length} />
          ))}
        </div>
      )}
    </div>
  )
}
