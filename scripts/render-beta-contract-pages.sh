#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
DPI="${BETA_CONTRACT_RENDER_DPI:-144}"
mkdir -p "$ROOT/public/beta/contract-pages"

render() {
  local id="$1"
  local pdf="$2"
  local out="$ROOT/public/beta/contract-pages/$id"
  rm -rf "$out"
  mkdir -p "$out"
  pdftoppm -png -r "$DPI" "$pdf" "$out/page"
  echo "rendered $id -> $(ls "$out" | wc -l) pages"
}

render original "$ROOT/public/beta/pdfs/2400-N-38th-Contract-Original-Offer-Dec15.pdf"
render revised "$ROOT/public/beta/pdfs/2400-N-38th-Contract-Revised-Offer-Dec16.pdf"
render executed "$ROOT/public/beta/pdfs/2400-N-38th-Executed-Contract.pdf"