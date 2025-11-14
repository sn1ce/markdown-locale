import fs from "fs";
import path from "path";
import express from "express";
import chokidar from "chokidar";
import { WebSocketServer } from "ws";
import { createServer } from "http";

const app = express();
const server = createServer(app);
const wss = new WebSocketServer({ server });

// Add JSON body parser for edit requests
app.use(express.json());

const markdownDir = process.env.MARKDOWN_DIR || "/app/markdown";
const PORT = process.env.PORT || 8080;
const clientBuildPath = process.env.CLIENT_BUILD_PATH || "/app/client/dist";

// Security: Validate and sanitize path to prevent directory traversal
function sanitizePath(userPath) {
  const normalized = path.normalize(userPath).replace(/^(\.\.(\/|\\|$))+/, '');
  const fullPath = path.join(markdownDir, normalized);
  
  if (!fullPath.startsWith(markdownDir)) {
    throw new Error("Access denied: Path traversal attempt detected");
  }
  
  return { normalized, fullPath };
}

function listDirectory(relPath) {
  const { fullPath } = sanitizePath(relPath);
  const entries = fs.readdirSync(fullPath, { withFileTypes: true });

  const dirs = entries.filter(e => e.isDirectory()).map(e => e.name);
  const files = entries.filter(e =>
    e.isFile() && e.name.endsWith(".md")
  ).map(e => e.name);

  return { dirs, files };
}

// WebSocket connection tracking
const clients = new Map();

wss.on('connection', (ws, req) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const watchPath = url.searchParams.get('watch');
  
  if (watchPath) {
    clients.set(ws, watchPath);
    console.log(`WebSocket connected, watching: ${watchPath}`);
  }
  
  ws.on('close', () => {
    clients.delete(ws);
    console.log('WebSocket disconnected');
  });
});

// File watcher setup
const watcher = chokidar.watch(markdownDir, {
  persistent: true,
  ignoreInitial: true,
  awaitWriteFinish: {
    stabilityThreshold: 300,
    pollInterval: 100
  }
});

watcher.on('change', (changedPath) => {
  const relativePath = path.relative(markdownDir, changedPath);
  console.log(`File changed: ${relativePath}`);
  
  clients.forEach((watchPath, ws) => {
    if (watchPath === relativePath && ws.readyState === 1) {
      ws.send(JSON.stringify({ type: 'reload', path: relativePath }));
    }
  });
});

watcher.on('add', (addedPath) => {
  const relativePath = path.relative(markdownDir, addedPath);
  const dirPath = path.dirname(relativePath);
  console.log(`File added: ${relativePath}`);
  
  clients.forEach((watchPath, ws) => {
    if (path.dirname(watchPath) === dirPath && ws.readyState === 1) {
      ws.send(JSON.stringify({ type: 'reload', path: watchPath }));
    }
  });
});

watcher.on('unlink', (deletedPath) => {
  const relativePath = path.relative(markdownDir, deletedPath);
  console.log(`File deleted: ${relativePath}`);
  
  clients.forEach((watchPath, ws) => {
    if (watchPath === relativePath && ws.readyState === 1) {
      ws.send(JSON.stringify({ type: 'deleted', path: relativePath }));
    }
  });
});

// API Routes
app.get("/api/browse/*", (req, res) => {
  try {
    const relPath = req.params[0] || "";
    const { dirs, files } = listDirectory(relPath);
    res.json({ dirs, files });
  } catch (err) {
    console.error("Browse error:", err);
    res.status(403).json({ error: "Access denied" });
  }
});

app.get("/api/view/*", (req, res) => {
  try {
    const relPath = req.params[0];
    const { fullPath } = sanitizePath(relPath);

    if (!fs.existsSync(fullPath)) {
      return res.status(404).send("Not found");
    }

    const content = fs.readFileSync(fullPath, "utf8");
    res.send(content);
  } catch (err) {
    console.error("View error:", err);
    res.status(403).send("Access denied");
  }
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ 
    status: "ok", 
    watching: markdownDir,
    connections: clients.size 
  });
});

// Save/update markdown file
app.post("/api/save/*", (req, res) => {
  try {
    const relPath = req.params[0];
    const { fullPath } = sanitizePath(relPath);
    const { content } = req.body;

    if (!content && content !== '') {
      return res.status(400).json({ error: "Content is required" });
    }

    fs.writeFileSync(fullPath, content, "utf8");
    res.json({ success: true, message: "File saved successfully" });
  } catch (err) {
    console.error("Save error:", err);
    res.status(500).json({ error: "Failed to save file" });
  }
});

// Search across all markdown files
app.get("/api/search", (req, res) => {
  try {
    const query = req.query.q?.toLowerCase();
    if (!query) {
      return res.json({ results: [] });
    }

    const results = [];

    function searchDirectory(dir) {
      const entries = fs.readdirSync(dir, { withFileTypes: true });
      
      for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        
        if (entry.isDirectory()) {
          searchDirectory(fullPath);
        } else if (entry.isFile() && entry.name.endsWith(".md")) {
          try {
            const content = fs.readFileSync(fullPath, "utf8");
            const relativePath = path.relative(markdownDir, fullPath);
            
            // Check if filename or content matches
            const filenameMatch = entry.name.toLowerCase().includes(query);
            const contentMatch = content.toLowerCase().includes(query);
            
            if (filenameMatch || contentMatch) {
              // Find context snippets
              const lines = content.split('\n');
              const matchingLines = [];
              
              lines.forEach((line, index) => {
                if (line.toLowerCase().includes(query)) {
                  const start = Math.max(0, index - 1);
                  const end = Math.min(lines.length, index + 2);
                  matchingLines.push({
                    lineNumber: index + 1,
                    snippet: lines.slice(start, end).join('\n')
                  });
                }
              });
              
              results.push({
                path: relativePath,
                filename: entry.name,
                matches: matchingLines.slice(0, 3) // Limit to 3 snippets per file
              });
            }
          } catch (err) {
            console.error(`Error reading file ${fullPath}:`, err);
          }
        }
      }
    }

    searchDirectory(markdownDir);
    res.json({ results, query });
  } catch (err) {
    console.error("Search error:", err);
    res.status(500).json({ error: "Search failed" });
  }
});

// Serve React app
if (fs.existsSync(clientBuildPath)) {
  app.use(express.static(clientBuildPath));
  app.get("*", (req, res) => {
    res.sendFile(path.join(clientBuildPath, "index.html"));
  });
} else {
  console.warn(`Client build not found at ${clientBuildPath}`);
  app.get("*", (req, res) => {
    res.send("Client build not found. Please run 'npm run build' in the client directory.");
  });
}

server.listen(PORT, () => {
  console.log(`Markdown viewer running on http://localhost:${PORT}`);
  console.log(`Watching directory: ${markdownDir}`);
  console.log(`WebSocket connections: ${clients.size}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, closing gracefully...');
  watcher.close();
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});
