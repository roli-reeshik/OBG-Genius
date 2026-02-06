# Complete Deployment Guide for dsrk-pgi

## Prerequisites

### 1. Install Git (if not installed)

**Download Git for Windows:**
- Visit: https://git-scm.com/download/win
- Download and install Git
- During installation, use default settings
- After installation, restart your terminal/PowerShell

**Verify Installation:**
```bash
git --version
```

### 2. Create GitHub Account (if needed)
- Go to: https://github.com
- Sign up with username: `dsrk-pgi` (or use existing account)

## Step-by-Step Deployment

### Step 1: Initialize Git Repository

Open PowerShell/Terminal in your project folder (`F:\Test_BS`) and run:

```bash
# Initialize Git
git init

# Configure Git (use your GitHub email)
git config user.name "dsrk-pgi"
git config user.email "your-email@example.com"

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit - OBG Genius Quiz App"
```

### Step 2: Create GitHub Repository

1. **Go to GitHub**: https://github.com/new
2. **Repository name**: `obg-genius` (or any name you prefer)
3. **Description**: "OBG Genius - Quiz Application"
4. **Visibility**: Choose Private or Public
5. **Important**: DO NOT check "Initialize with README"
6. **Click**: "Create repository"

### Step 3: Connect and Push to GitHub

```bash
# Add remote repository (replace 'obg-genius' with your repo name)
git remote add origin https://github.com/dsrk-pgi/obg-genius.git

# Rename branch to main
git branch -M main

# Push to GitHub
git push -u origin main
```

**Note**: You'll be prompted for GitHub username and password/token.

### Step 4: Deploy to Vercel

#### Option A: Via Vercel Dashboard (Easiest)

1. **Go to Vercel**: https://vercel.com
2. **Sign up/Login**: Use "Continue with GitHub"
3. **Authorize Vercel**: Allow access to your GitHub account
4. **Import Project**:
   - Click "Add New..." → "Project"
   - Find and select: `dsrk-pgi/obg-genius`
   - Click "Import"
5. **Configure** (usually auto-detected):
   - Framework Preset: **Next.js** ✓
   - Root Directory: `./` ✓
   - Build Command: `npm run build` ✓
   - Output Directory: `.next` ✓
6. **Deploy**:
   - Click "Deploy"
   - Wait 2-5 minutes for build
   - Your app will be live!

#### Option B: Via Vercel CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Follow prompts:
# - Link to existing project? No
# - Project name: obg-genius
# - Directory: ./
# - Override settings? No

# Deploy to production
vercel --prod
```

## Your Deployment URLs

After deployment, your app will be available at:
- **Production**: `https://obg-genius.vercel.app` (or your custom name)
- **Preview**: Each commit gets a preview URL

## Important Files Checklist

✅ **Already included in repository**:
- `questions.json` - Quiz questions (needed for API)
- `public/logo.png` - Logo file
- `vercel.json` - Vercel configuration
- `package.json` - Dependencies
- All source code files

✅ **Automatically ignored** (via `.gitignore`):
- `node_modules/` - Will be installed on Vercel
- `.next/` - Build output (generated on Vercel)
- `.vercel/` - Vercel local files

## After Deployment

### 1. Test Your App

Visit your deployment URL and test:
- ✅ Home page loads
- ✅ Registration works
- ✅ Login works
- ✅ Admin panel accessible
- ✅ Quiz starts correctly
- ✅ Results display properly

### 2. Test Admin Access

- **URL**: `https://your-app.vercel.app/admin`
- **Email**: `admin@quzz.local`
- **Password**: `QuzCon0602#`

### 3. Test API Route

- **URL**: `https://your-app.vercel.app/api/load-questions`
- Should return JSON with questions

## Custom Domain (Optional)

1. Go to Vercel Dashboard → Your Project → Settings → Domains
2. Add your custom domain (e.g., `obg-genius.com`)
3. Follow DNS configuration instructions
4. Wait for DNS propagation (usually 5-30 minutes)

## Continuous Deployment

✅ **Automatic**: Every push to `main` branch auto-deploys
✅ **Preview**: Pull requests get preview deployments
✅ **Rollback**: Can rollback to any previous version

## Troubleshooting

### Build Fails
1. Check build logs in Vercel dashboard
2. Ensure `questions.json` is committed
3. Run `npm run build` locally to check for errors

### Git Push Fails
- Use Personal Access Token instead of password:
  1. GitHub → Settings → Developer settings → Personal access tokens
  2. Generate new token with `repo` scope
  3. Use token as password when pushing

### API Route Not Working
- Verify `questions.json` is in repository root
- Check file is not in `.gitignore`
- Verify file is committed to Git

## Quick Reference

```bash
# Daily workflow
git add .
git commit -m "Your changes"
git push

# Check status
git status

# View deployment
# Go to: https://vercel.com/dashboard
```

## Support

- **Vercel Docs**: https://vercel.com/docs
- **GitHub Help**: https://docs.github.com
- **Next.js Deployment**: https://nextjs.org/docs/deployment

---

**Your GitHub**: `dsrk-pgi`  
**Repository**: `https://github.com/dsrk-pgi/obg-genius`  
**Vercel**: `https://vercel.com`
