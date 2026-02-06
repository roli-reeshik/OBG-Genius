# Git Setup for dsrk-pgi

## Step 1: Initialize Git (if not already done)

```bash
git init
```

## Step 2: Configure Git (if needed)

```bash
git config user.name "dsrk-pgi"
git config user.email "your-email@example.com"
```

## Step 3: Add All Files

```bash
git add .
```

## Step 4: Create Initial Commit

```bash
git commit -m "Initial commit - OBG Genius Quiz App"
```

## Step 5: Create Repository on GitHub

1. Go to https://github.com/new
2. Repository name: `obg-genius` (or your preferred name)
3. Description: "OBG Genius - Quiz Application"
4. Choose: **Private** or **Public**
5. **DO NOT** initialize with README, .gitignore, or license
6. Click "Create repository"

## Step 6: Connect and Push

```bash
git remote add origin https://github.com/dsrk-pgi/obg-genius.git
git branch -M main
git push -u origin main
```

**Note**: Replace `obg-genius` with your actual repository name if different.

## Step 7: Deploy to Vercel

1. Go to https://vercel.com
2. Sign up/Login with GitHub
3. Click "Add New..." → "Project"
4. Import repository: `dsrk-pgi/obg-genius`
5. Click "Deploy"

## Your Deployment URL

After deployment, your app will be available at:
- `https://obg-genius.vercel.app` (or your custom domain)

## Quick Commands Reference

```bash
# Check status
git status

# Add changes
git add .

# Commit
git commit -m "Your commit message"

# Push to GitHub
git push

# Pull latest changes
git pull
```
