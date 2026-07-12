'use client'

import { useMemo } from 'react'
import { useAppStore } from '@/lib/store'
import { getNextAvailableDates, formatDate, sortVotes } from '@/lib/utils'

export default function PollPanel() {
  const { periodEntries, members, user, votes, voteDate, unvoteDate } = useAppStore()
  const nextDates = useMemo(() => getNextAvailableDates(periodEntries, 10), [periodEntries])
  const sortedVotes = useMemo(() => sortVotes(votes), [votes])

  if (nextDates.length === 0) return null

  return (
    <div className="bg-white rounded-2xl p-5 border border-lavender-100 space-y-4">
      <div>
        <h3 className="font-bold text-lavender-700">تصويت على التاريخ</h3>
        <p className="text-xs text-lavender-400">صوتي على التاريخ اللي يناسبك</p>
      </div>

      <div className="space-y-2">
        {nextDates.slice(0, 8).map(date => {
          const vote = votes.find(v => v.date === date)
          const count = vote ? vote.userIds.length : 0
          const votedByMe = vote ? vote.userIds.includes(user?.id || '') : false

          return (
            <button
              key={date}
              onClick={() => votedByMe ? unvoteDate(date) : voteDate(date)}
              className={`w-full flex items-center justify-between rounded-xl px-4 py-3 text-sm transition-all ${
                votedByMe
                  ? 'bg-lavender-100 border-2 border-lavender-400'
                  : 'bg-lavender-50 border-2 border-transparent hover:border-lavender-200'
              }`}
            >
              <span className="text-lavender-700">{formatDate(date)}</span>
              <span className="flex items-center gap-1">
                {votedByMe && <span className="text-lavender-500 text-xs">أنت ✓</span>}
                {count > 0 && (
                  <span className="text-xs bg-white rounded-full px-2 py-0.5 text-lavender-500 font-semibold">{count}</span>
                )}
              </span>
            </button>
          )
        })}
      </div>

      {sortedVotes.length > 0 && (
        <div className="bg-mint-50 rounded-xl p-3">
          <p className="text-xs font-bold text-mint-600 mb-1">أفضل التواريخ حسب التصويت:</p>
          {sortedVotes.slice(0, 3).map(v => (
            <p key={v.date} className="text-sm text-mint-700">
              {formatDate(v.date)} — {v.userIds.length} {v.userIds.length === 1 ? 'صوت' : 'أصوات'}
            </p>
          ))}
        </div>
      )}
    </div>
  )
}
