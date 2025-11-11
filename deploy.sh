#!/bin/bash

# 🚀 BOTTU.AI AUTO DEPLOY SCRIPT
# This script automates the entire deployment process

echo "=========================================="
echo "🚀 BOTTU.AI DEPLOYMENT SCRIPT"
echo "=========================================="
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

print_info() {
    echo -e "${YELLOW}→ $1${NC}"
}

# Check if git is installed
if ! command -v git &> /dev/null; then
    print_error "Git is not installed. Please install Git first:"
    echo "  - Windows: https://git-scm.com/download/win"
    echo "  - Mac: brew install git"
    echo "  - Linux: sudo apt install git"
    exit 1
fi

print_success "Git is installed"

# Initialize Git if not already initialized
if [ ! -d ".git" ]; then
    print_info "Initializing Git repository..."
    git init
    print_success "Git repository initialized"
else
    print_info "Git repository already exists"
fi

# Get GitHub repository URL
echo ""
echo "=========================================="
echo "STEP 1: GITHUB SETUP"
echo "=========================================="
echo ""
echo "First, create a GitHub repository:"
echo "1. Go to https://github.com/new"
echo "2. Repository name: bottu-website (or any name)"
echo "3. Private or Public (your choice)"
echo "4. DO NOT initialize with README"
echo "5. Click 'Create repository'"
echo ""
read -p "Enter your GitHub repository URL (e.g., https://github.com/username/repo.git): " REPO_URL

if [ -z "$REPO_URL" ]; then
    print_error "Repository URL is required"
    exit 1
fi

# Check if remote already exists
if git remote | grep -q "origin"; then
    print_info "Removing existing remote..."
    git remote remove origin
fi

print_info "Adding GitHub remote..."
git remote add origin "$REPO_URL"
print_success "Remote added"

# Add all files
print_info "Adding files to Git..."
git add .
print_success "Files added"

# Commit
print_info "Creating commit..."
git commit -m "Initial commit: Bottu.ai website - Full Next.js 14 with 6 languages" || print_info "Nothing to commit or already committed"
print_success "Commit created"

# Set branch to main
print_info "Setting branch to main..."
git branch -M main
print_success "Branch set to main"

# Push to GitHub
echo ""
print_info "Pushing to GitHub..."
echo ""
echo "You may need to enter your GitHub credentials:"
echo "  Username: your-github-username"
echo "  Password: use Personal Access Token (NOT your password)"
echo ""
echo "To create token: https://github.com/settings/tokens"
echo "  - Click 'Generate new token (classic)'"
echo "  - Select 'repo' scope"
echo "  - Copy token and use as password"
echo ""

git push -u origin main

if [ $? -eq 0 ]; then
    print_success "Code pushed to GitHub successfully!"
else
    print_error "Failed to push to GitHub"
    echo ""
    echo "Troubleshooting:"
    echo "1. Make sure repository URL is correct"
    echo "2. Use Personal Access Token as password"
    echo "3. Check your internet connection"
    exit 1
fi

# Vercel deployment instructions
echo ""
echo "=========================================="
echo "STEP 2: DEPLOY TO VERCEL"
echo "=========================================="
echo ""
echo "Now deploy to Vercel:"
echo ""
echo "1. Go to https://vercel.com"
echo "2. Click 'Sign Up' and choose 'Continue with GitHub'"
echo "3. After login, click 'New Project'"
echo "4. Select your 'bottu-website' repository"
echo "5. Click 'Import'"
echo "6. Settings will auto-detect Next.js - don't change anything"
echo "7. (Optional) Add Environment Variables if needed"
echo "8. Click 'Deploy'"
echo ""
echo "Wait 2-3 minutes for deployment to complete!"
echo ""
read -p "Press Enter after Vercel deployment is complete..."

# Domain configuration
echo ""
echo "=========================================="
echo "STEP 3: CONFIGURE DOMAIN"
echo "=========================================="
echo ""
echo "In Vercel dashboard:"
echo "1. Go to your project"
echo "2. Click 'Settings' → 'Domains'"
echo "3. Add domain: vinatech.pl"
echo "4. Vercel will show DNS records to add"
echo ""
echo "Add these DNS records at your domain provider:"
echo ""
echo "Record 1:"
echo "  Type: A"
echo "  Name: @"
echo "  Value: 76.76.21.21"
echo ""
echo "Record 2:"
echo "  Type: CNAME"
echo "  Name: www"
echo "  Value: cname.vercel-dns.com"
echo ""
echo "DNS propagation takes 5-15 minutes (sometimes up to 24 hours)"
echo ""
read -p "Press Enter after DNS records are configured..."

# Final instructions
echo ""
echo "=========================================="
echo "✓ DEPLOYMENT COMPLETE!"
echo "=========================================="
echo ""
echo "Your website should now be live at:"
echo "  → https://vinatech.pl"
echo "  → https://bottu-website-xxx.vercel.app (temporary URL)"
echo ""
echo "Next steps:"
echo "1. Test all pages and languages"
echo "2. Configure environment variables in Vercel (if needed)"
echo "3. Test contact form"
echo "4. Add Google Analytics ID"
echo ""
echo "To update website in the future:"
echo "  1. Make changes to code"
echo "  2. Run: git add . && git commit -m 'Update' && git push"
echo "  3. Vercel auto-deploys! (1-2 minutes)"
echo ""
echo "🎉 Congratulations! Your website is live!"
echo ""
