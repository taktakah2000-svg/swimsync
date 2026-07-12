'use client'

import Link from 'next/link'
import { Trip } from '@/lib/types'
import { formatDateShort } from '@/lib/utils'

interface TripCardProps {
  trip: Trip
  memberCount: number
}

export default function TripCard({ trip, memberCount }: TripCardProps) {
  const confirmedCount = trip.confirmedBy.length

  return (
    <Link
      href={`/trips/${trip.id}`}
      className="block bg-white rounded-2xl p-5 border border-lavender-100 hover:shadow-md transition-shadow space-y-3"
    >
      <div className="flex items-start justify-between">
        <h3 className="font-bold text-lavender-800 text-lg">{trip.title}</h3>
        <span className={`text-xs font-semibold px-3 py-1 rounded-full ${
          trip.status === 'confirmed'
            ? 'bg-mint-100 text-mint-700'
            : 'bg-lavender-100 text-lavender-600'
        }`}>
          {trip.status === 'confirmed' ? 'مؤكدة' : 'تخطيط'}
        </span>
      </div>

      <div className="flex items-center gap-2 text-sm text-lavender-500">
        <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <span>{formatDateShort(trip.startDate)} — {formatDateShort(trip.endDate)}</span>
      </div>

      <div className="flex items-center gap-2 text-sm text-lavender-500">
        <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        <span>{trip.location}</span>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-lavender-100">
        <span className="text-xs text-lavender-400">
          {confirmedCount}/{memberCount} تأكيد
        </span>
        <div className="flex -space-x-2 rtl:space-x-reverse">
          {Array.from({ length: Math.min(confirmedCount, 4) }).map((_, i) => (
            <div
              key={i}
              className="w-7 h-7 rounded-full bg-lavender-200 border-2 border-white flex items-center justify-center text-[10px] font-bold text-lavender-600"
            >
              {String.fromCharCode(65 + i)}
            </div>
          ))}
        </div>
      </div>
    </Link>
  )
}
