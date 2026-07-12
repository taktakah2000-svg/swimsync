'use client'

import { useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { createClient } from '@/lib/supabase'
import LoadingScreen from './LoadingScreen'

const PUBLIC_ROUTES = ['/auth/login', '/auth/signup', '/onboarding']

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const supabase = createClient()
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
      setLoading(false)
      if (!data.user && !PUBLIC_ROUTES.includes(pathname)) {
        router.replace('/auth/login')
      }
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null)
    })

    return () => listener?.subscription.unsubscribe()
  }, [pathname, router])

  if (loading) return <LoadingScreen />
  if (!user && !PUBLIC_ROUTES.includes(pathname)) return null

  return <>{children}</>
}
