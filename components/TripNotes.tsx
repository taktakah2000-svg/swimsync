'use client'

import { useState } from 'react'
import { useAppStore } from '@/lib/store'
import { Trip } from '@/lib/types'

interface TripNotesProps {
  trip: Trip
}

export default function TripNotes({ trip }: TripNotesProps) {
  const { user, addCheckItem, toggleCheckItem, removeCheckItem } = useAppStore()
  const [text, setText] = useState('')

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    if (!text.trim() || !user) return
    addCheckItem(trip.id, text.trim())
    setText('')
  }

  return (
    <div className="bg-white rounded-2xl p-5 border border-lavender-100 space-y-3">
      <h3 className="font-bold text-lavender-700">قائمة التجهيزات</h3>

      <form onSubmit={handleAdd} className="flex gap-2">
        <input
          className="flex-1 rounded-xl border-2 border-lavender-200 px-4 py-2 text-sm text-lavender-900 placeholder:text-lavender-300 focus:border-lavender-500 focus:outline-none"
          placeholder="أضف شيئاً لتجهيزه..."
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-xl bg-lavender-500 text-white text-sm font-semibold hover:bg-lavender-600 transition-colors"
        >
          إضافة
        </button>
      </form>

      {(!trip.notes || trip.notes.length === 0) ? (
        <p className="text-sm text-lavender-400 text-center py-2">لم تضف أي شيء بعد</p>
      ) : (
        <div className="space-y-1.5 max-h-60 overflow-y-auto">
          {trip.notes.map(item => (
            <div key={item.id} className="flex items-center gap-3 group">
              <button
                onClick={() => toggleCheckItem(trip.id, item.id)}
                className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-colors ${
                  item.checked
                    ? 'bg-mint-400 border-mint-400 text-white'
                    : 'border-lavender-300 hover:border-lavender-500'
                }`}
              >
                {item.checked && (
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>
              <span className={`text-sm flex-1 ${item.checked ? 'line-through text-lavender-300' : 'text-lavender-700'}`}>
                {item.text}
              </span>
              <button
                onClick={() => removeCheckItem(trip.id, item.id)}
                className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-600 p-1 transition-opacity"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
