# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Essential Commands

### Development
```bash
npm run dev          # Start development server on http://localhost:3000
npm run build        # Build for production (must pass before deploying)
npm run lint         # Run ESLint to check code quality
```

### Database Operations
```bash
npm run prisma:generate  # Generate Prisma client (required after schema changes)
npm run prisma:push      # Push schema changes to database
npm run prisma:migrate   # Run database migrations
```

## Architecture Overview

This is a Next.js 15 App Router application with a serverless architecture deployed on Vercel. The system automatically fetches App Store reviews using Apple RSS feeds and provides a web interface for review management and analysis.

### Core Data Flow
1. **App Registration**: Users can add apps via:
   - **Search by Name**: Users search for apps by name using iTunes Search API (`/api/apps/search`) through `/apps` page
   - **Manual Entry**: Direct Apple App ID input + country selection
2. **Review Collection**: Cron job (`/api/cron/fetch-reviews`) runs hourly to fetch new reviews from Apple RSS feeds
3. **Review Storage**: Reviews stored in Vercel Postgres with duplicate prevention using appleReviewId
4. **Review Display**: Client-side filtering and display through `/reviews` page with real-time updates

### Key Architectural Decisions

**Database Design**: Prisma ORM with two main models:
- `App`: Tracks applications with unique constraint on (appleAppId, country)
- `Review`: Stores review data with indexes on (appId, publishedAt) and rating for performance

**API Security**: Cron endpoints protected with Bearer token authentication using CRON_SECRET environment variable

**Error Handling**: Graceful degradation - if one app fails during batch processing, others continue

**External API Integration**:
- Primary: Apple RSS Feed for reviews (XML parsing)
- Secondary: iTunes Search API for app metadata (name, icon) and app search by name
- Dual parsing strategy: DOMParser for client, regex-based for server-side
- Search Integration: `/api/apps/search` endpoint provides app search functionality with 20 result limit

### Environment Variables Required
```
POSTGRES_PRISMA_URL        # Vercel Postgres connection string
POSTGRES_URL_NON_POOLING   # Non-pooling connection for migrations
CRON_SECRET               # Bearer token for cron job authentication
KIMI_API_KEY             # Optional: For future AI analysis feature
```

### Deployment Considerations
- **Vercel Cron Jobs**: Configured in `vercel.json` to run at 3 AM UTC daily
- **Build Process**: Must run `prisma generate` before build
- **Static Generation**: Pages use static generation where possible, API routes are serverless functions

### Code Conventions
- **TypeScript**: All files use TypeScript with proper interface definitions
- **Client Components**: Marked with 'use client' directive, used for interactive UI
- **Server Actions**: API routes handle all data mutations and external API calls
- **Error Boundaries**: Comprehensive try-catch blocks with console.error logging
- **State Management**: React hooks for local state, no global state management currently

### API Endpoints
- `/api/apps` - GET (list), POST (create)
- `/api/apps/[id]` - DELETE (remove app)
- `/api/apps/search` - GET (search apps by name using iTunes API)
- `/api/reviews` - GET (fetch with filters)
- `/api/cron/fetch-reviews` - GET (trigger review fetching)

### Performance Notes
- Database queries optimized with strategic indexes
- Duplicate prevention using `skipDuplicates: true` in Prisma
- Incremental updates only fetch new reviews
- Client-side filtering reduces server load for review display
- App search limited to 20 results to prevent API overload