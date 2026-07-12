'use client'

import { useRef, useState } from 'react'
import Button from './ui/Button'
import { useAppStore } from '@/lib/store'

export default function BackupRestore() {
  const { periodEntries, trips, votes, members, addPeriodEntry } = useAppStore()
  const fileRef = useRef<HTMLInputElement>(null)
  const [msg, setMsg] = useState('')
  const [error, setError] = useState('')

  const handleExport = () => {
    try {
      const data = { periodEntries, trips, votes, members, exportedAt: new Date().toISOString() }
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `swimsync_backup_${new Date().toISOString().split('T')[0]}.json`
      a.click()
      URL.revokeObjectURL(url)
      setMsg('تم التصدير بنجاح ✓')
      setError('')
    } catch {
      setError('فشل التصدير')
    }
    setTimeout(() => setMsg(''), 3000)
  }

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const data = JSON.parse(reader.result as string)
        if (data.periodEntries && Array.isArray(data.periodEntries)) {
          data.periodEntries.forEach(async (p: any) => {
            await addPeriodEntry(p.startDate, p.endDate)
          })
        }
        setMsg('تم الاستيراد بنجاح ✓')
        setError('')
        setTimeout(() => window.location.reload(), 1500)
      } catch {
        setError('الملف غير صالح. تأكد من اختيار ملف نسخة احتياطية صحيح.')
        setMsg('')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  return (
    <div className="bg-white rounded-2xl p-5 border border-lavender-100 space-y-4">
      <h3 className="font-bold text-lavender-700">النسخ الاحتياطي</h3>

      <div className="flex gap-3">
        <Button variant="secondary" size="sm" onClick={handleExport}>
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            تصدير
          </span>
        </Button>
        <Button variant="secondary" size="sm" onClick={() => fileRef.current?.click()}>
          <span className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
            استيراد
          </span>
        </Button>
        <input ref={fileRef} type="file" accept=".json" onChange={handleImport} className="hidden" />
      </div>

      {msg && <p className="text-sm text-mint-600">{msg}</p>}
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  )
}
