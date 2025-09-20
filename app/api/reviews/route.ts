import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const appId = searchParams.get('appId')
    const rating = searchParams.get('rating')
    const country = searchParams.get('country')
    const version = searchParams.get('version')
    const limit = searchParams.get('limit')
    const offset = searchParams.get('offset')

    // Build where clause
    const where: any = {}

    if (appId) {
      where.appId = appId
    }

    if (rating) {
      where.rating = parseInt(rating)
    }

    // For country filter, we need to join with App table
    if (country) {
      where.app = {
        country: country
      }
    }

    if (version) {
      where.version = version
    }

    const reviews = await prisma.review.findMany({
      where,
      include: {
        app: {
          select: {
            id: true,
            name: true,
            country: true,
            iconUrl: true,
          }
        }
      },
      orderBy: {
        publishedAt: 'desc'
      },
      take: limit ? parseInt(limit) : 50,
      skip: offset ? parseInt(offset) : 0,
    })

    const total = await prisma.review.count({ where })

    return NextResponse.json({
      reviews,
      total,
      limit: limit ? parseInt(limit) : 50,
      offset: offset ? parseInt(offset) : 0,
    })
  } catch (error) {
    console.error('Error fetching reviews:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}