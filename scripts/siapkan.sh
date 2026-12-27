#!/usr/bin/env bash
# Salin skill ke folder kerja lalu pasang pustaka. Pakai: bash siapkan.sh /folder/kerja
set -e; S="$(cd "$(dirname "$0")/.." && pwd)"; K="${1:-./cerita-balok}"; mkdir -p "$K"; cp -r "$S/assets" "$S/scripts" "$K/"; cp "$S/assets/package.json" "$K/package.json"; cd "$K"
npm i --silent --no-audit --no-fund; python3 -c 'import numpy' 2>/dev/null || pip install -q --break-system-packages numpy
command -v ffmpeg >/dev/null || { echo "ffmpeg belum terpasang"; exit 1; }; echo "siap di $(pwd)"
