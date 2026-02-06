# Deploying OBG Genius to Vercel

This guide will walk you through deploying your Next.js quiz application to Vercel.

## Prerequisites

1. **GitHub Account** (or GitLab/Bitbucket)
2. **Vercel Account** (free tier is sufficient)
3. **Your project code** pushed to a Git repository

## Step-by-Step Deployment

### Option 1: Deploy via Vercel Dashboard (Recommended)

#### Step 1: Prepare Your Repository

1. **Initialize Git** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit - OBG Genius Quiz App"
   ```

2. **Push to GitHub**:
   - Create a new repository on GitHub
   - Push your code:
     ```bash
     git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
     git branch -M main
     git push -u origin main
     ```

#### Step 2: Deploy to Vercel

1. **Go to Vercel**: Visit [vercel.com](https://vercel.com) and sign up/login

2. **Import Project**:
   - Click "Add New..." → "Project"
   - Import your GitHub repository
   - Select the repository containing your project

3. **Configure Project**:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./` (leave as default)
   - **Build Command**: `npm run build` (auto-detected)
   - **Output Directory**: `.next` (auto-detected)
   - **Install Command**: `npm install` (auto-detected)

4. **Environment Variables**: 
   - No environment variables needed for this project
   - All data is stored in browser localStorage

5. **Deploy**:
   - Click "Deploy"
   - Wait for build to complete (2-5 minutes)
   - Your app will be live at `your-project-name.vercel.app`

### Option 2: Deploy via Vercel CLI

1. **Install Vercel CLI**:
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   vercel
   ```
   
   Follow the prompts:
   - Link to existing project? **No** (first time)
   - Project name: **obg-genius** (or your preferred name)
   - Directory: **./** (current directory)
   - Override settings? **No**

4. **Deploy to Production**:
   ```bash
   vercel --prod
   ```

## Important Files for Vercel

### ✅ Files Already Included:
- `package.json` - Dependencies and scripts
- `next.config.mjs` - Next.js configuration
- `tsconfig.json` - TypeScript configuration
- `tailwind.config.ts` - Tailwind CSS configuration
- `questions.json` - Quiz questions (needed for API route)
- `public/logo.png` - Logo file

### 📝 Files Automatically Handled:
- `.next/` - Build output (auto-generated)
- `node_modules/` - Dependencies (installed during build)

## Post-Deployment Checklist

### ✅ Verify Deployment:

1. **Check Build Logs**:
   - Go to your Vercel dashboard
   - Click on your project
   - Check "Deployments" tab for build status

2. **Test Your App**:
   - Visit your deployment URL
   - Test registration
   - Test login
   - Test quiz functionality
   - Test admin panel

3. **Verify API Route**:
   - Visit: `https://your-app.vercel.app/api/load-questions`
   - Should return JSON with questions

### 🔧 Custom Domain (Optional):

1. Go to Project Settings → Domains
2. Add your custom domain
3. Follow DNS configuration instructions

## Important Notes

### ⚠️ LocalStorage Limitation:
- **Current Setup**: Uses browser localStorage
- **Limitation**: Data is stored per browser/device
- **For Production**: Consider migrating to a database (MongoDB, PostgreSQL) for:
  - Shared data across devices
  - Better data persistence
  - Admin access to all user data

### 📊 Monitoring:
- Vercel provides built-in analytics
- Check "Analytics" tab in dashboard
- Monitor performance and errors

### 🔄 Continuous Deployment:
- Every push to `main` branch auto-deploys
- Preview deployments for pull requests
- Rollback to previous versions anytime

## Troubleshooting

### Build Fails:
1. Check build logs in Vercel dashboard
2. Ensure `questions.json` exists in root
3. Verify all dependencies in `package.json`
4. Check TypeScript errors locally: `npm run build`

### API Route Not Working:
1. Verify `questions.json` is in repository root
2. Check file is not in `.gitignore`
3. Ensure API route path is correct

### Logo Not Showing:
1. Verify `public/logo.png` exists
2. Check file is committed to Git
3. Clear browser cache

## Production Optimizations

Your app is already optimized with:
- ✅ SWC minification
- ✅ Console log removal in production
- ✅ Image optimization (AVIF/WebP)
- ✅ Package import optimization
- ✅ Code splitting

## Support

- **Vercel Docs**: https://vercel.com/docs
- **Next.js Deployment**: https://nextjs.org/docs/deployment
- **Vercel Support**: support@vercel.com

## Quick Deploy Button

You can also use this button to deploy instantly:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/YOUR_REPO_NAME)
