'use client'

import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'

interface Review {
  id: string
  title: string
  content: string
  rating: number
  version: string
  author: string
  publishedAt: string
  app: {
    id: string
    name: string
    country: string
    iconUrl?: string
  }
}

interface ReviewsResponse {
  reviews: Review[]
  total: number
  limit: number
  offset: number
}

function ReviewsContent() {
  const searchParams = useSearchParams()
  const appId = searchParams.get('appId')

  const [reviews, setReviews] = useState<Review[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    rating: '',
    country: '',
    version: '',
  })

  useEffect(() => {
    fetchReviews()
  }, [appId, filters])

  const fetchReviews = async () => {
    try {
      const params = new URLSearchParams()
      if (appId) params.append('appId', appId)
      if (filters.rating) params.append('rating', filters.rating)
      if (filters.country) params.append('country', filters.country)
      if (filters.version) params.append('version', filters.version)

      const response = await fetch(`/api/reviews?${params}`)
      if (response.ok) {
        const data: ReviewsResponse = await response.json()
        setReviews(data.reviews)
      }
    } catch (error) {
      console.error('Error fetching reviews:', error)
    } finally {
      setLoading(false)
    }
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-300'}>
        ★
      </span>
    ))
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">Loading reviews...</div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">App Reviews</h2>

        {/* Filters */}
        <div className="bg-white shadow rounded-lg p-4 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Rating</label>
              <select
                value={filters.rating}
                onChange={(e) => setFilters({ ...filters, rating: e.target.value })}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
              >
                <option value="">All Ratings</option>
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
                <option value="1">1 Star</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Country</label>
              <select
                value={filters.country}
                onChange={(e) => setFilters({ ...filters, country: e.target.value })}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
              >
                <option value="">All Countries</option>
                <option value="us">United States</option>
                <option value="cn">China</option>
                <option value="jp">Japan</option>
                <option value="kr">South Korea</option>
                <option value="gb">United Kingdom</option>
                <option value="de">Germany</option>
                <option value="fr">France</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Version</label>
              <input
                type="text"
                value={filters.version}
                onChange={(e) => setFilters({ ...filters, version: e.target.value })}
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
                placeholder="e.g., 1.0.0"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={() => setFilters({ rating: '', country: '', version: '' })}
                className="w-full bg-gray-200 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-300"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>

        {/* Reviews List */}
        {reviews.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No reviews found for the selected filters.
          </div>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <div key={review.id} className="bg-white shadow rounded-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    {review.app.iconUrl && (
                      <img
                        src={review.app.iconUrl}
                        alt={review.app.name}
                        className="w-8 h-8 rounded"
                      />
                    )}
                    <div>
                      <h3 className="font-semibold text-gray-900">{review.app.name}</h3>
                      <p className="text-sm text-gray-600">{review.app.country.toUpperCase()}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-1 mb-1">
                      {renderStars(review.rating)}
                    </div>
                    <p className="text-sm text-gray-500">Version {review.version}</p>
                  </div>
                </div>

                <h4 className="font-semibold text-gray-900 mb-2">{review.title}</h4>
                <p className="text-gray-700 mb-4 whitespace-pre-wrap">{review.content}</p>

                <div className="flex justify-between items-center text-sm text-gray-500">
                  <span>By {review.author}</span>
                  <span>{new Date(review.publishedAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default function ReviewsPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"><div className="text-center">Loading...</div></div>}>
      <ReviewsContent />
    </Suspense>
  )
}