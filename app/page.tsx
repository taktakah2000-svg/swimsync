'use client'

import { useMemo } from 'react'
import { useRouter } from 'next/navigation'
import PeriodForm from '@/components/PeriodForm'
import PollPanel from '@/components/PollPanel'
import Button from '@/components/ui/Button'
import LoadingScreen from '@/components/LoadingScreen'
import { useAppStore } from '@/lib/store'
import { getNextAvailableDates, formatDate } from '@/lib/utils'
import Link from 'next/link'

export default function Home() {
  const { user, loading, groupId, members, periodEntries, signOut } = useAppStore()
  const router = useRouter()

  const nextCommonDates = useMemo(() => getNextAvailableDates(periodEntries, 5), [periodEntries])

  if (loading) return <LoadingScreen />
  if (!user) return null
  if (!groupId) {
    router.replace('/onboarding')
    return null
  }

  const otherMembersHaveData = periodEntries.some(p => p.userId !== user.id)

  return (
    <div className="max-w-lg mx-auto px-4 pt-6 space-y-8">
      <div className="flex items-center justify-between bg-white rounded-2xl p-4 border border-lavender-100">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-lavender-200 flex items-center justify-center text-lavender-600 font-bold text-lg">
            {user.email?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div>
            <p className="font-bold text-lavender-800">{user.email?.split('@')[0]}</p>
            <p className="text-xs text-lavender-400">{members.length} عضوات</p>
          </div>
        </div>
        <button onClick={signOut} className="text-xs text-red-400 hover:text-red-600">
          تسجيل خروج
        </button>
      </div>

      <section className="bg-white rounded-2xl p-5 border border-lavender-100 space-y-4">
        <h2 className="font-bold text-lavender-700">أيام الدورة المتوقعة</h2>
        <PeriodForm />
      </section>

      {otherMembersHaveData && (
        <section className="bg-white rounded-2xl p-5 border border-lavender-100 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-lavender-700">الأيام المتاحة للجميع</h2>
            <Link href="/calendar" className="text-xs text-lavender-500 hover:text-lavender-700">
              عرض التقويم
            </Link>
          </div>
          {nextCommonDates.length > 0 ? (
            <ul className="space-y-2">
              {nextCommonDates.map((date) => (
                <li key={date} className="flex items-center gap-3 text-sm text-mint-700 bg-mint-50 rounded-xl px-4 py-3">
                  <span className="w-2 h-2 rounded-full bg-mint-400 shrink-0" />
                  <span>{formatDate(date)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-lavender-400">لا توجد أيام متاحة مشتركة في المدى القريب</p>
          )}
        </section>
      )}

      {otherMembersHaveData && <PollPanel />}

      {!otherMembersHaveData && (
        <section className="bg-lavender-100 rounded-2xl p-5 text-center">
          <p className="text-sm text-lavender-600">
            انتظر حتى تدخل باقي العضوات أيام دورتهن لعرض الأيام المتاحة للجميع
          </p>
          <Link href="/group">
            <Button variant="secondary" size="sm" className="mt-3">
              دعوة صديقات
            </Button>
          </Link>
        </section>
      )}
    </div>
  )
}
