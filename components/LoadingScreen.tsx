export default function LoadingScreen() {
  return (
    <div className="max-w-lg mx-auto px-4 pt-40 text-center space-y-4">
      <div className="w-12 h-12 rounded-full border-4 border-lavender-200 border-t-lavender-500 animate-spin mx-auto" />
      <p className="text-lavender-400 text-sm">جاري التحميل...</p>
    </div>
  )
}
