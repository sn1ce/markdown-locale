# 🎨 React Migration Guide

Your markdown viewer is now powered by React with a modern, sleek UI inspired by reactbits.dev!

## 🚀 Quick Start

### Option 1: Docker (Recommended)
```bash
cd /Users/kevin.schuette/Documents/2_private/1_claude/git/markdown-locale

# Rebuild with React
docker-compose down
docker-compose up --build
```

That's it! The Dockerfile will automatically:
1. Build the React client
2. Bundle it with the server
3. Serve everything from one container

### Option 2: Development Mode (for active development)

If you want to work on the React code with hot-reload:

```bash
# Terminal 1: Start the backend
cd /Users/kevin.schuette/Documents/2_private/1_claude/git/markdown-locale
npm install
node server.js

# Terminal 2: Start React dev server
cd client
npm install
npm run dev
```

Then open: http://localhost:5173 (Vite dev server)

## ✨ What's New?

### React Features
- **Component-based architecture** - Easy to maintain and extend
- **React Router** - Smooth client-side navigation
- **WebSocket integration** - Real-time file updates
- **Loading states** - Beautiful spinners while content loads
- **Error handling** - Graceful error states

### UI Improvements (Inspired by reactbits.dev)
- **Modern card-based layout** - Files and folders as interactive cards
- **Smooth animations** - Hover effects, transitions, sliding elements
- **Gradient accents** - Subtle gradients on hover and branding
- **Better typography** - Improved font hierarchy and spacing
- **Sticky header** - Header stays visible while scrolling
- **Empty states** - Nice visuals when folders are empty
- **Loading spinners** - Animated spinners during data fetch
- **Badge system** - File type badges (.md)
- **Arrow indicators** - Animated arrows on folder hover

### Color Scheme
- Clean light mode with subtle shadows
- Deep dark mode with proper contrast
- Smooth theme transitions
- Persistent theme preference

## 📁 Project Structure

```
markdown-locale/
├── server.js              # Express API server
├── package.json           # Server dependencies
├── Dockerfile            # Multi-stage build
├── compose.yml           # Docker setup
└── client/               # React frontend
    ├── src/
    │   ├── main.jsx      # Entry point
    │   ├── App.jsx       # Main app component
    │   ├── index.css     # Global styles
    │   └── components/
    │       ├── Header.jsx       # Top navigation
    │       ├── Browser.jsx      # Directory browser
    │       ├── FileList.jsx     # File/folder grid
    │       └── Viewer.jsx       # Markdown viewer
    ├── package.json      # Client dependencies
    └── vite.config.js    # Vite configuration
```

## 🎨 Customization

### Colors
Edit `client/src/index.css` and modify the CSS variables:

```css
:root {
  --accent: #2563eb;        /* Primary blue */
  --accent-hover: #1d4ed8;  /* Darker blue */
  --bg-primary: #ffffff;    /* Main background */
  --bg-secondary: #f8f9fa;  /* Cards/secondary bg */
  /* ... */
}
```

### Components
Each component is in `client/src/components/` with its own CSS file. Modify them independently.

### Adding reactbits Components

To add components from reactbits.dev:

1. Browse their components at https://www.reactbits.dev/
2. Copy the component code
3. Create a new file in `client/src/components/`
4. Import and use in your components

Example:
```bash
# In client directory
cd client/src/components
# Create new component file
# Add reactbits component code
```

## 🛠️ Development Tips

### Hot Reload
When running `npm run dev` in the client folder, changes to React files will automatically refresh the browser.

### Adding Dependencies
```bash
# Client dependencies (React stuff)
cd client
npm install package-name

# Server dependencies (Node stuff)
cd ..
npm install package-name
```

### Building for Production
```bash
cd client
npm run build
```

This creates optimized files in `client/dist/` which the Docker container serves.

## 📊 API Endpoints

The server now exposes clean JSON APIs:

- `GET /api/browse/:path` - List directory contents
- `GET /api/view/:path` - Get markdown file content
- `GET /api/health` - Health check
- `WebSocket /?watch=:path` - Real-time file updates

## 🎉 Next Steps

Now that you have React, you can easily add:

1. **Search functionality** - Full-text search across all markdown files
2. **Markdown editor** - Split-screen editor with live preview
3. **File upload** - Drag & drop markdown files
4. **Tags/Categories** - Organize files with tags
5. **Table of contents** - Auto-generated TOC for long documents
6. **Bookmarks** - Save favorite files
7. **Recent files** - Quick access to recent views
8. **Dark mode auto-switch** - Based on time of day
9. **Export options** - Export to PDF, HTML, etc.
10. **Collaborative features** - Multiple users viewing/editing

## 🐛 Troubleshooting

### React app not loading
```bash
# Rebuild the client
cd client
npm run build

# Restart Docker
docker-compose up --build
```

### WebSocket not connecting
Check browser console (F12) for errors. Make sure both server and client are running.

### Changes not showing
```bash
# Clear Docker cache
docker-compose down
docker system prune -f
docker-compose up --build
```

## 🚀 Performance

The React build is optimized with:
- Code splitting
- Minification
- Tree shaking
- Gzip compression

Your bundle size should be around 150-200KB gzipped.

---

Enjoy your new React-powered markdown viewer! 🎨✨
