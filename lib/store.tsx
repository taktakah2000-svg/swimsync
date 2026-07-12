'use client'

import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react'
import { createClient } from './supabase'
import { PeriodEntry, Member, Trip, CheckItem, Vote } from './types'

interface AppState {
  user: any | null
  loading: boolean
  groupId: string | null
  inviteCode: string | null
  members: Member[]
  periodEntries: PeriodEntry[]
  trips: Trip[]
  votes: Vote[]
  signUp: (email: string, password: string, name: string) => Promise<string | null>
  signIn: (email: string, password: string) => Promise<string | null>
  signOut: () => Promise<void>
  createGroup: (name: string) => Promise<void>
  joinGroupByCode: (code: string) => Promise<string | null>
  addPeriodEntry: (startDate: string, endDate: string) => Promise<void>
  removePeriodEntry: (id: string) => Promise<void>
  addTrip: (data: Partial<Trip>) => Promise<void>
  confirmTrip: (tripId: string) => Promise<void>
  addCheckItem: (tripId: string, text: string) => Promise<void>
  toggleCheckItem: (tripId: string, itemId: string) => Promise<void>
  removeCheckItem: (tripId: string, itemId: string) => Promise<void>
  voteDate: (date: string) => Promise<void>
  unvoteDate: (date: string) => Promise<void>
  refreshData: () => Promise<void>
}

