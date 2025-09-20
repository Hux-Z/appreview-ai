import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { fetchReviewsFromAppleRSS, parseAppleRSSServer, fetchAppInfoFromiTunes } from '@/lib/apple-rss'

// Environment variable for cron job authentication
const CRON_SECRET = process.env.CRON_SECRET

export async function GET(request: NextRequest) {
  try {
    // Verify cron job authorization
    const authHeader = request.headers.get('authorization')
    if (authHeader !== `Bearer ${CRON_SECRET}`) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Get all apps to fetch reviews for
    const apps = await prisma.app.findMany()

    let totalReviewsFetched = 0

    for (const app of apps) {
      try {
        // Fetch app info from iTunes to update name and icon if needed
        const appInfo = await fetchAppInfoFromiTunes(app.appleAppId, app.country)
        if (appInfo) {
          await prisma.app.update({
            where: { id: app.id },
            data: {
              name: appInfo.name,
              iconUrl: appInfo.iconUrl,
            },
          })
        }

        // Fetch reviews from Apple RSS
        const reviews = await fetchReviewsFromAppleRSS(app.appleAppId, app.country)

        if (reviews.length === 0) {
          continue
        }

        // Prepare reviews for database insertion
        const reviewsToInsert = reviews.map((review) => ({
          appleReviewId: review.id,
          title: review.title,
          content: review.content,
          rating: review.rating,
          version: review.version,
          author: review.author,
          publishedAt: review.publishedAt,
          appId: app.id,
        }))

        // Use createMany with skipDuplicates to avoid inserting existing reviews
        const result = await prisma.review.createMany({
          data: reviewsToInsert,
          skipDuplicates: true,
        })

        totalReviewsFetched += result.count
        console.log(`Fetched ${result.count} new reviews for app ${app.name}`)
      } catch (error) {
        console.error(`Error fetching reviews for app ${app.name}:`, error)
        // Continue with other apps even if one fails
      }
    }

    return NextResponse.json({
      message: `Successfully fetched ${totalReviewsFetched} new reviews`,
      appsProcessed: apps.length,
    })
  } catch (error) {
    console.error('Error in cron job:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}