'use client'

import { useState, useEffect } from 'react'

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
  const [isSubmitting, setIsSubmitting] = useState(false)

  const countries = [
    { code: 'us', name: 'United States' },
    { code: 'cn', name: 'China' },
    { code: 'jp', name: 'Japan' },
    { code: 'kr', name: 'South Korea' },
    { code: 'gb', name: 'United Kingdom' },
    { code: 'de', name: 'Germany' },
    { code: 'fr', name: 'France' },
    { code: 'ca', name: 'Canada' },
    { code: 'au', name: 'Australia' },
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
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">Loading...</div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Add New App</h2>
        <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="appleAppId" className="block text-sm font-medium text-gray-700">
                Apple App ID
              </label>
              <input
                type="text"
                id="appleAppId"
                value={formData.appleAppId}
                onChange={(e) => setFormData({ ...formData, appleAppId: e.target.value })}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                placeholder="e.g., 6448311069"
                required
              />
            </div>
            <div>
              <label htmlFor="country" className="block text-sm font-medium text-gray-700">
                Country/Region
              </label>
              <select
                id="country"
                value={formData.country}
                onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
              >
                {countries.map((country) => (
                  <option key={country.code} value={country.code}>
                    {country.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="mt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {isSubmitting ? 'Adding...' : 'Add App'}
            </button>
          </div>
        </form>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Tracked Apps</h2>
        {apps.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No apps tracked yet. Add your first app above!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {apps.map((app) => (
              <div key={app.id} className="bg-white shadow rounded-lg p-4">
                <div className="flex items-center space-x-4">
                  {app.iconUrl && (
                    <img
                      src={app.iconUrl}
                      alt={app.name}
                      className="w-12 h-12 rounded-lg"
                    />
                  )}
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{app.name}</h3>
                    <p className="text-sm text-gray-600">ID: {app.appleAppId}</p>
                    <p className="text-sm text-gray-600">Country: {app.country.toUpperCase()}</p>
                    <p className="text-xs text-gray-400">
                      Added: {new Date(app.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex space-x-2">
                    <a
                      href={`/reviews?appId=${app.id}`}
                      className="text-blue-600 hover:text-blue-800 text-sm"
                    >
                      Reviews
                    </a>
                    <button
                      onClick={() => handleDelete(app.id)}
                      className="text-red-600 hover:text-red-800 text-sm"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}