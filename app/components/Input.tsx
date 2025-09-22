'use client'

import { InputHTMLAttributes, forwardRef } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  helperText?: string
  icon?: React.ReactNode
}

const Input = forwardRef<HTMLInputElement, InputProps>(({ label, error, helperText, icon, className = '', ...props }, ref) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>
          {label}
        </label>
      )}

      <div className="relative">
        <input
          ref={ref}
          className={`
            w-full px-4 py-3 rounded-xl border-2 transition-all duration-300
            bg-[var(--surface)] text-[var(--text-primary)]
            placeholder:text-[var(--text-tertiary)]
            focus:outline-none focus:border-[var(--accent-primary)] focus:ring-4 focus:ring-[var(--accent-primary)] focus:ring-opacity-20
            hover:border-[var(--border-hover)]
            ${error ? 'border-[var(--error)]' : 'border-[var(--border)]'}
            ${icon ? 'pl-12' : ''}
            ${className}
          `}
          {...props}
        />

        {icon && (
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none" style={{ color: 'var(--text-tertiary)' }}>
            {icon}
          </div>
        )}

        {/* Focus glow effect */}
        <div className="absolute inset-0 rounded-xl bg-[var(--accent-primary)] opacity-0 transition-opacity duration-300 pointer-events-none" />
      </div>

      {error && (
        <p className="mt-2 text-sm" style={{ color: 'var(--error)' }}>{error}</p>
      )}

      {helperText && !error && (
        <p className="mt-2 text-sm" style={{ color: 'var(--text-tertiary)' }}>{helperText}</p>
      )}
    </div>
  )
})

Input.displayName = 'Input'

export default Input