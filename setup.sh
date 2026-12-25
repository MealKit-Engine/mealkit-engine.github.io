#!/bin/sh
# Linux with this folder on an NTFS drive: install the packages on the Linux disk and link them here.
# (ntfs3 reads the colon in "astro:toolbar:internal" as a file stream, and the build then fails.)
# Elsewhere, plain `npm ci --ignore-scripts` is enough.
set -e
cd "$(dirname "$0")"
cache="${XDG_CACHE_HOME:-$HOME/.cache}/mealkit-site"
mkdir -p "$cache"
cp package.json package-lock.json "$cache/"
(cd "$cache" && npm ci --ignore-scripts --no-fund --no-audit)
rm -rf node_modules
ln -s "$cache/node_modules" node_modules
