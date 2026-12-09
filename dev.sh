#!/usr/bin/env bash
set -e

PORT="${1:-5173}"

# Stop any running vite or esbuild dev server cleanly
pkill -f "vite" 2>/dev/null || true

# Clear stale Vite cache and old build output so updated code shows cleanly
rm -rf node_modules/.vite dist

# Install dependencies only if node_modules is missing
if [ ! -d "node_modules" ]; then
  npm install
fi

# Start dev server bound to localhost
exec npx vite --host 127.0.0.1 --port "$PORT"


# SRC="/storage/emulated/0/Download/awanprinting" && APP="$HOME/awanprinting" && pkill -f "vite" 2>/dev/null || true && rm -rf "$SRC/node_modules" "$APP" && mkdir -p "$APP" && cp -r "$SRC/." "$APP/" && rm -rf "$APP/node_modules" "$APP/node_modules/.vite" "$APP/dist" && sed -i 's/\r$//' "$APP/dev.sh" && cd "$APP" && bash dev.sh