const AppContext = createContext<AppState | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<any | null>(null)
  const [loading, setLoading] = useState(true)
  const [groupId, setGroupId] = useState<string | null>(null)
  const [inviteCode, setInviteCode] = useState<string | null>(null)
  const [members, setMembers] = useState<Member[]>([])
  const [periodEntries, setPeriodEntries] = useState<PeriodEntry[]>([])
  const [trips, setTrips] = useState<Trip[]>([])
  const [votes, setVotes] = useState<Vote[]>([])

  const supabase = createClient()

  const signUp = useCallback(async (email: string, password: string, name: string): Promise<string | null> => {
    const { data, error } = await supabase.auth.signUp({ email, password })
    if (error) return error.message
    if (data.user) {
      await supabase.from('profiles').upsert({ id: data.user.id, name })
    }
    return null
  }, [supabase])

  const signIn = useCallback(async (email: string, password: string): Promise<string | null> => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    return error ? error.message : null
  }, [supabase])

  const signOut = useCallback(async () => {
    await supabase.auth.signOut()
  }, [supabase])

  const createGroup = useCallback(async (name: string) => {
    const u = (await supabase.auth.getUser()).data.user
    if (!u) return
    const { data: g } = await supabase.from('groups').insert({ name, created_by: u.id }).select().single()
    if (g) {
      await supabase.from('group_members').insert({ group_id: g.id, user_id: u.id, role: 'admin' })
      setGroupId(g.id)
      setInviteCode(g.invite_code)
    }
  }, [supabase])

  const joinGroupByCode = useCallback(async (code: string): Promise<string | null> => {
    const u = (await supabase.auth.getUser()).data.user
    if (!u) return 'يجب تسجيل الدخول أولاً'
    const { data: g } = await supabase.from('groups').select().eq('invite_code', code).single()
    if (!g) return 'رمز الدعوة غير صحيح'
    const { error } = await supabase.from('group_members').insert({ group_id: g.id, user_id: u.id })
    if (error) return 'أنت بالفعل عضو في هذه المجموعة'
    setGroupId(g.id)
    setInviteCode(g.invite_code)
    return null
  }, [supabase])

  const refreshData = useCallback(async () => {
    const u = (await supabase.auth.getUser()).data.user
    if (!u) return

    const { data: myGroups } = await supabase.from('group_members').select('group_id').eq('user_id', u.id)
    if (!myGroups || myGroups.length === 0) return

    const gid = myGroups[0].group_id
    setGroupId(gid)

    const { data: group } = await supabase.from('groups').select('invite_code').eq('id', gid).single()
    if (group) setInviteCode(group.invite_code)

    const { data: mems } = await supabase
      .from('group_members')
      .select('user_id, profiles(name)')
      .eq('group_id', gid)
    if (mems) setMembers(mems.map((m: any) => ({ id: m.user_id, name: m.profiles?.name || 'مستخدم', status: 'joined' as const })))

    const { data: periods } = await supabase.from('period_entries').select().eq('group_id', gid)
    if (periods) setPeriodEntries(periods.map((p: any) => ({ id: p.id, userId: p.user_id, startDate: p.start_date, endDate: p.end_date })))

    const { data: tripsData } = await supabase.from('trips').select().eq('group_id', gid)
    if (tripsData) {
      const tripsWithNotes = await Promise.all(tripsData.map(async (t: any) => {
        const { data: notes } = await supabase.from('trip_notes').select().eq('trip_id', t.id)
        const { data: confs } = await supabase.from('trip_confirmations').select('user_id').eq('trip_id', t.id)
        return {
          id: t.id,
          title: t.title,
          startDate: t.start_date,
          endDate: t.end_date,
          location: t.location || '',
          activityType: t.activity_type || 'سباحة',
          status: t.status,
          confirmedBy: confs?.map((c: any) => c.user_id) || [],
          createdBy: t.created_by,
          createdAt: t.created_at,
          notes: notes?.map((n: any) => ({ id: n.id, text: n.text, addedBy: n.added_by, checked: n.checked })) || [],
        }
      }))
      setTrips(tripsWithNotes)
    }

    const { data: v } = await supabase.from('votes').select().eq('group_id', gid)
    if (v) {
      const grouped: Record<string, string[]> = {}
      v.forEach((vote: any) => {
        if (!grouped[vote.date]) grouped[vote.date] = []
        grouped[vote.date].push(vote.user_id)
      })
      setVotes(Object.entries(grouped).map(([date, userIds]) => ({ date, userIds })))
    }
  }, [supabase])

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      setUser(data.user)
      setLoading(false)
      if (data.user) refreshData()
    })

    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user || null)
      if (event === 'SIGNED_IN') refreshData()
    })

    return () => listener?.subscription.unsubscribe()
  }, [supabase, refreshData])

  const addPeriodEntry = useCallback(async (startDate: string, endDate: string) => {
    if (!groupId) return
    const u = (await supabase.auth.getUser()).data.user
    if (!u) return
    await supabase.from('period_entries').insert({ user_id: u.id, group_id: groupId, start_date: startDate, end_date: endDate })
    await refreshData()
  }, [supabase, groupId, refreshData])

  const removePeriodEntry = useCallback(async (id: string) => {
    await supabase.from('period_entries').delete().eq('id', id)
    await refreshData()
  }, [supabase, refreshData])

  const addTrip = useCallback(async (data: Partial<Trip>) => {
    if (!groupId) return
    const u = (await supabase.auth.getUser()).data.user
    if (!u) return
    await supabase.from('trips').insert({
      group_id: groupId, title: data.title, start_date: data.startDate,
      end_date: data.endDate, location: data.location, activity_type: data.activityType,
      created_by: u.id,
    })
    await refreshData()
  }, [supabase, groupId, refreshData])

  const confirmTrip = useCallback(async (tripId: string) => {
    const u = (await supabase.auth.getUser()).data.user
    if (!u) return
    await supabase.from('trip_confirmations').insert({ trip_id: tripId, user_id: u.id })
    await refreshData()
  }, [supabase, refreshData])

  const addCheckItem = useCallback(async (tripId: string, text: string) => {
    const u = (await supabase.auth.getUser()).data.user
    if (!u) return
    await supabase.from('trip_notes').insert({ trip_id: tripId, text, added_by: u.id })
    await refreshData()
  }, [supabase, refreshData])

  const toggleCheckItem = useCallback(async (tripId: string, itemId: string) => {
    const trip = trips.find(t => t.id === tripId)
    const item = trip?.notes.find(n => n.id === itemId)
    if (!item) return
    await supabase.from('trip_notes').update({ checked: !item.checked }).eq('id', itemId)
    await refreshData()
  }, [supabase, trips, refreshData])

  const removeCheckItem = useCallback(async (tripId: string, itemId: string) => {
    await supabase.from('trip_notes').delete().eq('id', itemId)
    await refreshData()
  }, [supabase, refreshData])

  const voteDate = useCallback(async (date: string) => {
    if (!groupId) return
    const u = (await supabase.auth.getUser()).data.user
    if (!u) return
    await supabase.from('votes').insert({ group_id: groupId, date, user_id: u.id })
    await refreshData()
  }, [supabase, groupId, refreshData])

  const unvoteDate = useCallback(async (date: string) => {
    const u = (await supabase.auth.getUser()).data.user
    if (!u) return
    await supabase.from('votes').delete().eq('date', date).eq('user_id', u.id)
    await refreshData()
  }, [supabase, refreshData])

  return (
    <AppContext.Provider value={{
      user, loading, groupId, inviteCode, members, periodEntries, trips, votes,
      signUp, signIn, signOut, createGroup, joinGroupByCode,
      addPeriodEntry, removePeriodEntry, addTrip, confirmTrip,
      addCheckItem, toggleCheckItem, removeCheckItem,
      voteDate, unvoteDate, refreshData,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useAppStore() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useAppStore must be used within AppProvider')
  return ctx
}
