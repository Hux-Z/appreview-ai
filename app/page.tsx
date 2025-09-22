export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
      <div className="text-center max-w-4xl mx-auto animate-fade-in">
        {/* 主要标题 - 渐变文字效果 */}
        <h1 className="text-display mb-6 font-extrabold text-gradient text-balance">
          Transform App Reviews Into
          <br />
          Actionable Intelligence
        </h1>

        {/* 副标题 */}
        <p className="text-body-large mb-12 text-[var(--text-secondary)] text-balance max-w-2xl mx-auto">
          Harness the power of AI to analyze, categorize, and extract meaningful insights
          from thousands of app reviews across multiple platforms and regions.
        </p>

        {/* CTA按钮区域 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-20">
          <a
            href="/apps"
            className="group inline-flex items-center px-8 py-4 rounded-xl font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-xl animate-scale-in"
            style={{
              background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-primary-hover))',
              boxShadow: 'var(--shadow-lg)'
            }}
          >
            <span>Get Started</span>
            <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>

          <a
            href="/reviews"
            className="group inline-flex items-center px-8 py-4 rounded-xl font-semibold border-2 transition-all duration-300 hover:scale-105 animate-scale-in"
            style={{
              borderColor: 'var(--border)',
              color: 'var(--text-secondary)'
            }}
          >
            <span>View Reviews</span>
            <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </a>
        </div>

        {/* 特性展示 */}
        <div className="grid md:grid-cols-3 gap-8 text-left">
          <div className="group p-6 rounded-2xl transition-all duration-300 hover:scale-105 animate-fade-in" style={{ backgroundColor: 'var(--surface)', boxShadow: 'var(--shadow-md)' }}>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h3 className="text-heading-3 font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Advanced Analytics</h3>
            <p className="text-body-small" style={{ color: 'var(--text-secondary)' }}>
              Deep sentiment analysis and trend identification across millions of reviews
            </p>
          </div>

          <div className="group p-6 rounded-2xl transition-all duration-300 hover:scale-105 animate-fade-in" style={{ animationDelay: '0.1s', backgroundColor: 'var(--surface)', boxShadow: 'var(--shadow-md)' }}>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-heading-3 font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Global Coverage</h3>
            <p className="text-body-small" style={{ color: 'var(--text-secondary)' }}>
              Multi-region support with localized insights for international markets
            </p>
          </div>

          <div className="group p-6 rounded-2xl transition-all duration-300 hover:scale-105 animate-fade-in" style={{ animationDelay: '0.2s', backgroundColor: 'var(--surface)', boxShadow: 'var(--shadow-md)' }}>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-heading-3 font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>Real-time Updates</h3>
            <p className="text-body-small" style={{ color: 'var(--text-secondary)' }}>
              Instant notifications and live dashboard updates as new reviews arrive
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}