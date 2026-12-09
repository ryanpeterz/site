#!/bin/sh
# Build the static export and publish it to the gh-pages branch
# (GitHub Pages source: "Deploy from a branch" on gh-pages, path /).
# Requires a fine-grained token with Contents: Read and write for
# ryanpeterz/site in ~/.pats/site-deploy.
set -e

npm run build
cp .nojekyll out/

TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
cp -R out/. "$TMP"/
cd "$TMP"
git init -q
git config user.name "GitHub Pages deploy"
git config user.email "pages@ryanpeterz.com"
git add -A
git commit -qm "deploy: static build $(date -u +%Y-%m-%dT%H:%M:%SZ)"
TOKEN=$(tr -d '[:space:]' < "$HOME/.pats/site-deploy")
git remote add deploy "https://ryanpeterz:${TOKEN}@github.com/ryanpeterz/site.git"
git push -f deploy "HEAD:refs/heads/gh-pages"
echo "Pushed to gh-pages. GitHub Pages will rebuild within ~1-2 minutes."