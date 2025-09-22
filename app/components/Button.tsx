'use client'

import { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  loading?: boolean
  children: ReactNode
}

export default function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  children,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-semibold transition-all duration-300 focus-visible rounded-lg group relative overflow-hidden'

  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  }

  const variantStyles = {
    primary: `text-white bg-gradient-to-r from-[var(--accent-primary)] to-[var(--accent-primary-hover)]
               hover:shadow-lg hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed`,
    secondary: `bg-[var(--surface)] text-[var(--text-primary)] border-2 border-[var(--border)]
                hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] hover:scale-105 active:scale-95`,
    outline: `bg-transparent text-[var(--accent-primary)] border-2 border-[var(--accent-primary)]
              hover:bg-[var(--accent-primary)] hover:text-white active:scale-95`,
    ghost: `bg-transparent text-[var(--text-secondary)] hover:bg-[var(--surface-secondary)]
            hover:text-[var(--text-primary)] active:scale-95`
  }

  const combinedStyles = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`

  return (
    <button
      className={combinedStyles}
      disabled={disabled || loading}
      {...props}
    >
      {/* Loading spinner */}
      {loading && (
        <svg className="animate-spin -ml-1 mr-3 h-5 w-5" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}

      {/* Button content */}
      <span className={`transition-transform duration-200 ${loading ? 'opacity-50' : ''}`}>{children}</span>

      {/* Ripple effect on click */}
      <div className="absolute inset-0 rounded-lg bg-white opacity-0 group-active:opacity-20 transition-opacity duration-150" />
    </button>
  )
}