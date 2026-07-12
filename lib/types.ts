export interface PeriodEntry {
  id: string
  userId: string
  startDate: string
  endDate: string
}

export interface Member {
  id: string
  name: string
  email?: string
  avatar?: string
  status: 'invited' | 'joined'
}

export interface CheckItem {
  id: string
  text: string
  addedBy: string
  checked: boolean
}

export interface Trip {
  id: string
  title: string
  startDate: string
  endDate: string
  location: string
  activityType: string
  status: 'planning' | 'confirmed'
  confirmedBy: string[]
  createdBy: string
  createdAt: string
  notes: CheckItem[]
}

export interface CalendarDay {
  date: string
  dayOfMonth: number
  isAvailable: boolean
  isToday: boolean
  isPast: boolean
  isSelected: boolean
  conflictCount: number
}

export interface Group {
  id: string
  name: string
  members: Member[]
  createdAt: string
}

export interface Vote {
  date: string
  userIds: string[]
}
