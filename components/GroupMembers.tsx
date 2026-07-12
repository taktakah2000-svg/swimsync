'use client'

import { useAppStore } from '@/lib/store'

export default function GroupMembers() {
  const { user, members } = useAppStore()

  if (members.length === 0) {
    return <p className="text-sm text-lavender-400 py-4 text-center">لا توجد عضوات بعد</p>
  }

  return (
    <div className="space-y-2">
      {members.map((m) => {
        const isMe = m.id === user?.id
        return (
          <div
            key={m.id}
            className={`flex items-center justify-between bg-white rounded-xl p-4 border ${
              isMe ? 'border-lavender-300 bg-lavender-50' : 'border-lavender-100'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-lavender-200 flex items-center justify-center text-lavender-600 font-bold text-sm">
                {m.name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-lavender-800">{m.name}</p>
                <p className="text-xs text-lavender-400">
                  {isMe && '(أنت) '}
                  عضوة
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
