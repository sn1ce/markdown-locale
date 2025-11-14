#!/bin/bash

echo "🔄 Rebuilding Markdown Viewer with new features..."
echo ""

# Stop existing containers
echo "⏹️  Stopping existing containers..."
docker-compose down

# Rebuild and start
echo "🔨 Building and starting services..."
docker-compose up --build -d

# Wait a moment for startup
sleep 2

# Show logs
echo ""
echo "✅ Done! Service is starting..."
echo ""
echo "🎉 New Features Added:"
echo "   ✏️  Edit markdown files directly"
echo "   🔍 Search bar to find content across all files"
echo ""
echo "📝 View logs with: docker-compose logs -f"
echo "🌐 Open browser at: http://localhost:8080"
echo ""
echo "📊 Service status:"
docker-compose ps
