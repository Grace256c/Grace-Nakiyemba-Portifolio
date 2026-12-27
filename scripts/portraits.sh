#!/usr/bin/env bash
set -eu
album="${1:-$HOME/Pictures/Grace in Frames}"
mkdir -p public/icons review.local
convert "$album/grace-portrait.jpg" -auto-orient -strip -resize 1200x -quality 80 public/portrait.webp
convert "$album/WhatsApp Image 2026-02-11 at 08.14.29 (2).jpeg" -auto-orient -strip -resize 940x -quality 80 public/studio.webp
for n in portrait studio;do
 convert public/$n.webp -strip -resize 500x -quality 85 public/$n-small.webp
done
convert "$album/grace-portrait.jpg" -auto-orient -resize 1200x -crop 548x548+384+23 +repage -resize 512x512 -strip public/icons/512.png
for n in 16 32 48 96 180 192;do
 convert public/icons/512.png -resize ${n}x${n} -unsharp 0x0.6+0.65+0 -strip public/icons/$n.png
done
convert public/icons/{16,32,48}.png public/favicon.ico
montage -font DejaVu-Sans -pointsize 18 -label 'Hero • Grace Nakiyemba' public/portrait.webp -label 'About • At work' public/studio.webp -label 'Browser and app icon' public/icons/512.png -tile 3x -geometry 268x340+12+16 review.local/selection.jpg
convert public/portrait.webp -strip -resize 760x -quality 83 public/portrait-mid.webp
