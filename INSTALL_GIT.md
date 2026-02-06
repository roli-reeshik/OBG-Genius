# Install Git for Windows - Step by Step

## Step 1: Download Git

1. **Go to**: https://git-scm.com/download/win
2. **Download**: The latest version (usually auto-detects 64-bit)
3. **File**: `Git-x.x.x-64-bit.exe` (or similar)

## Step 2: Install Git

1. **Run the installer** you just downloaded
2. **Click "Next"** through the installation wizard
3. **Important Settings**:
   - **Editor**: Choose your preferred editor (VS Code, Notepad++, etc.)
   - **Default branch name**: `main` (recommended)
   - **PATH environment**: Choose "Git from the command line and also from 3rd-party software"
   - **Line ending conversions**: Choose "Checkout Windows-style, commit Unix-style line endings"
   - **Terminal emulator**: Choose "Use Windows' default console window"
   - **Default behavior**: Use default options
4. **Click "Install"**
5. **Wait for installation** to complete
6. **Click "Finish"**

## Step 3: Verify Installation

1. **Close** your current Command Prompt/PowerShell window
2. **Open a NEW** Command Prompt or PowerShell window
3. **Run**:
   ```cmd
   git --version
   ```
4. **You should see**: `git version 2.x.x` (or similar)

## Step 4: Configure Git

```cmd
git config --global user.name "dsrk-pgi"
git config --global user.email "your-email@example.com"
```

**Replace** `your-email@example.com` with your actual email address.

## Step 5: Verify Configuration

```cmd
git config --global user.name
git config --global user.email
```

## Troubleshooting

### Git Still Not Recognized After Installation

1. **Restart your computer** (sometimes needed)
2. **Or** manually add Git to PATH:
   - Git is usually installed at: `C:\Program Files\Git\cmd`
   - Add this to your system PATH environment variable

### Check if Git is Installed

```cmd
where git
```

If it shows a path, Git is installed but PATH might not be updated.

## Next Steps After Installation

Once Git is installed, follow the deployment guide:
- See `DEPLOYMENT_GUIDE.md` for complete instructions
- Or `QUICK_DEPLOY.md` for quick steps
