'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAppStore } from '@/lib/store'
import Button from '@/components/ui/Button'

export default function OnboardingPage() {
  const router = useRouter()
  const { createGroup, joinGroupByCode } = useAppStore()
  const [step, setStep] = useState(0)
  const [groupName, setGroupName] = useState('')
  const [inviteCode, setInviteCode] = useState('')
  const [error, setError] = useState('')

  const handleCreateGroup = async () => {
    await createGroup(groupName || 'مجموعتي')
    router.push('/')
  }

  const handleJoinGroup = async () => {
    setError('')
    const err = await joinGroupByCode(inviteCode.trim())
    if (err) setError(err)
    else router.push('/')
  }

  const slides = [
    {
      title: 'مرحباً بك في SwimSync',
      desc: 'تطبيق ينسق أيام السباحة والفعاليات المائية مع صديقاتك بخصوصية تامة',
      emoji: '🏊',
    },
    {
      title: 'كل واحدة تدخل أيامها',
      desc: 'أنتِ فقط من ترى أيام دورتك. التطبيق يحسب الأيام المناسبة للجميع بدون كشف أي بيانات',
      emoji: '🤫',
    },
    {
      title: 'خططي لرحلتك',
      desc: 'صوتي على التاريخ المناسب وجهزي القائمة واستمتعي',
      emoji: '🎉',
    },
  ]

  if (step < 3) {
    const s = slides[step]
    return (
      <div className="max-w-sm mx-auto px-4 pt-28 text-center space-y-8">
        <div className="text-6xl">{s.emoji}</div>
        <div className="space-y-3">
          <h1 className="text-2xl font-bold text-lavender-800">{s.title}</h1>
          <p className="text-lavender-400 leading-relaxed">{s.desc}</p>
        </div>
        <div className="flex justify-center gap-2">
          {[0, 1, 2].map(i => (
            <div key={i} className={`w-2.5 h-2.5 rounded-full ${i === step ? 'bg-lavender-500' : 'bg-lavender-200'}`} />
          ))}
        </div>
        <Button onClick={() => setStep(s => s + 1)} size="lg">
          {step === 2 ? 'ابدأ' : 'التالي'}
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-sm mx-auto px-4 pt-20 space-y-6">
      <h1 className="text-xl font-bold text-lavender-800 text-center">أنشئ أو انضم لمجموعة</h1>

      <div className="bg-white rounded-2xl p-5 border border-lavender-100 space-y-4">
        <h2 className="font-bold text-lavender-700">مجموعة جديدة</h2>
        <input
          className="w-full rounded-xl border-2 border-lavender-200 px-4 py-3 text-lavender-900 focus:border-lavender-500 focus:outline-none"
          placeholder="اسم المجموعة (اختياري)"
          value={groupName}
          onChange={e => setGroupName(e.target.value)}
        />
        <Button onClick={handleCreateGroup} size="lg">
          إنشاء مجموعة
        </Button>
      </div>

      <div className="flex items-center gap-3">
        <hr className="flex-1 border-lavender-200" />
        <span className="text-sm text-lavender-400">أو</span>
        <hr className="flex-1 border-lavender-200" />
      </div>

      <div className="bg-white rounded-2xl p-5 border border-lavender-100 space-y-4">
        <h2 className="font-bold text-lavender-700">انضمام لمجموعة</h2>
        <input
          className="w-full rounded-xl border-2 border-lavender-200 px-4 py-3 text-lavender-900 focus:border-lavender-500 focus:outline-none text-center"
          placeholder="رمز الدعوة"
          value={inviteCode}
          onChange={e => setInviteCode(e.target.value)}
        />
        {error && <p className="text-sm text-red-500">{error}</p>}
        <Button onClick={handleJoinGroup} variant="secondary" size="lg">
          انضمام
        </Button>
      </div>
    </div>
  )
}
