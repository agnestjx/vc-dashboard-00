# Production Deployment Guide (Vercel)

This guide explains how to deploy the Sales Analytics Dashboard to Vercel.

## Step 1: Push to GitHub
If you haven't already, push your code to your GitHub repository:
```bash
git add .
git commit -m "migration: ready for vercel deployment"
git push origin main
```

## Step 2: Import Project to Vercel
1. Go to [Vercel Dashboard](https://vercel.com/new).
2. "Import" your `vc-dashboard-00` repository.

## Step 3: Configure Environment Variables
In the Vercel project settings, add the following Environment Variables:

### Required for All Features:
- `NEXT_PUBLIC_GEMINI_API_KEY`: Your Gemini API Key from Google AI Studio.
- `DATA_SOURCE`: Either `csv` or `supabase`.

### Required for Supabase:
- `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase Project URL.
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase Anon Public Key.

## Step 4: Deploy
Click **Deploy**. Vercel will automatically build and host your Next.js application.

## Troubleshooting
- **API Errors**: Ensure your `DATA_SOURCE` matches your configuration.
- **AI Insights**: Verify the `NEXT_PUBLIC_GEMINI_API_KEY` is present and active.
- **Database**: Ensure the `sales_data` table exists in Supabase if using `supabase` mode.
