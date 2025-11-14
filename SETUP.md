# 🚀 Quick Setup Guide

## What Changed?

### 1. ✅ Security - Path Traversal Protection
- Added `sanitizePath()` function that validates all file paths
- Prevents `../` attacks that could access files outside your markdown folder
- Returns 403 error for any suspicious path attempts

### 2. ✅ Smart File Watching - No More Constant Refresh!
- **Before**: Page reloaded every 3 seconds (wasteful!)
- **After**: WebSocket-based live reload - only updates when files actually change
- Uses `chokidar` library to watch for file system changes
- Instant updates when you save a markdown file
- Handles file additions and deletions gracefully

### 3. ✅ Syntax Highlighting
- Added `highlight.js` for beautiful code blocks
- Supports 190+ languages with auto-detection
- GitHub-style themes that match dark/light mode
- Uses `marked-highlight` integration

## 📦 How to Update

### Step 1: Install New Dependencies
```bash
cd /Users/kevin.schuette/Documents/2_private/1_claude/git/markdown-locale
npm install
```

This will install:
- `chokidar` - File system watcher
- `ws` - WebSocket server
- `highlight.js` - Syntax highlighting
- `marked-highlight` - Integration for marked

### Step 2: Rebuild Docker Container
```bash
# Stop existing container
docker-compose down

# Rebuild with new dependencies
docker-compose up --build -d

# View logs
docker-compose logs -f
```

### Step 3: Test It Out!
1. Open http://localhost:8080
2. Open a markdown file in your editor (e.g., `/Users/kevin.schuette/Documents/2_private/1_claude/markdown/general/test.md`)
3. Make a change and save
4. Watch the browser update automatically! ✨

## 🎯 Key Improvements Explained

### Security Fix Example
```javascript
// Before: Vulnerable to path traversal
const fullPath = path.join(markdownDir, userInput);
// User could input: "../../../etc/passwd"

// After: Sanitized and validated
const { fullPath } = sanitizePath(userInput);
// Throws error if path tries to escape markdownDir
```

### File Watching Example
```javascript
// Before: Dumb refresh every 3 seconds
<meta http-equiv="refresh" content="3">

// After: Smart WebSocket updates
ws.onmessage = function(event) {
  if (data.type === 'reload') {
    window.location.reload(); // Only when file changed!
  }
}
```

### Syntax Highlighting Example
Now your markdown with code blocks like:

\`\`\`python
def hello():
    print("Hello, World!")
\`\`\`

Will render with beautiful syntax highlighting! 🎨

## 🔍 Testing the Security Fix

Try these (they should all be blocked):
- `http://localhost:8080/view/../../../etc/passwd`
- `http://localhost:8080/browse/..%2F..%2F..%2Fetc`

You should see "Access denied" instead of seeing system files!

## 📊 Monitoring

Check server health and active connections:
```bash
curl http://localhost:8080/health
```

Returns:
```json
{
  "status": "ok",
  "watching": "/app/markdown",
  "connections": 2
}
```

## 🐛 Troubleshooting

### Issue: npm install fails
```bash
# Clear cache and retry
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Issue: WebSocket won't connect
- Check browser console (F12)
- Ensure port 8080 is not blocked
- Try: `docker-compose logs` to see server errors

### Issue: File changes not detected
- Verify file is in the mounted directory
- Check Docker volume is mounted correctly
- Restart: `docker-compose restart`

## 🎉 What You'll Notice

1. **No more annoying 3-second refreshes**
2. **Instant updates** when you save markdown files
3. **Beautiful code blocks** with proper syntax colors
4. **Better security** (though you probably won't notice this unless someone tries to hack you! 😄)

## 📝 Quick Reference

```bash
# Start server
docker-compose up -d

# View logs
docker-compose logs -f

# Stop server
docker-compose down

# Rebuild after changes
docker-compose up --build -d
```

Enjoy your improved markdown viewer! 🚀
