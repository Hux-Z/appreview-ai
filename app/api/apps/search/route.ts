import { NextRequest, NextResponse } from 'next/server'
import { searchAppsFromiTunes } from '@/lib/apple-rss'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get('query')
    const country = searchParams.get('country') || 'us'

    if (!query) {
      return NextResponse.json(
        { error: 'Query parameter is required' },
        { status: 400 }
      )
    }

    const results = await searchAppsFromiTunes(query, country)

    return NextResponse.json(results)
  } catch (error) {
    console.error('Error searching apps:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}