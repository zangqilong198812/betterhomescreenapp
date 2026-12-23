#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
out=_feedback/public
mkdir -p "$out"
cp ./*.html ./*.css ./*.js "$out/"
cp -R admin Tutorial art "$out/"
find "$out" -name .DS_Store -delete
cd _feedback
test -f node_modules/@ffmpeg/core/dist/esm/ffmpeg-core.js || npm ci --ignore-scripts
core=node_modules/@ffmpeg/core/dist/esm
cp "$core/ffmpeg-core.js" public/admin/wallpapers/
# Split the unchanged wasm binary to fit the per-asset limit.
split -b 16m "$core/ffmpeg-core.wasm" public/admin/wallpapers/core-
