interface AppleReview {
  id: string
  title: string
  content: string
  rating: number
  version: string
  author: string
  publishedAt: Date
}

interface AppStoreApp {
  appId: string
  name: string
  iconUrl?: string
}

interface SearchResult {
  appId: string
  name: string
  iconUrl?: string
  artist: string
  description?: string
}

export async function searchAppsFromiTunes(query: string, country: string): Promise<SearchResult[]> {
  try {
    const response = await fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(query)}&country=${country}&entity=software&limit=20`
    )

    if (!response.ok) {
      throw new Error(`iTunes Search API error: ${response.status}`)
    }

    const data = await response.json()

    if (data.resultCount === 0) {
      return []
    }

    return data.results.map((app: any) => ({
      appId: app.trackId.toString(),
      name: app.trackName,
      iconUrl: app.artworkUrl512 || app.artworkUrl100,
      artist: app.artistName,
      description: app.description,
    }))
  } catch (error) {
    console.error('Error searching apps from iTunes:', error)
    return []
  }
}

export async function fetchAppInfoFromiTunes(appId: string, country: string): Promise<AppStoreApp | null> {
  try {
    const response = await fetch(
      `https://itunes.apple.com/lookup?id=${appId}&country=${country}&entity=software`
    )

    if (!response.ok) {
      throw new Error(`iTunes API error: ${response.status}`)
    }

    const data = await response.json()

    if (data.resultCount === 0) {
      return null
    }

    const app = data.results[0]
    return {
      appId,
      name: app.trackName,
      iconUrl: app.artworkUrl512 || app.artworkUrl100,
    }
  } catch (error) {
    console.error('Error fetching app info from iTunes:', error)
    return null
  }
}

export async function fetchReviewsFromAppleRSS(
  appId: string,
  country: string,
  page: number = 1
): Promise<AppleReview[]> {
  try {
    // Apple RSS Feed URL format for app reviews
    const rssUrl = `https://itunes.apple.com/${country}/rss/customerreviews/page=${page}/id=${appId}/sortby=mostrecent/xml`

    const response = await fetch(rssUrl)

    if (!response.ok) {
      throw new Error(`Apple RSS error: ${response.status}`)
    }

    const xmlText = await response.text()
    return parseAppleRSS(xmlText)
  } catch (error) {
    console.error('Error fetching reviews from Apple RSS:', error)
    return []
  }
}

function parseAppleRSS(xmlText: string): AppleReview[] {
  try {
    const parser = new DOMParser()
    const xmlDoc = parser.parseFromString(xmlText, 'text/xml')

    const entries = xmlDoc.querySelectorAll('entry')
    const reviews: AppleReview[] = []

    entries.forEach((entry) => {
      const title = entry.querySelector('title')?.textContent || ''
      const content = entry.querySelector('content[type="text"]')?.textContent || ''
      const author = entry.querySelector('author name')?.textContent || ''
      const publishedAt = entry.querySelector('updated')?.textContent || ''

      // Extract rating from the 'im:rating' tag
      const ratingText = entry.querySelector('im\\:rating')?.textContent || ''
      const rating = parseInt(ratingText) || 0

      // Extract version from the 'im:version' tag
      const version = entry.querySelector('im\\:version')?.textContent || ''

      // Extract review ID from the 'id' tag
      const id = entry.querySelector('id')?.textContent || ''

      if (id && title && rating > 0) {
        reviews.push({
          id,
          title,
          content,
          rating,
          version,
          author,
          publishedAt: new Date(publishedAt),
        })
      }
    })

    return reviews
  } catch (error) {
    console.error('Error parsing Apple RSS:', error)
    return []
  }
}

// For server-side XML parsing since DOMParser is not available in Node.js
export function parseAppleRSSServer(xmlText: string): AppleReview[] {
  try {
    // Simple regex-based parsing for server-side
    const reviews: AppleReview[] = []

    // Split entries
    const entries = xmlText.split('</entry>')

    entries.forEach((entry) => {
      if (!entry.includes('<entry>')) return

      const titleMatch = entry.match(/<title>([^]*?)<\/title>/)
      const contentMatch = entry.match(/<content type="text">([^]*?)<\/content>/)
      const authorMatch = entry.match(/<author>[^]*?<name>([^]*?)<\/name>/)
      const updatedMatch = entry.match(/<updated>([^]*?)<\/updated>/)
      const ratingMatch = entry.match(/<im:rating>([^]*?)<\/im:rating>/)
      const versionMatch = entry.match(/<im:version>([^]*?)<\/im:version>/)
      const idMatch = entry.match(/<id>([^]*?)<\/id>/)

      if (titleMatch && ratingMatch && idMatch) {
        reviews.push({
          id: idMatch[1].trim(),
          title: titleMatch[1].trim(),
          content: contentMatch ? contentMatch[1].trim() : '',
          rating: parseInt(ratingMatch[1]) || 0,
          version: versionMatch ? versionMatch[1].trim() : '',
          author: authorMatch ? authorMatch[1].trim() : '',
          publishedAt: updatedMatch ? new Date(updatedMatch[1].trim()) : new Date(),
        })
      }
    })

    return reviews
  } catch (error) {
    console.error('Error parsing Apple RSS (server):', error)
    return []
  }
}