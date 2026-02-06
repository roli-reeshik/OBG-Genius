# Upload Files to GitHub Repository - dsrk-pgi/OBG Genius

## Method 1: Upload via GitHub Website (Easiest - No Git Required)

### Step 1: Go to Your Repository

1. **Open**: https://github.com/dsrk-pgi/OBG-Genius
   (or whatever name you used for the repository)

### Step 2: Upload Files

1. **Click**: "uploading an existing file" link (if repository is empty)
   OR
   Click "Add file" → "Upload files"

2. **Drag and Drop** or **Choose your files**:
   - Select all files and folders from `F:\Test_BS`
   - **Important**: Upload these folders/files:
     - `app/` folder (entire folder)
     - `components/` folder (entire folder)
     - `lib/` folder (entire folder)
     - `public/` folder (entire folder)
     - `scripts/` folder (entire folder)
     - `questions.json` file
     - `package.json` file
     - `package-lock.json` file
     - `next.config.mjs` file
     - `tailwind.config.ts` file
     - `tsconfig.json` file
     - `postcss.config.mjs` file
     - `.gitignore` file
     - `vercel.json` file
     - `README.md` file
     - Any other `.md` files (documentation)

3. **DO NOT upload**:
   - `node_modules/` folder (too large, will be installed on Vercel)
   - `.next/` folder (build output, auto-generated)
   - `.vercel/` folder (if exists)

### Step 3: Commit Files

1. **Scroll down** to the bottom of the page
2. **Commit message**: "Initial commit - OBG Genius Quiz App"
3. **Choose**: "Commit directly to the main branch"
4. **Click**: "Commit changes"

### Step 4: Verify Upload

1. **Refresh** the repository page
2. **Check** that all folders and files are visible
3. **Verify** important files:
   - `questions.json` ✓
   - `public/logo.png` ✓
   - `package.json` ✓
   - `app/` folder ✓

## Method 2: Using Git Commands (If Git is Installed)

### Step 1: Install Git First

If you haven't installed Git yet:
- Download: https://git-scm.com/download/win
- Install with default settings
- Restart Command Prompt after installation

### Step 2: Open Command Prompt

```cmd
cd F:\Test_BS
```

### Step 3: Initialize and Push

```cmd
# Initialize Git
git init

# Configure Git (one-time)
git config user.name "dsrk-pgi"
git config user.email "your-email@example.com"

# Add all files
git add .

# Create commit
git commit -m "Initial commit - OBG Genius Quiz App"

# Connect to GitHub
git remote add origin https://github.com/dsrk-pgi/OBG-Genius.git

# Rename branch
git branch -M main

# Push to GitHub
git push -u origin main
```

**Note**: When pushing, you'll need:
- **Username**: `dsrk-pgi`
- **Password**: Use Personal Access Token (see below)

### Step 4: Create Personal Access Token

If password doesn't work:
1. Go to: https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Name: `Vercel Deployment`
4. Select scope: `repo` (check the box)
5. Click "Generate token"
6. **Copy the token** (you won't see it again!)
7. Use this token as password when pushing

## Method 3: Using GitHub Desktop (GUI Tool)

### Step 1: Download GitHub Desktop

1. **Go to**: https://desktop.github.com/
2. **Download** and install GitHub Desktop
3. **Sign in** with your GitHub account (`dsrk-pgi`)

### Step 2: Clone Repository

1. **Open** GitHub Desktop
2. **Click**: "File" → "Clone Repository"
3. **Select**: "GitHub.com" tab
4. **Find**: `dsrk-pgi/OBG-Genius`
5. **Choose** local path: `F:\Test_BS` (or create new folder)
6. **Click**: "Clone"

### Step 3: Add Files

1. **Copy** all your project files to the cloned folder
2. **GitHub Desktop** will detect changes automatically

### Step 4: Commit and Push

1. **Write commit message**: "Initial commit - OBG Genius Quiz App"
2. **Click**: "Commit to main"
3. **Click**: "Push origin"

## Which Method to Use?

- **Method 1 (Web Upload)**: ✅ Easiest, no Git installation needed
- **Method 2 (Git Commands)**: ✅ Best for future updates, professional workflow
- **Method 3 (GitHub Desktop)**: ✅ Good GUI alternative, easier than command line

## After Uploading

### Verify Files Are Uploaded:

1. **Check repository**: https://github.com/dsrk-pgi/OBG-Genius
2. **Verify** these important files exist:
   - ✅ `questions.json` (in root)
   - ✅ `public/logo.png`
   - ✅ `package.json`
   - ✅ `app/` folder with all pages
   - ✅ `components/` folder
   - ✅ `lib/` folder

### Then Deploy to Vercel:

1. **Go to**: https://vercel.com
2. **Sign in** with GitHub
3. **Import**: `dsrk-pgi/OBG-Genius`
4. **Click**: "Deploy"

## Troubleshooting

### Files Not Uploading via Web:
- **File size limit**: GitHub has 100MB file limit
- **Large files**: `node_modules` is too large - don't upload it
- **Solution**: Use `.gitignore` to exclude large folders

### Upload Takes Too Long:
- **Don't upload**: `node_modules/` folder (will be installed on Vercel)
- **Don't upload**: `.next/` folder (build output)
- **Only upload**: Source code files

### Missing Files After Upload:
- **Check**: Did you upload all folders?
- **Verify**: `questions.json` is in root directory
- **Verify**: `public/logo.png` exists
