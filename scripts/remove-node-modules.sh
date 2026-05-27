#!/usr/bin/env bash

set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd -- "${SCRIPT_DIR}/.." && pwd)"

cd "$ROOT_DIR"

COUNT="$(find . -type d -name node_modules -prune | wc -l | tr -d ' ')"

if [ "$COUNT" -eq 0 ]; then
  echo "No node_modules directories found."
  exit 0
fi

echo "Found $COUNT node_modules directories:"
find . -type d -name node_modules -prune -print

find . -type d -name node_modules -prune -exec rm -rf "{}" \;

echo "Done. Removed $COUNT node_modules directories."
