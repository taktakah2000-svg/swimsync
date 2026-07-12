import Calendar from '@/components/Calendar'

export default function CalendarPage() {
  return (
    <div className="max-w-lg mx-auto px-4 pt-6">
      <div className="text-center mb-6">
        <h1 className="text-xl font-bold text-lavender-800">التقويم المشترك</h1>
        <p className="text-sm text-lavender-400 mt-1">
          الأخضر = متاح للجميع • الرمادي = يوجد تعارض
        </p>
        <p className="text-xs text-lavender-300 mt-2">
          * يتم إضافة يومين احتياط قبل وبعد كل فترة لضمان الراحة
        </p>
      </div>
      <Calendar />
    </div>
  )
}
