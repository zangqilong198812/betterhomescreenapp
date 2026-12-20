#!/bin/sh
set -eu
cd "$(dirname "$0")/.."
out=_feedback/public
mkdir -p "$out"
cp ./*.html ./*.css ./*.js "$out/"
cp -R admin Tutorial art "$out/"
find "$out" -name .DS_Store -delete
