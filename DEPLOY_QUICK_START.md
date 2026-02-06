# Quick Deploy to Vercel - 5 Minutes

## Fastest Way to Deploy

### 1. Push to GitHub (2 minutes)

```bash
# If not already a git repo
git init
git add .
git commit -m "Ready for Vercel deployment"

# Push to GitHub
git remote add origin https://github.com/YOUR_USERNAME/obg-genius.git
git push -u origin main
```

### 2. Deploy on Vercel (3 minutes)

1. **Go to**: https://vercel.com
2. **Sign up/Login** (use GitHub account)
3. **Click**: "Add New..." → "Project"
4. **Import** your GitHub repository
5. **Click**: "Deploy" (no configuration needed!)

### 3. Done! 🎉

Your app is live at: `https://your-project-name.vercel.app`

## Important Files Check

✅ **Must be in repository**:
- `questions.json` (for API route)
- `public/logo.png` (for logo)
- `package.json` (dependencies)
- All source files in `app/`, `components/`, `lib/`

✅ **Already configured**:
- `vercel.json` (Vercel settings)
- `next.config.mjs` (Next.js config)
- `.gitignore` (excludes node_modules, .next)

## After Deployment

1. **Test your app**: Visit the deployment URL
2. **Test admin login**: Use `admin@quzz.local` / `QuzCon0602#`
3. **Test quiz**: Register a student and take the quiz
4. **Check API**: Visit `/api/load-questions` to verify questions load

## Custom Domain (Optional)

1. Go to Project Settings → Domains
2. Add your domain
3. Update DNS records as instructed

## Need Help?

See [VERCEL_DEPLOYMENT.md](./VERCEL_DEPLOYMENT.md) for detailed instructions.
