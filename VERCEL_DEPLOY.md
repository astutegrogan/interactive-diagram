# Deploy to Vercel - Quick Guide

## Option 1: Web Interface (Easiest) ⭐

1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "Add New Project"
4. Select `astutegrogan/interactive-diagram`
5. Vercel auto-detects Vite - just click "Deploy"
6. Get your live URL in ~30 seconds!

## Option 2: CLI

If you want to use the command line:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Follow the prompts:
# - Login to Vercel
# - Link to existing project or create new
# - Deploy!
```

## After Deployment

- Your app will be live at: `interactive-diagram-*.vercel.app`
- Every push to `main` branch auto-deploys
- Preview deployments for pull requests
- Free SSL certificate included

## Custom Domain (Optional)

1. Go to your project in Vercel dashboard
2. Settings → Domains
3. Add your custom domain

