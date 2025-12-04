# 🚀 How to Push to GitHub

## Quick Steps:

### 1. Create Personal Access Token
1. Go to: https://github.com/settings/tokens/new
2. Note: "thedeshbhakt-push"
3. Expiration: 90 days
4. **Check "repo" scope** ✓
5. Click "Generate token"
6. **COPY THE TOKEN** (you won't see it again!)

### 2. Make sure repository exists
- Go to: https://github.com/new
- Name: `thedeshbhakt`
- Public
- Don't initialize with anything
- Click "Create repository"

### 3. Push the code
Run this command in terminal:

```bash
cd /Users/manish/Project
git push -u origin main
```

When prompted:
- **Username:** `manishh2894`
- **Password:** Paste your Personal Access Token (NOT your GitHub password)

### 4. Done! ✅
Your code will be at: https://github.com/manishh2894/thedeshbhakt

---

## Alternative: Use GitHub Desktop
If you have GitHub Desktop installed, you can:
1. Open GitHub Desktop
2. File → Add Local Repository
3. Choose `/Users/manish/Project`
4. Click "Publish repository"

