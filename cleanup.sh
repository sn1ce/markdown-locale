#!/bin/bash

# Cleanup script to remove hallolaura.md

MARKDOWN_DIR="/Users/kevin.schuette/Documents/2_private/1_claude/markdown"

echo "🗑️  Cleaning up unwanted files..."

if [ -f "$MARKDOWN_DIR/hallolaura.md" ]; then
    rm "$MARKDOWN_DIR/hallolaura.md"
    echo "✅ Deleted hallolaura.md"
else
    echo "ℹ️  hallolaura.md not found (may already be deleted)"
fi

echo ""
echo "📁 Current folder structure:"
ls -la "$MARKDOWN_DIR"
