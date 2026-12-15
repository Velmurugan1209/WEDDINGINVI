#!/usr/bin/env bash
# Split story ocean video into two GitHub-safe parts (<100MB each).
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SRC="${1:-$ROOT/src/animations/12967459_3840_2160_60fps.mp4}"
OUT="$ROOT/public/assets/ocean"
FFMPEG="${FFMPEG:-ffmpeg}"

if ! command -v "$FFMPEG" >/dev/null; then
  echo "Install ffmpeg first (e.g. brew install ffmpeg)"
  exit 1
fi

mkdir -p "$OUT"
DUR=$("$FFMPEG" -i "$SRC" 2>&1 | awk -F= '/Duration/{print $2}' | awk -F: '{print ($1*3600)+($2*60)+$3}')
HALF=$(echo "$DUR / 2" | bc -l)

"$FFMPEG" -y -i "$SRC" -t "$HALF" -c:v libx264 -crf 20 -preset medium -c:a aac -b:a 128k -movflags +faststart \
  "$OUT/story-ocean-part1.mp4"
"$FFMPEG" -y -i "$SRC" -ss "$HALF" -c:v libx264 -crf 20 -preset medium -c:a aac -b:a 128k -movflags +faststart \
  "$OUT/story-ocean-part2.mp4"

ls -lh "$OUT"/story-ocean-part*.mp4