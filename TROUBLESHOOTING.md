# 🔧 Website Troubleshooting Guide

## Quick Fix - Try These URLs:

### 1. Minimal Version (RECOMMENDED - Will definitely work!)
```
http://localhost:8000/index-minimal.html
```

### 2. Main Website
```
http://localhost:8000/index.html
```

### 3. Test Page (To verify server works)
```
http://localhost:8000/test-simple.html
```

## If Website Still Doesn't Load:

### Step 1: Check Server
Open terminal and run:
```bash
cd /Users/manish/Project
python3 -m http.server 8000
```

You should see: "Serving HTTP on 0.0.0.0 port 8000"

### Step 2: Check Browser Console
1. Open browser
2. Press F12 (or right-click → Inspect)
3. Click "Console" tab
4. Look for RED error messages
5. Tell me what errors you see!

### Step 3: Try Different Browser
- Chrome
- Firefox  
- Safari
- Edge

### Step 4: Check URL
Make sure you're using:
- ✅ http://localhost:8000/index.html
- ❌ NOT file:///Users/manish/Project/index.html

## Common Issues:

1. **Blank Page?**
   - Check browser console (F12)
   - Try minimal version first

2. **"Can't connect" Error?**
   - Server not running
   - Start server: `python3 -m http.server 8000`

3. **Page loads but looks broken?**
   - Hard refresh: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)
   - Clear browser cache

4. **Script errors?**
   - Try minimal version (no complex scripts)

## Still Not Working?

Please tell me:
1. What URL are you trying to open?
2. What do you see? (blank page, error message, etc.)
3. What's in the browser console? (Press F12, check for errors)
4. Which browser are you using?

