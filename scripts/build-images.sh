#!/usr/bin/env bash
# Derive the site's art-directed image set from one source portrait.
#
#   ./scripts/build-images.sh <hero.jpg> [biography.jpg]
#
# Both expect a vertical (roughly 2:3) studio portrait, subject centred, shot
# against a plain backdrop whose gradient runs vertically. Requires ImageMagick.
#
# The second argument is optional: pass a second frame from the same session to
# give the biography page a different pose from the hero. Two poses from one
# session read as variety; two poses from different sessions read as two
# different people, so keep them from the same shoot.
#
# Every output is written with -strip, which removes EXIF: camera body,
# serial numbers, timestamps, and any GPS tags never reach the repo.
#
# Two widths are emitted per art direction because the site is a static export
# and so has no image optimizer at request time. The width suffixes feed the
# srcset attributes in components/Hero.tsx and the biography page.

set -euo pipefail

SRC="${1:?usage: build-images.sh <hero.jpg> [biography.jpg]}"
BIO_SRC="${2:-$SRC}"
OUT="public/images"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

mkdir -p "$OUT"

W=$(magick identify -format '%w' "$SRC")
H=$(magick identify -format '%h' "$SRC")
echo "source: ${W}x${H}"

# --- Desktop hero -----------------------------------------------------------
# A 16:9 crop of a vertical frame leaves nothing but a face, so instead take a
# head-to-waist slice and widen the canvas by stretching the outermost pixel
# columns. Because the backdrop gradient runs vertically, a stretched column
# reads as a continuation of the backdrop rather than a smear. The subject then
# sits right of centre, leaving empty backdrop on the left for overlaid copy.
SLICE_Y=$((H * 6 / 100))          # skip a little headroom
PAD_L=$((W * 76 / 100))
PAD_R=$((W * 19 / 100))
# Derive the slice height from the padded width so the result is exactly 16:9
# whatever the source dimensions are.
TOTAL_W=$((W + PAD_L + PAD_R))
SLICE_H=$((TOTAL_W * 9 / 16))

if [ $((SLICE_Y + SLICE_H)) -gt "$H" ]; then
  echo "source is too short for a 16:9 hero at this padding" >&2
  exit 1
fi

magick "$SRC" -auto-orient -crop "${W}x${SLICE_H}+0+${SLICE_Y}" +repage "$TMP/base.png"
magick "$TMP/base.png" -crop "1x${SLICE_H}+0+0"           +repage -resize "${PAD_L}x${SLICE_H}!" "$TMP/left.png"
magick "$TMP/base.png" -crop "1x${SLICE_H}+$((W - 1))+0"   +repage -resize "${PAD_R}x${SLICE_H}!" "$TMP/right.png"
magick "$TMP/left.png" "$TMP/base.png" "$TMP/right.png" +append "$TMP/wide.png"
for w in 1600 2880; do
  magick "$TMP/wide.png" -resize "${w}x" \
    -strip -quality 82 -sampling-factor 4:2:0 -interlace Plane "$OUT/hero-wide-${w}.jpg"
done

# --- Mobile hero: the full vertical frame -----------------------------------
for w in 900 1600; do
  magick "$SRC" -auto-orient -resize "${w}x" \
    -strip -quality 82 -interlace Plane "$OUT/hero-portrait-${w}.jpg"
done

# --- Biography sidebar ------------------------------------------------------
# Kept at the source aspect rather than cropped to a fixed ratio, so a full-body
# pose is not cut off at the arms. The component reads the file's dimensions.
for w in 600 1200; do
  magick "$BIO_SRC" -auto-orient -resize "${w}x" \
    -strip -quality 84 -interlace Plane "$OUT/portrait-${w}.jpg"
done

# --- Open Graph card --------------------------------------------------------
magick "$OUT/hero-wide-2880.jpg" -resize '1200x630^' -gravity center -extent 1200x630 \
  -strip -quality 85 "$OUT/og.jpg"

for f in "$OUT"/*.jpg; do
  printf '  %-22s %s\n' "$(basename "$f")" "$(magick identify -format '%wx%h' "$f")"
done

echo
echo "verifying no EXIF survived:"
for f in "$OUT"/*.jpg; do
  n=$(magick identify -format '%[EXIF:*]' "$f" 2>/dev/null | wc -l | tr -d ' ')
  printf '  %-22s %s exif entries\n' "$(basename "$f")" "$n"
done
