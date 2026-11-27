#!/usr/bin/env bash
# Re-creates the web versions of the walkthrough film from the original upload.
# Usage: scripts/encode-video.sh [source.mp4]   (defaults to source-media/clinic-walkthrough-original.mp4)
set -euo pipefail
SRC="${1:-source-media/clinic-walkthrough-original.mp4}"
OUT=public/media
CF="-colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv"
SC="in_color_matrix=bt601:out_color_matrix=bt709"
mkdir -p "$OUT"
# Desktop / landscape: AV1 (modern browsers) + H.264 fallback. Muted, fast-start, 2 s keyframes.
ffmpeg -y -i "$SRC" -an -vf "scale=1920:1080:$SC,format=yuv420p" -c:v libsvtav1 -preset 4 -crf 30 -g 48 $CF -movflags +faststart "$OUT/clinic-walkthrough-1080p.av1.mp4"
ffmpeg -y -i "$SRC" -an -vf "scale=1920:1080:$SC,format=yuv420p" -c:v libx264 -profile:v high -preset slower -crf 23 -tune film -g 48 $CF -movflags +faststart "$OUT/clinic-walkthrough-1080p.mp4"
# Phones / portrait: centre 720x1080 crop at full source resolution (the subject of every shot is centred).
ffmpeg -y -i "$SRC" -an -vf "crop=720:1080:600:0,scale=720:1080:$SC,format=yuv420p" -c:v libsvtav1 -preset 4 -crf 30 -g 48 $CF -movflags +faststart "$OUT/clinic-walkthrough-portrait.av1.mp4"
ffmpeg -y -i "$SRC" -an -vf "crop=720:1080:600:0,scale=720:1080:$SC,format=yuv420p" -c:v libx264 -profile:v high -preset slower -crf 23 -tune film -g 48 $CF -movflags +faststart "$OUT/clinic-walkthrough-portrait.mp4"
# Full-screen viewer (with the original sound), loaded only when a visitor opens it.
ffmpeg -y -i "$SRC" -vf "scale=1920:1080:$SC,format=yuv420p" -c:v libx264 -profile:v high -preset slower -crf 19 -tune film $CF -c:a aac -b:a 128k -movflags +faststart "$OUT/clinic-walkthrough-tour.mp4"
# Poster frames (first frame, so the fade from poster to film is seamless).
ffmpeg -y -i "$SRC" -frames:v 1 -vf "scale=1920:1080:flags=lanczos" -c:v libwebp -quality 84 public/images/poster-landscape-1920.webp
ffmpeg -y -i "$SRC" -frames:v 1 -vf "crop=720:1080:600:0" -c:v libwebp -quality 84 public/images/poster-portrait-720.webp
