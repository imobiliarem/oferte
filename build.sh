#!/bin/sh
# Cloudflare Pages: publică totul, în afară de fișierele de lucru.
# Ce stă în _lucru/ rămâne doar în depozitul privat și nu ajunge niciodată pe internet.
set -e
rm -rf dist && mkdir dist
for f in *; do
  case "$f" in
    dist|_lucru|build.sh|README.md|CNAME) ;;
    *) cp -R "$f" dist/ ;;
  esac
done
rm -rf dist/c/cristi-bostanescu-axdn3vg4gp
cp _headers dist/ 
[ -f _redirects ] && cp _redirects dist/ || true
