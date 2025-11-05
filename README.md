# BrandVoice AI Studio

A Next.js application that helps you define your brand's identity (name and voice) and generates AI-powered text content that perfectly aligns with your brand using Google's Gemini AI.

## Features

- **Brand Hub**: Define your brand name and voice/tone settings
- **AI Text Generator**: Generate branded text content using your saved voice settings
- **Chat History**: View and manage past conversations with query, response, and brand name
- **Modern UI**: Beautiful, professional interface built with Tailwind CSS and shadcn/ui

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Database**: Supabase (PostgreSQL)
- **AI**: Google Generative AI (Gemini)
- **Deployment**: Vercel

## Prerequisites

Before deploying, you need:

1. A Supabase account and project
2. A Google AI Studio API key (free tier available)
3. A Vercel account (free hobby plan works)

## Setup Instructions

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd brandvoice-ai-studio
npm install
```

### 2. Supabase Database Setup

1. Go to your Supabase project dashboard
2. Navigate to **SQL Editor**
3. Run the SQL from `supabase-setup-only.sql` to create the `brand_profiles` table
4. Run the SQL from `supabase-chat-history-setup.sql` to create the `chat_history` table

### 3. Environment Variables

Create a `.env.local` file in the root directory:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL="your-supabase-project-url"
NEXT_PUBLIC_SUPABASE_ANON_KEY="your-supabase-anon-key"

# Google AI
GOOGLE_API_KEY="your-google-ai-api-key"
GOOGLE_GENERATIVE_AI_API_KEY="your-google-ai-api-key"
GOOGLE_API_KEY_FALLBACK="optional-fallback-api-key"
```

**Get your API keys:**
- **Supabase**: Project Settings → API → Copy URL and anon key
- **Google AI**: https://ai.google.dev/ → Get API Key

### 4. Local Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment to Vercel

### Option 1: Deploy via Vercel Dashboard

1. **Push your code to GitHub** (make sure `.env.local` is in `.gitignore`)

2. **Import to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Next.js

3. **Configure Environment Variables**:
   - In Vercel project settings, go to **Settings → Environment Variables**
   - Add all variables from your `.env.local`:
     - `NEXT_PUBLIC_SUPABASE_URL`
     - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
     - `GOOGLE_API_KEY`
     - `GOOGLE_GENERATIVE_AI_API_KEY`
     - `GOOGLE_API_KEY_FALLBACK` (optional)

4. **Deploy**:
   - Click "Deploy"
   - Wait for build to complete
   - Your app will be live!

### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Follow prompts, then add environment variables in Vercel dashboard
```

## Environment Variables for Vercel

Add these in **Vercel Dashboard → Project Settings → Environment Variables**:

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon/public key | Yes |
| `GOOGLE_API_KEY` | Google AI Studio API key | Yes |
| `GOOGLE_GENERATIVE_AI_API_KEY` | Same as GOOGLE_API_KEY (for SDK compatibility) | Yes |
| `GOOGLE_API_KEY_FALLBACK` | Optional fallback API key for rate limits | No |

## Database Schema

### `brand_profiles` table
- `id` (UUID, Primary Key)
- `created_at` (Timestamp)
- `brand_name` (Text)
- `voice_and_tone` (Text)

### `chat_history` table
- `id` (UUID, Primary Key)
- `created_at` (Timestamp)
- `brand_name` (Text)
- `query` (Text)
- `response` (Text)
- `brand_profile_id` (UUID, Foreign Key)

Run the SQL files in `supabase-setup-only.sql` and `supabase-chat-history-setup.sql` to create these tables.

## Project Structure

```
/app
 ├── (components)/layout     # Sidebar and header components
 ├── (main)                  # Main app routes
 │    ├── dashboard          # Brand Hub page
 │    └── text-generator     # AI Text Generator with history
 ├── api
 │    ├── generate-text      # Text generation API
 │    └── chat-history       # Chat history API
/lib
 ├── supabase.ts             # Supabase client
 └── utils.ts                # Utility functions
```

## Build and Test

```bash
# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Troubleshooting

### Build Errors
- Ensure all environment variables are set in Vercel
- Check that Supabase tables are created
- Verify API keys are valid

### Rate Limit Errors
- Google AI free tier has rate limits
- Add `GOOGLE_API_KEY_FALLBACK` for automatic failover
- Check your quota at: https://ai.dev/usage

### Database Errors
- Ensure Row Level Security (RLS) policies are created
- Verify Supabase connection credentials
- Check that tables exist in your Supabase project

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.
