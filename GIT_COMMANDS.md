# Git Commands for OBG Genius Deployment

## After Installing Git

### 1. Navigate to Project Folder

```cmd
cd F:\Test_BS
```

### 2. Initialize Git Repository

```cmd
git init
```

### 3. Configure Git (One-time setup)

```cmd
git config --global user.name "dsrk-pgi"
git config --global user.email "your-email@example.com"
```

### 4. Add All Files

```cmd
git add .
```

### 5. Create First Commit

```cmd
git commit -m "Initial commit - OBG Genius Quiz App"
```

### 6. Create Repository on GitHub

1. Go to: https://github.com/new
2. Repository name: `obg-genius`
3. Description: "OBG Genius - Quiz Application"
4. Choose: Private or Public
5. **DO NOT** check "Initialize with README"
6. Click "Create repository"

### 7. Connect to GitHub

```cmd
git remote add origin https://github.com/dsrk-pgi/obg-genius.git
```

### 8. Rename Branch to Main

```cmd
git branch -M main
```

### 9. Push to GitHub

```cmd
git push -u origin main
```

**Note**: You'll be prompted for:
- **Username**: `dsrk-pgi`
- **Password**: Use a Personal Access Token (not your GitHub password)

### 10. Create Personal Access Token (if needed)

If password doesn't work:
1. Go to: https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Name: `Vercel Deployment`
4. Select scope: `repo` (check the box)
5. Click "Generate token"
6. **Copy the token** (you won't see it again!)
7. Use this token as your password when pushing

## Daily Commands

```cmd
# Check status
git status

# Add changes
git add .

# Commit changes
git commit -m "Your commit message"

# Push to GitHub
git push
```

## Common Issues

### "fatal: not a git repository"
- Run `git init` first

### "fatal: remote origin already exists"
- Remove existing: `git remote remove origin`
- Add again: `git remote add origin https://github.com/dsrk-pgi/obg-genius.git`

### "Authentication failed"
- Use Personal Access Token instead of password
- See Step 10 above
