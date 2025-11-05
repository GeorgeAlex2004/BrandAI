# Vercel Environment Variables

Copy and paste these into **Vercel Dashboard → Settings → Environment Variables**

## Required Variables

```bash
NEXT_PUBLIC_SUPABASE_URL=https://cgkvgpabfhodiglgeivr.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNna3ZncGFiZmhvZGlnbGdlaXZyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIzNTg0NTIsImV4cCI6MjA3NzkzNDQ1Mn0.JN38X2RdB-1rfVMjB52p_xxcxhtWCFyxKJ3gENrVOZc

GOOGLE_API_KEY=AIzaSyAhlCHZHCeqLAR4vHaBSUHn6oWz_C-OZJ4
GOOGLE_GENERATIVE_AI_API_KEY=AIzaSyAhlCHZHCeqLAR4vHaBSUHn6oWz_C-OZJ4
GOOGLE_API_KEY_FALLBACK=AIzaSyDMZpNdjuExHCbh-1YAsfyWlWCihtsAzZo
```

## Instructions

1. Go to your Vercel project
2. Navigate to **Settings → Environment Variables**
3. Add each variable above
4. Select **Production**, **Preview**, and **Development** for each
5. Click **Save**
6. Redeploy your project

## Notes

- `NEXT_PUBLIC_*` variables are exposed to the browser (required for Supabase client)
- `GOOGLE_GENERATIVE_AI_API_KEY` should be the same as `GOOGLE_API_KEY`
- `GOOGLE_API_KEY_FALLBACK` is optional but recommended for rate limit handling

