import type { Metadata } from 'next'
import './globals.css'
import ThemeToggle from './components/ThemeToggle'

export const metadata: Metadata = {
  title: 'AppReview AI-Insight',
  description: 'Intelligent App Review Analysis Platform',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="min-h-screen" style={{ backgroundColor: 'var(--background)' }}>
          {/* 精致导航栏 - 玻璃拟态效果 */}
          <header className="sticky top-0 z-50 glass-effect border-b" style={{ borderColor: 'var(--border)' }}>
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
              <div className="flex justify-between items-center py-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h1 className="text-heading-3 font-semibold" style={{ color: 'var(--text-primary)' }}>
                      AppReview AI
                    </h1>
                    <p className="text-caption" style={{ color: 'var(--text-tertiary)' }}>Intelligent Review Analytics</p>
                  </div>
                </div>
                <nav className="flex items-center space-x-6">
                  <a href="/apps" className="text-sm font-medium transition-colors hover:text-[var(--accent-primary)]" style={{ color: 'var(--text-secondary)' }}>
                    Apps
                  </a>
                  <a href="/reviews" className="text-sm font-medium transition-colors hover:text-[var(--accent-primary)]" style={{ color: 'var(--text-secondary)' }}>
                    Reviews
                  </a>
                  <ThemeToggle />
                </nav>
              </div>
            </div>
          </header>

          {/* 主要内容区域 */}
          <main className="flex-1">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}