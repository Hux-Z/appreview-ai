import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { appleAppId, country } = body

    if (!appleAppId || !country) {
      return NextResponse.json(
        { error: 'appleAppId and country are required' },
        { status: 400 }
      )
    }

    // Check if app already exists
    const existingApp = await prisma.app.findUnique({
      where: {
        appleAppId_country: {
          appleAppId,
          country,
        },
      },
    })

    if (existingApp) {
      return NextResponse.json(
        { error: 'App already exists for this country' },
        { status: 409 }
      )
    }

    // Create new app
    const app = await prisma.app.create({
      data: {
        appleAppId,
        name: `App ${appleAppId}`, // Will be updated when we fetch from iTunes
        country,
      },
    })

    return NextResponse.json(app, { status: 201 })
  } catch (error) {
    console.error('Error creating app:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET() {
  try {
    const apps = await prisma.app.findMany({
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(apps)
  } catch (error) {
    console.error('Error fetching apps:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}