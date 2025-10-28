#!/bin/bash
# Script to complete the FIgmaPlugin_LocalComponents_Excelversion setup
# Run this from Terminal on your Mac

echo "🚀 Completing Excel Version Setup..."

SOURCE_DIR="/Volumes/BACK-UP II/Desktop/PGD/PGD - Labs/FIgmaPlugin_LocalComponents"
DEST_DIR="/Volumes/BACK-UP II/Desktop/PGD/PGD - Labs/FIgmaPlugin_LocalComponents_Excelversion"

# Copy ui.html (overwrite incomplete version)
echo "📄 Copying ui.html..."
cp "$SOURCE_DIR/ui.html" "$DEST_DIR/ui.html"

# Copy README.md as README_EXCEL.md  
echo "📄 Copying README.md..."
cp "$SOURCE_DIR/README.md" "$DEST_DIR/README_EXCEL.md"

# Verify files
echo ""
echo "✅ Files copied! Checking..."
echo ""
ls -lh "$DEST_DIR"

echo ""
echo "🎉 Setup complete!"
echo ""
echo "📁 Excel version folder now contains:"
echo "   - code.js (needs Excel modifications)"
echo "   - manifest.json (ready)"
echo "   - ui.html (needs Excel upload UI)"
echo "   - README_EXCEL.md (needs Excel docs)"
echo "   - SETUP_NOTES.md (development guide)"
echo ""
echo "Next: Follow instructions in SETUP_NOTES.md to convert to Excel version"
