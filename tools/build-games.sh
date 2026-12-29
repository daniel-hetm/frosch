#!/usr/bin/env bash
# Builds the games from the folders next to this one into public/games.
# Usage: npm run games, or npm run games:<name> for a single one
set -euo pipefail
cd "$(dirname "$0")/.."
target="$PWD/public/games"

build() { # name, folder
  if [[ -n "$only" && "$only" != "$1" ]]; then return; fi
  # Relative paths, because the game does not live at the root of the website.
  npm --prefix "../$2" run build -- --base=./ --outDir="$target/$1" --emptyOutDir
}

only="${1:-}"
build pirates pirate-prototype
build stream-table stream-table
