'use client'

import { useState, useEffect } from 'react'
import Card from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'
import LoadingSpinner from '../components/LoadingSpinner'

interface SearchResult {
  appId: string
  name: string
  iconUrl?: string
  artist: string
  description?: string
}

interface App {
  id: string
  appleAppId: string
  name: string
  country: string
  iconUrl?: string
  createdAt: string
}

export default function AppsPage() {
  const [apps, setApps] = useState<App[]>([])
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    appleAppId: '',
    country: 'us'
  })
  const [searchMode, setSearchMode] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState<SearchResult[]>([])
  const [isSearching, setIsSearching] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const countries = [
    { code: 'us', name: 'United States', flag: '🇺🇸' },
    { code: 'cn', name: 'China', flag: '🇨🇳' },
    { code: 'jp', name: 'Japan', flag: '🇯🇵' },
    { code: 'kr', name: 'South Korea', flag: '🇰🇷' },
    { code: 'gb', name: 'United Kingdom', flag: '🇬🇧' },
    { code: 'de', name: 'Germany', flag: '🇩🇪' },
    { code: 'fr', name: 'France', flag: '🇫🇷' },
    { code: 'ca', name: 'Canada', flag: '🇨🇦' },
    { code: 'au', name: 'Australia', flag: '🇦🇺' },
  ]

  useEffect(() => {
    fetchApps()
  }, [])

  const fetchApps = async () => {
    try {
      const response = await fetch('/api/apps')
      if (response.ok) {
        const data = await response.json()
        setApps(data)
      }
    } catch (error) {
      console.error('Error fetching apps:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/apps', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setFormData({ appleAppId: '', country: 'us' })
        fetchApps()
      } else {
        const error = await response.json()
        alert(error.error || 'Error adding app')
      }
    } catch (error) {
      console.error('Error adding app:', error)
      alert('Error adding app')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSearching(true)

    try {
      const response = await fetch(`/api/apps/search?query=${encodeURIComponent(searchQuery)}&country=${formData.country}`)
      if (response.ok) {
        const data = await response.json()
        setSearchResults(data)
      } else {
        alert('Search failed')
      }
    } catch (error) {
      console.error('Error searching apps:', error)
      alert('Error searching apps')
    } finally {
      setIsSearching(false)
    }
  }

  const handleSelectApp = (app: SearchResult) => {
    setFormData({ ...formData, appleAppId: app.appId })
    setSearchResults([])
    setSearchQuery('')
    setSearchMode(false)
  }

  const handleDelete = async (appId: string) => {
    if (!confirm('Are you sure you want to delete this app?')) return

    try {
      const response = await fetch(`/api/apps/${appId}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        fetchApps()
      }
    } catch (error) {
      console.error('Error deleting app:', error)
    }
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="text-center">
          <LoadingSpinner size="lg" />
          <p className="mt-4 text-[var(--text-secondary)]">Loading your apps...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
      <div className="mb-12 animate-fade-in">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
          <div>
            <h2 className="text-heading-2 font-bold text-[var(--text-primary)] mb-2">App Management</h2>
            <p className="text-body" style={{ color: 'var(--text-secondary)' }}>Add and manage apps to track their reviews</p>
          </div>

          <Button
            variant={searchMode ? 'secondary' : 'primary'}
            onClick={() => setSearchMode(!searchMode)}
          >
            <span className="flex items-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span>{searchMode ? 'Manual Entry' : 'Search Apps'}</span>
            </span>
          </Button>
        </div>

        <Card glow>
          <Card.Content>
            {searchMode ? (
              <form onSubmit={handleSearch} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label="App Name"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="e.g., WeChat, TikTok, Instagram"
                    required
                    icon={
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    }
                  />
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>Country/Region</label>
                    <select
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none focus:ring-4 focus:ring-[var(--accent-primary)] focus:ring-opacity-20 transition-all duration-300"
                    >
                      {countries.map((country) => (
                        <option key={country.code} value={country.code}>
                          {country.flag} {country.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button type="submit" loading={isSearching}>
                    <span className="flex items-center space-x-2">
                      <span>{isSearching ? 'Searching...' : 'Search Apps'}</span>
                      {!isSearching && (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      )}
                    </span>
                  </Button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input
                    label="Apple App ID"
                    type="text"
                    value={formData.appleAppId}
                    onChange={(e) => setFormData({ ...formData, appleAppId: e.target.value })}
                    placeholder="e.g., 6448311069"
                    required
                    helperText="Find this in your App Store Connect dashboard"
                  />
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>Country/Region</label>
                    <select
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border-2 border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] focus:border-[var(--accent-primary)] focus:outline-none focus:ring-4 focus:ring-[var(--accent-primary)] focus:ring-opacity-20 transition-all duration-300"
                    >
                      {countries.map((country) => (
                        <option key={country.code} value={country.code}>
                          {country.flag} {country.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button type="submit" loading={isSubmitting}>
                    <span>{isSubmitting ? 'Adding App...' : 'Add App'}</span>
                  </Button>
                </div>
              </form>
            )}

            {/* Search Results */}
            {searchResults.length > 0 && (
              <div className="mt-8 pt-6 border-t" style={{ borderColor: 'var(--border)' }}>
                <h3 className="text-heading-3 font-semibold mb-6" style={{ color: 'var(--text-primary)' }}>Search Results</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
                  {searchResults.map((app) => (
                    <Card key={app.appId} hover className="cursor-pointer group" onClick={() => handleSelectApp(app)}>
                      <Card.Content className="p-4">
                        <div className="flex items-start space-x-4">
                          {app.iconUrl && (
                            <img
                              src={app.iconUrl}
                              alt={app.name}
                              className="w-12 h-12 rounded-xl flex-shrink-0 group-hover:scale-110 transition-transform"
                            />
                          )}
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-[var(--text-primary)] truncate">{app.name}</h4>
                            <p className="text-sm text-[var(--text-secondary)]">{app.artist}</p>
                            {app.description && (
                              <p className="text-sm text-[var(--text-tertiary)] mt-2 line-clamp-2">{app.description}</p>
                            )}
                            <p className="text-xs text-[var(--text-tertiary)] mt-2 font-mono">ID: {app.appId}</p>
                          </div>
                          <Button
                            variant="primary"
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation()
                              handleSelectApp(app)
                            }}
                            className="flex-shrink-0"
                          >
                            Select
                          </Button>
                        </div>
                      </Card.Content>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </Card.Content>
        </Card>
      </div>

      <div className="animate-fade-in">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-heading-2 font-bold text-[var(--text-primary)]">Tracked Apps</h2>
          <div className="text-sm" style={{ color: 'var(--text-secondary)' }}>{apps.length} apps</div>
        </div>

        {apps.length === 0 ? (
          <Card className="text-center py-16">
            <Card.Content>
              <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center opacity-50">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
              </div>
              <h3 className="text-heading-3 font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>No apps tracked yet</h3>
              <p className="text-body" style={{ color: 'var(--text-secondary)' }}>Add your first app above to start tracking reviews</p>
            </Card.Content>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {apps.map((app, index) => (
              <Card key={app.id} hover glow className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <Card.Content className="p-6">
                  <div className="flex items-start space-x-4">
                    {app.iconUrl ? (
                      <img
                        src={app.iconUrl}
                        alt={app.name}
                        className="w-16 h-16 rounded-2xl flex-shrink-0 shadow-lg"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center flex-shrink-0 shadow-lg">
                        <span className="text-white font-bold text-xl">{app.name.charAt(0)}</span>
                      </div>
                    )}

                    <div className="flex-1 min-w-0">
                      <h3 className="text-heading-3 font-semibold text-[var(--text-primary)] mb-1 truncate">{app.name}</h3>
                      <p className="text-sm text-[var(--text-secondary)] mb-2">
                        <span className="inline-flex items-center space-x-1">
                          <span>{countries.find(c => c.code === app.country)?.flag}</span>
                          <span>{countries.find(c => c.code === app.country)?.name}</span>
                        </span>
                      </p>
                      <p className="text-xs text-[var(--text-tertiary)] font-mono">App ID: {app.appleAppId}</p>
                      <p className="text-xs text-[var(--text-tertiary)] mt-2">Added {new Date(app.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>

                  <div className="flex space-x-3 mt-6">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.location.href = `/reviews?appId=${app.id}`}
                      className="flex-1"
                    >
                      <span className="flex items-center space-x-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        <span>Reviews</span>
                      </span>
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(app.id)}
                      className="text-[var(--error)] hover:text-[var(--error)] hover:bg-red-500/10"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </Button>
                  </div>
                </Card.Content>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}