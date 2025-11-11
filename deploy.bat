@echo off
REM 🚀 BOTTU.AI AUTO DEPLOY SCRIPT FOR WINDOWS
REM This script automates the entire deployment process

echo ==========================================
echo 🚀 BOTTU.AI DEPLOYMENT SCRIPT
echo ==========================================
echo.

REM Check if git is installed
git --version >nul 2>&1
if errorlevel 1 (
    echo ✗ Git is not installed.
    echo.
    echo Please install Git first:
    echo   Download from: https://git-scm.com/download/win
    echo   Then run this script again.
    pause
    exit /b 1
)

echo ✓ Git is installed
echo.

REM Initialize Git if not already initialized
if not exist ".git" (
    echo → Initializing Git repository...
    git init
    echo ✓ Git repository initialized
) else (
    echo → Git repository already exists
)

REM Get GitHub repository URL
echo.
echo ==========================================
echo STEP 1: GITHUB SETUP
echo ==========================================
echo.
echo First, create a GitHub repository:
echo 1. Go to https://github.com/new
echo 2. Repository name: bottu-website
echo 3. Private or Public
echo 4. DO NOT initialize with README
echo 5. Click 'Create repository'
echo.
set /p REPO_URL="Enter your GitHub repository URL: "

if "%REPO_URL%"=="" (
    echo ✗ Repository URL is required
    pause
    exit /b 1
)

REM Check if remote exists and remove it
git remote | findstr "origin" >nul 2>&1
if not errorlevel 1 (
    echo → Removing existing remote...
    git remote remove origin
)

echo → Adding GitHub remote...
git remote add origin %REPO_URL%
echo ✓ Remote added

REM Add all files
echo → Adding files to Git...
git add .
echo ✓ Files added

REM Commit
echo → Creating commit...
git commit -m "Initial commit: Bottu.ai website - Full Next.js 14 with 6 languages"
echo ✓ Commit created

REM Set branch to main
echo → Setting branch to main...
git branch -M main
echo ✓ Branch set to main

REM Push to GitHub
echo.
echo → Pushing to GitHub...
echo.
echo You may need to enter GitHub credentials:
echo   Username: your-github-username
echo   Password: Personal Access Token
echo.
echo To create token: https://github.com/settings/tokens
echo.

git push -u origin main

if errorlevel 1 (
    echo ✗ Failed to push to GitHub
    echo.
    echo Troubleshooting:
    echo 1. Check repository URL
    echo 2. Use Personal Access Token
    echo 3. Check internet connection
    pause
    exit /b 1
)

echo ✓ Code pushed to GitHub successfully!

REM Vercel deployment instructions
echo.
echo ==========================================
echo STEP 2: DEPLOY TO VERCEL
echo ==========================================
echo.
echo Now deploy to Vercel:
echo.
echo 1. Go to https://vercel.com
echo 2. Sign up with GitHub
echo 3. Click 'New Project'
echo 4. Select 'bottu-website' repository
echo 5. Click 'Import'
echo 6. Click 'Deploy'
echo.
echo Wait 2-3 minutes...
echo.
pause

REM Domain configuration
echo.
echo ==========================================
echo STEP 3: CONFIGURE DOMAIN
echo ==========================================
echo.
echo In Vercel:
echo 1. Settings → Domains
echo 2. Add: vinatech.pl
echo 3. Add DNS records shown by Vercel
echo.
echo DNS Records:
echo   Type: A, Name: @, Value: 76.76.21.21
echo   Type: CNAME, Name: www, Value: cname.vercel-dns.com
echo.
pause

echo.
echo ==========================================
echo ✓ DEPLOYMENT COMPLETE!
echo ==========================================
echo.
echo Your website: https://vinatech.pl
echo.
echo 🎉 Congratulations!
echo.
pause
