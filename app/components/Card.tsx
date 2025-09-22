import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  hover?: boolean
  glow?: boolean
  onClick?: () => void
  style?: React.CSSProperties
}

export default function Card({ children, className = '', hover = true, glow = false, onClick, style }: CardProps) {
  return (
    <div
      className={`
        rounded-2xl border transition-all duration-300
        ${hover ? 'hover:scale-105 hover:shadow-xl' : ''}
        ${glow ? 'hover:shadow-2xl hover:shadow-[var(--accent-primary)]/20' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
        boxShadow: 'var(--shadow-md)',
        ...style
      }}
      onClick={onClick}
    >
      {children}
    </div>
  )
}

interface CardHeaderProps {
  children: ReactNode
  className?: string
}

function CardHeader({ children, className = '' }: CardHeaderProps) {
  return (
    <div className={`p-6 border-b ${className}`} style={{ borderColor: 'var(--border)' }}>
      {children}
    </div>
  )
}

interface CardContentProps {
  children: ReactNode
  className?: string
}

function CardContent({ children, className = '' }: CardContentProps) {
  return (
    <div className={`p-6 ${className}`}>
      {children}
    </div>
  )
}

interface CardFooterProps {
  children: ReactNode
  className?: string
}

function CardFooter({ children, className = '' }: CardFooterProps) {
  return (
    <div className={`p-6 border-t ${className}`} style={{ borderColor: 'var(--border)' }}>
      {children}
    </div>
  )
}

Card.Header = CardHeader
Card.Content = CardContent
Card.Footer = CardFooter

export { Card, CardHeader, CardContent, CardFooter }