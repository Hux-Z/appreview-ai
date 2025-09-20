# AppReview AI-Insight

An intelligent App Store review analysis platform that automatically aggregates and displays app reviews from multiple regions, with AI-powered analysis capabilities.

## MVP Features

✅ **Core Data Pipeline (MVP)**
- Add/remove apps by Apple ID and country/region
- Automated background review fetching via cron jobs
- Incremental updates to prevent duplicate data
- Unified review stream display with detailed information cards
- Advanced filtering by rating, country, app version
- Sorting by time and rating

## Tech Stack

- **Frontend**: Next.js (App Router), TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes (Serverless Functions)
- **Database**: Vercel Postgres with Prisma ORM
- **Deployment**: Vercel with automatic CI/CD
- **External APIs**: Apple RSS Feed, iTunes Search API

## Project Structure

```
appreview-ai/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   │   ├── apps/          # App management endpoints
│   │   ├── reviews/       # Review fetching endpoints
│   │   └── cron/          # Cron job endpoints
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   ├── apps/              # Apps management page
│   └── reviews/           # Reviews display page
├── lib/                   # Utility libraries
│   ├── prisma.ts          # Prisma client setup
│   └── apple-rss.ts       # Apple RSS feed integration
├── prisma/                # Database schema
│   └── schema.prisma      # Prisma schema definition
└── vercel.json            # Vercel configuration
```

## Setup Instructions

### Prerequisites

- Node.js 18+
- Vercel account with Postgres database
- Apple Developer account (for accessing App Store data)

### Local Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd appreview-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` with your configuration:
   ```env
   # Database (from Vercel Postgres)
   POSTGRES_PRISMA_URL="your-vercel-postgres-url"
   POSTGRES_URL_NON_POOLING="your-vercel-postgres-url-non-pooling"

   # Cron job security
   CRON_SECRET="your-secure-random-string"

   # Optional: For future AI analysis feature
   KIMI_API_KEY="your-kimi-api-key"
   ```

4. **Set up the database**
   ```bash
   npm run prisma:push
   npm run prisma:generate
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000`

### Deployment to Vercel

1. **Connect your repository to Vercel**
   - Go to [Vercel Dashboard](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository

2. **Configure environment variables**
   - Go to Project Settings → Environment Variables
   - Add the same variables from your `.env.local`

3. **Set up Vercel Postgres**
   - Go to the Storage tab
   - Create a new Postgres database
   - Connect it to your project
   - Vercel will automatically set the database URLs

4. **Deploy**
   - Push to your main branch or trigger manual deployment
   - The app will automatically deploy with database migrations

## Usage

### Adding Apps to Track

You can add apps to track using two methods:

#### Method 1: Search by App Name (Recommended)
1. Go to the Apps page (`/apps`)
2. Click "Search by Name" button to switch to search mode
3. Enter the app name (e.g., "WeChat", "TikTok", "Instagram")
4. Select the country/region
5. Click "Search Apps" to see results
6. Browse through the search results and click "Select" on the desired app
7. The app will be automatically added with the correct App ID

#### Method 2: Manual Entry with Apple App ID
1. Go to the Apps page (`/apps`)
2. Ensure you're in "Manual Entry" mode (default)
3. Enter the Apple App ID (found in the App Store URL)
4. Select the country/region
5. Click "Add App"

The system will immediately fetch the app information and start tracking reviews.

### Viewing Reviews

1. Go to the Reviews page (`/reviews`)
2. Use filters to narrow down reviews by:
   - Rating (1-5 stars)
   - Country/Region
   - App Version
3. Reviews are displayed in chronological order with full details

### Automated Review Fetching

The system automatically fetches new reviews every hour via a cron job. You can also manually trigger the cron job endpoint if needed (requires authentication).

## API Endpoints

### Apps
- `POST /api/apps` - Add a new app to track
- `GET /api/apps` - List all tracked apps
- `DELETE /api/apps/[id]` - Remove an app

### Reviews
- `GET /api/reviews` - Fetch reviews with optional filters

### Cron Jobs
- `GET /api/cron/fetch-reviews` - Trigger review fetching (requires auth header)

## Database Schema

### App
- `id`: Unique identifier
- `appleAppId`: Apple App Store ID
- `name`: App name
- `country`: Country/region code
- `iconUrl`: App icon URL
- `createdAt`: Creation timestamp
- `updatedAt`: Last update timestamp

### Review
- `id`: Unique identifier
- `appleReviewId`: Apple's review ID
- `title`: Review title
- `content`: Review content
- `rating`: Star rating (1-5)
- `version`: App version at review time
- `author`: Reviewer name
- `publishedAt`: Review publication date
- `appId`: Foreign key to App

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `POSTGRES_PRISMA_URL` | Vercel Postgres connection string | Yes |
| `POSTGRES_URL_NON_POOLING` | Non-pooling Postgres connection | Yes |
| `CRON_SECRET` | Secret key for cron job authentication | Yes |
| `KIMI_API_KEY` | Moonshot Kimi API key (future use) | No |

## Next Steps

The MVP is now complete! Future enhancements could include:

- **AI Analysis**: Integration with Moonshot Kimi API for automated review analysis
- **User Authentication**: Multi-user support with saved app lists
- **Notifications**: Webhook integration for low-rating alerts
- **Data Visualization**: Charts and graphs for review trends
- **Search by App Name**: iTunes Search API integration for easier app discovery

## Troubleshooting

### Common Issues

1. **Database connection errors**
   - Verify your Vercel Postgres credentials
   - Check that the database is properly connected in Vercel

2. **Apple RSS feed not working**
   - Ensure the Apple App ID is correct
   - Check that the country/region code is valid
   - Apple RSS feeds may have rate limits

3. **Cron job not triggering**
   - Verify the `CRON_SECRET` environment variable
   - Check Vercel logs for authentication errors
   - Ensure the cron job is properly configured in `vercel.json`

4. **Build errors**
   - Run `npm run prisma:generate` to ensure Prisma client is generated
   - Check that all environment variables are set correctly

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.