#!/bin/bash

echo "🚀 Pushing to GitHub..."
echo ""
echo "Repository: https://github.com/manishh2894/thedeshbhakt.git"
echo ""

# Check if repository exists
echo "Checking if repository exists..."
if git ls-remote --heads origin main &>/dev/null; then
    echo "✅ Repository found!"
else
    echo "⚠️  Repository not found. Please create it first:"
    echo "   → https://github.com/new"
    echo "   → Name: thedeshbhakt"
    echo "   → Public"
    echo "   → Don't initialize with anything"
    echo ""
    read -p "Press Enter after creating the repository..."
fi

echo ""
echo "Pushing code..."
echo "You'll be prompted for:"
echo "  - Username: manish530"
echo "  - Password: Use your Personal Access Token"
echo ""
echo "Get token at: https://github.com/settings/tokens/new"
echo "Make sure to check 'repo' scope!"
echo ""

git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ SUCCESS! Code pushed to GitHub!"
    echo "📦 Repository: https://github.com/manishh2894/thedeshbhakt"
else
    echo ""
    echo "❌ Push failed. Please check:"
    echo "   1. Repository exists on GitHub"
    echo "   2. You have a Personal Access Token"
    echo "   3. Token has 'repo' scope"
fi

