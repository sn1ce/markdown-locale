# Markdown Live Reader

A real-time markdown viewer with automatic file watching, syntax highlighting, and dark mode support.

## 🎉 Recent Improvements

### ✅ Security Fixes
- **Path Traversal Protection**: Added path sanitization to prevent directory traversal attacks
- All paths are validated to ensure they stay within the markdown directory
- Normalized paths to prevent `../` exploits

### ✅ Smart File Watching
- **WebSocket-based Live Reload**: Replaced meta refresh with intelligent file watching
- Only reloads when files actually change (using `chokidar`)
- Instant updates without polling
- Handles file additions, modifications, and deletions
- Reconnects automatically if connection is lost

### ✅ Syntax Highlighting
- **Beautiful Code Blocks**: Added `highlight.js` for syntax highlighting
- Supports 190+ programming languages
- Automatic language detection
- GitHub-style themes (light/dark)
- GitHub Flavored Markdown support

## 🚀 Features

- 📁 **Directory browsing** with folder and file navigation
- 📝 **Live markdown preview** with instant updates
- 🎨 **Syntax highlighting** for code blocks
- 🌓 **Dark mode** with persistent preference
- 🔄 **Real-time file watching** via WebSockets
- 📱 **Responsive design** for mobile and desktop
- 🔒 **Secure** with path traversal protection

## 📦 Installation

```bash
# Install dependencies
npm install

# Or use Docker Compose
docker-compose up --build
```

## 🎮 Usage

### Local Development
```bash
node server.js
```

Visit `http://localhost:8080`

### Docker
```bash
docker-compose up
```

### Environment Variables
- `PORT` - Server port (default: 8080)
- `MARKDOWN_DIR` - Path to markdown files (default: /app/markdown)
- `NODE_ENV` - Environment mode (development/production)

## 📚 How It Works

1. **Browse**: Navigate through folders containing markdown files
2. **View**: Click on any `.md` file to see it rendered
3. **Live Updates**: Edit files and see changes instantly (no refresh needed!)
4. **Dark Mode**: Click the 🌓 button to toggle themes

## 🔧 Technical Details

### Stack
- **Express** - Web server
- **marked** - Markdown parser
- **highlight.js** - Syntax highlighting
- **chokidar** - File system watcher
- **ws** - WebSocket server

### Architecture
- File changes are detected by `chokidar`
- WebSocket connections notify specific clients
- Only affected pages reload (not the entire site)
- Graceful reconnection on connection loss

## 🛡️ Security

- Path sanitization prevents directory traversal
- Read-only access to markdown directory
- No arbitrary code execution
- CORS not enabled (localhost only by default)

## 🎨 Customization

Edit the `globalStyles` in `server.js` to customize:
- Color schemes
- Font families
- Layout widths
- Spacing and margins

## 📝 Supported Markdown Features

- Headers (H1-H6)
- **Bold** and *italic* text
- Code blocks with syntax highlighting
- Inline `code`
- Tables
- Blockquotes
- Lists (ordered and unordered)
- Links and images
- Horizontal rules
- GitHub Flavored Markdown (GFM)

## 🐛 Troubleshooting

### WebSocket Connection Issues
If the live reload isn't working:
1. Check browser console for errors
2. Ensure port 8080 is accessible
3. Try refreshing the page manually

### File Changes Not Detected
- Ensure the file is within the mounted markdown directory
- Check file permissions (Docker volume must be readable)
- Verify `chokidar` is watching the correct directory

## 🚀 Future Enhancements

- [ ] Export to PDF
- [ ] Full-text search across all files
- [ ] Collaborative editing
- [ ] Markdown editor with split preview
- [ ] Version history (git integration)
- [ ] API endpoints for programmatic access

## 📄 License

MIT License - Feel free to use and modify!

---

Built with ❤️ for better markdown viewing
