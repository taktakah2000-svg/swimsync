'use client'

import { useParams, useRouter } from 'next/navigation'
import Button from '@/components/ui/Button'
import TripNotes from '@/components/TripNotes'
import { useAppStore } from '@/lib/store'
import { formatDate } from '@/lib/utils'

export default function TripDetailPage() {
  const { id } = useParams<{ id: string }>()
  const router = useRouter()
  const { trips, members, user, loading, confirmTrip } = useAppStore()

  if (loading) return <div className="max-w-lg mx-auto px-4 pt-6" />

  const trip = trips.find((t) => t.id === id)

  if (!trip) {
    return (
      <div className="max-w-lg mx-auto px-4 pt-20 text-center space-y-4">
        <p className="text-lavender-500 text-lg">الرحلة غير موجودة</p>
        <Button variant="secondary" onClick={() => router.push('/trips')}>
          العودة للرحلات
        </Button>
      </div>
    )
  }

  const alreadyConfirmed = user ? trip.confirmedBy.includes(user.id) : false
  const confirmedMembers = members.filter((m) => trip.confirmedBy.includes(m.id))
  const pendingMembers = members.filter((m) => !trip.confirmedBy.includes(m.id))

  return (
    <div className="max-w-lg mx-auto px-4 pt-6 space-y-6">
      <button
        onClick={() => router.back()}
        className="flex items-center gap-1 text-sm text-lavender-500 hover:text-lavender-700"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        رجوع
      </button>

      <div className="bg-white rounded-2xl p-6 border border-lavender-100 space-y-4">
        <div className="flex items-start justify-between">
          <h1 className="text-2xl font-bold text-lavender-800">{trip.title}</h1>
          <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
            trip.status === 'confirmed'
              ? 'bg-mint-100 text-mint-700'
              : 'bg-lavender-100 text-lavender-600'
          }`}>
            {trip.status === 'confirmed' ? 'مؤكدة' : 'تخطيط'}
          </span>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex items-center gap-3 text-lavender-600">
            <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>
              {formatDate(trip.startDate)} — {formatDate(trip.endDate)}
            </span>
          </div>

          <div className="flex items-center gap-3 text-lavender-600">
            <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>{trip.location}</span>
          </div>

          <div className="flex items-center gap-3 text-lavender-600">
            <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span>{trip.activityType}</span>
          </div>
        </div>

        <Button
          size="lg"
          variant={alreadyConfirmed ? 'secondary' : 'primary'}
          onClick={() => confirmTrip(trip.id)}
        >
          {alreadyConfirmed ? '✓ تم تأكيد الحضور' : 'تأكيد الحضور'}
        </Button>
      </div>

      <TripNotes trip={trip} />

      <div className="bg-white rounded-2xl p-5 border border-lavender-100 space-y-3">
        <h3 className="font-bold text-lavender-700">حالة الحضور</h3>

        {confirmedMembers.length > 0 && (
          <div>
            <p className="text-xs text-mint-600 font-medium mb-2">مؤكد ({confirmedMembers.length})</p>
            <div className="space-y-2">
              {confirmedMembers.map((m) => (
                <div key={m.id} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-mint-100 flex items-center justify-center text-mint-600 font-bold text-xs">
                    {m.name.charAt(0)}
                  </div>
                  <span className="text-sm text-lavender-700">{m.name}</span>
                  <span className="text-xs text-mint-500 mr-auto">✅</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {pendingMembers.length > 0 && (
          <div>
            <p className="text-xs text-lavender-400 font-medium mb-2">لم يؤكد بعد ({pendingMembers.length})</p>
            <div className="space-y-2">
              {pendingMembers.map((m) => (
                <div key={m.id} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-lavender-100 flex items-center justify-center text-lavender-400 font-bold text-xs">
                    {m.name.charAt(0)}
                  </div>
                  <span className="text-sm text-lavender-500">{m.name}</span>
                  <span className="text-xs text-lavender-300 mr-auto">⏳</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
