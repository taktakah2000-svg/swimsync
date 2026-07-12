'use client'

import { useState } from 'react'
import Button from '@/components/ui/Button'
import LoadingScreen from '@/components/LoadingScreen'
import { useAppStore } from '@/lib/store'

export default function GroupPage() {
  const { user, loading, groupId, inviteCode, members, joinGroupByCode } = useAppStore()
  const [joinCode, setJoinCode] = useState('')
  const [error, setError] = useState('')

  if (loading) return <LoadingScreen />
  if (!user || !groupId) return null

  const handleJoin = async () => {
    setError('')
    const err = await joinGroupByCode(joinCode.trim())
    if (err) setError(err)
    else setJoinCode('')
  }

  const inviteLink = inviteCode ? `${window.location.origin}/join?code=${inviteCode}` : ''

  return (
    <div className="max-w-lg mx-auto px-4 pt-6 space-y-6">
      <div className="text-center">
        <h1 className="text-xl font-bold text-lavender-800">المجموعة</h1>
        <p className="text-sm text-lavender-400 mt-1">{members.length} عضوات</p>
      </div>

      <div className="bg-white rounded-2xl p-5 border border-lavender-100 space-y-3">
        <h2 className="font-bold text-lavender-700">رابط الدعوة</h2>
        <p className="text-xs text-lavender-400">أرسلي هذا الرابط لصديقاتك للانضمام</p>
        {inviteCode ? (
          <div className="flex gap-2">
            <input
              className="flex-1 rounded-xl border-2 border-lavender-200 px-4 py-3 text-sm text-lavender-900 bg-lavender-50 focus:outline-none"
              value={inviteLink}
              readOnly
              dir="ltr"
            />
            <Button
              size="sm"
              onClick={() => { navigator.clipboard.writeText(inviteLink) }}
            >
              نسخ
            </Button>
          </div>
        ) : (
          <p className="text-sm text-lavender-400">جاري التحميل...</p>
        )}
      </div>

      <div className="bg-white rounded-2xl p-5 border border-lavender-100 space-y-3">
        <h2 className="font-bold text-lavender-700">انضمام برمز</h2>
        <div className="flex gap-2">
          <input
            className="flex-1 rounded-xl border-2 border-lavender-200 px-4 py-3 text-lavender-900 text-center focus:border-lavender-500 focus:outline-none"
            placeholder="رمز الدعوة"
            value={joinCode}
            onChange={e => setJoinCode(e.target.value)}
            dir="ltr"
          />
          <Button size="sm" onClick={handleJoin}>انضمام</Button>
        </div>
        {error && <p className="text-sm text-red-500">{error}</p>}
      </div>

      <div className="bg-white rounded-2xl p-5 border border-lavender-100 space-y-3">
        <h2 className="font-bold text-lavender-700">العضوات</h2>
        {members.length === 0 ? (
          <p className="text-sm text-lavender-400">لا توجد عضوات</p>
        ) : (
          <div className="space-y-2">
            {members.map((m: any) => (
              <div key={m.id} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-lavender-200 flex items-center justify-center text-lavender-600 font-bold text-sm">
                  {m.name.charAt(0)}
                </div>
                <span className="font-semibold text-lavender-800">{m.name}</span>
                {m.id === user.id && <span className="text-xs text-lavender-400">(أنت)</span>}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
