'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAppStore } from '@/lib/store'
import Button from '@/components/ui/Button'

export default function SignupPage() {
  const router = useRouter()
  const { signUp } = useAppStore()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (password.length < 6) { setError('كلمة السر يجب أن تكون 6 أحرف على الأقل'); return }
    setError('')
    setLoading(true)
    const err = await signUp(email, password, name)
    setLoading(false)
    if (err) setError(err)
    else router.push('/onboarding')
  }

  return (
    <div className="max-w-sm mx-auto px-4 pt-20 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold text-lavender-800">SwimSync</h1>
        <p className="text-lavender-400">إنشاء حساب جديد</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-lavender-700">الاسم</label>
          <input
            className="w-full rounded-xl border-2 border-lavender-200 bg-white px-4 py-3 text-lavender-900 focus:border-lavender-500 focus:outline-none"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
        </div>
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-lavender-700">البريد الإلكتروني</label>
          <input
            type="email"
            className="w-full rounded-xl border-2 border-lavender-200 bg-white px-4 py-3 text-lavender-900 focus:border-lavender-500 focus:outline-none"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            dir="ltr"
          />
        </div>
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-lavender-700">كلمة السر</label>
          <input
            type="password"
            className="w-full rounded-xl border-2 border-lavender-200 bg-white px-4 py-3 text-lavender-900 focus:border-lavender-500 focus:outline-none"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            minLength={6}
            dir="ltr"
          />
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <Button type="submit" size="lg" disabled={loading}>
          {loading ? 'جاري...' : 'إنشاء الحساب'}
        </Button>
      </form>

      <p className="text-center text-sm text-lavender-400">
        عندك حساب؟{' '}
        <Link href="/auth/login" className="text-lavender-600 font-semibold hover:underline">
          تسجيل الدخول
        </Link>
      </p>
    </div>
  )
}
