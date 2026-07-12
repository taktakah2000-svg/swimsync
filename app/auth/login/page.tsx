'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useAppStore } from '@/lib/store'
import Button from '@/components/ui/Button'

export default function LoginPage() {
  const router = useRouter()
  const { signIn } = useAppStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const err = await signIn(email, password)
    setLoading(false)
    if (err) setError(err)
    else router.push('/')
  }

  return (
    <div className="max-w-sm mx-auto px-4 pt-20 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold text-lavender-800">SwimSync</h1>
        <p className="text-lavender-400">تسجيل الدخول</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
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
            dir="ltr"
          />
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <Button type="submit" size="lg" disabled={loading}>
          {loading ? 'جاري...' : 'تسجيل الدخول'}
        </Button>
      </form>

      <p className="text-center text-sm text-lavender-400">
        ما عندك حساب؟{' '}
        <Link href="/auth/signup" className="text-lavender-600 font-semibold hover:underline">
          إنشاء حساب
        </Link>
      </p>
    </div>
  )
}
