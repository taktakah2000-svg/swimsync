import { InputHTMLAttributes, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  error?: string
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => (
    <div className="space-y-1.5">
      <label className="block text-sm font-medium text-lavender-700">
        {label}
      </label>
      <input
        ref={ref}
        className={`w-full rounded-xl border-2 border-lavender-200 bg-white px-4 py-3 text-lavender-900 placeholder:text-lavender-300 focus:border-lavender-500 focus:outline-none transition-colors ${error ? 'border-red-400' : ''} ${className}`}
        {...props}
      />
      {error && <p className="text-sm text-red-500">{error}</p>}
    </div>
  )
)
Input.displayName = 'Input'
export default Input
