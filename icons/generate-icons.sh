#!/bin/bash
# Requires: rsvg-convert (brew install librsvg) or inkscape or ImageMagick
# Usage: cd extension/icons && bash generate-icons.sh

set -e

SVG="icon.svg"

if command -v rsvg-convert &> /dev/null; then
  rsvg-convert -w 16  -h 16  "$SVG" -o icon16.png
  rsvg-convert -w 48  -h 48  "$SVG" -o icon48.png
  rsvg-convert -w 128 -h 128 "$SVG" -o icon128.png
  echo "Icons generated with rsvg-convert."
elif command -v convert &> /dev/null; then
  convert -background none -resize 16x16   "$SVG" icon16.png
  convert -background none -resize 48x48   "$SVG" icon48.png
  convert -background none -resize 128x128 "$SVG" icon128.png
  echo "Icons generated with ImageMagick."
elif command -v inkscape &> /dev/null; then
  inkscape --export-png=icon16.png  --export-width=16  "$SVG"
  inkscape --export-png=icon48.png  --export-width=48  "$SVG"
  inkscape --export-png=icon128.png --export-width=128 "$SVG"
  echo "Icons generated with Inkscape."
else
  echo "Error: install librsvg, ImageMagick, or Inkscape to generate icons."
  exit 1
fi
