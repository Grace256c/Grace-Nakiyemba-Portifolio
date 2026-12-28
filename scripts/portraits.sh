#!/usr/bin/env bash
set -eu
album="${1:-$HOME/Pictures/Grace in Frames}"
mkdir -p public/icons review.local
convert src/assets/Grace.jpeg -auto-orient -strip -quality 93 public/portrait.webp
convert "$album/WhatsApp Image 2026-02-03 at 15.48.21 (2).jpeg" -auto-orient -strip -quality 91 public/studio.webp
for n in portrait studio;do
 convert public/$n.webp -strip -resize 500x -quality 85 public/$n-small.webp
done
for n in 16 32 48 96 180 192 512; do
  ring=$(( n < 48 ? 1024 / n : 24 ))
  convert src/assets/Grace.jpeg -auto-orient -crop 416x416+100+0 +repage -strip \
    -resize 1024 -stroke "#ad9470" -strokewidth "$ring" -fill none \
    -draw "circle 511.5,511.5 511.5,$((ring / 2))" -resize "$n" -unsharp 0x0.6+0.65+0 \
    \( -size 1024x1024 xc:black -fill white -draw 'circle 511.5,511.5 511.5,0' -resize "$n" \) \
    -alpha off -compose CopyOpacity -composite -depth 8 PNG32:public/icons/$n.png
done
convert public/icons/{16,32,48}.png public/favicon.ico
montage -font DejaVu-Sans -pointsize 18 -label 'Hero • Grace Nakiyemba' public/portrait.webp -label 'About • Portrait' public/studio.webp -label 'Browser and app icon' public/icons/512.png -tile 3x -geometry 268x340+12+16 review.local/selection.jpg
convert public/portrait.webp -strip -resize 400x -quality 83 public/portrait-mid.webp
