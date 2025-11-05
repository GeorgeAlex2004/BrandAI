# Vercel Deployment Checklist

## Pre-Deployment Checklist

### ✅ Code Ready
- [x] All code committed to Git
- [x] `.env.local` is in `.gitignore` (not committed)
- [x] No hardcoded API keys or secrets
- [x] Build passes locally: `npm run build`

### ✅ Database Setup
- [ ] Run `supabase-setup-only.sql` in Supabase SQL Editor
- [ ] Run `supabase-chat-history-setup.sql` in Supabase SQL Editor
- [ ] Verify tables exist: `brand_profiles` and `chat_history`
- [ ] Verify RLS policies are active

### ✅ Environment Variables Prepared
Have these values ready:
- [ ] `NEXT_PUBLIC_SUPABASE_URL`
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [ ] `GOOGLE_API_KEY`
- [ ] `GOOGLE_GENERATIVE_AI_API_KEY` (can be same as GOOGLE_API_KEY)
- [ ] `GOOGLE_API_KEY_FALLBACK` (optional)

## Deployment Steps

### 1. Push to GitHub
```bash
git add .
git commit -m "Ready for deployment"
git push origin main
```

### 2. Import to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "Add New Project"
3. Import your GitHub repository
4. Vercel will auto-detect Next.js

### 3. Configure Build Settings
Vercel should auto-detect:
- **Framework Preset**: Next.js
- **Build Command**: `npm run build` (auto-detected)
- **Output Directory**: `.next` (auto-detected)
- **Install Command**: `npm install` (auto-detected)

### 4. Add Environment Variables
In Vercel Dashboard → Project Settings → Environment Variables:

Add each variable for **Production**, **Preview**, and **Development**:

```
NEXT_PUBLIC_SUPABASE_URL=https://cgkvgpabfhodiglgeivr.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
GOOGLE_API_KEY=AIzaSy...
GOOGLE_GENERATIVE_AI_API_KEY=AIzaSy... (same as GOOGLE_API_KEY)
GOOGLE_API_KEY_FALLBACK=AIzaSy... (optional)
```

### 5. Deploy
Click "Deploy" and wait for build to complete.

### 6. Verify Deployment
- [ ] Visit your Vercel URL
- [ ] Test Brand Hub form (save brand settings)
- [ ] Test Text Generator (generate some text)
- [ ] Check chat history appears in sidebar
- [ ] Verify no console errors

## Post-Deployment

### Test Everything
- [ ] Brand Hub saves correctly
- [ ] Text generation works
- [ ] Chat history loads and displays
- [ ] Delete chat history works
- [ ] UI looks correct on mobile/desktop

### Monitor
- Check Vercel logs for any errors
- Monitor Google AI API usage
- Check Supabase dashboard for database activity

## Troubleshooting

### Build Fails
- Check build logs in Vercel
- Ensure all dependencies are in `package.json`
- Verify TypeScript compiles: `npm run build` locally

### Environment Variables Not Working
- Ensure variables are added for correct environment (Production/Preview/Development)
- Check variable names match exactly (case-sensitive)
- Redeploy after adding variables

### Database Errors
- Verify Supabase tables exist
- Check RLS policies are active
- Verify Supabase credentials are correct

### API Errors
- Check Google AI API key is valid
- Verify API quota hasn't been exceeded
- Check rate limits at https://ai.dev/usage

## Rollback
If something goes wrong:
1. Go to Vercel Dashboard → Deployments
2. Find last working deployment
3. Click "..." → "Promote to Production"

## Support
- Vercel Docs: https://vercel.com/docs
- Next.js Deployment: https://nextjs.org/docs/deployment
- Supabase Docs: https://supabase.com/docs

