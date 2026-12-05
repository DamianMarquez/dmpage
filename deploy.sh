#!/bin/bash
set -euo pipefail

# Cargar nodenv para que npm esté disponible
export PATH="$HOME/.nodenv/shims:$HOME/.nodenv/bin:$PATH"
eval "$(nodenv init -)" 2>/dev/null || true

# Forzar la versión 24 explícitamente
export NODENV_VERSION=24

# Cortar antes de instalar si Node no es el esperado
NODE_VERSION="$(node -v)"
echo "Node $NODE_VERSION / npm $(npm -v)"
if [[ "$NODE_VERSION" != v24.* ]]; then
  echo "Error: se esperaba Node 24. Revisá las versiones disponibles con: nodenv versions" >&2
  exit 1
fi

BASE_DIR="$(cd "$(dirname "$0")" && pwd)"
echo "Base dir: $BASE_DIR"

echo "Building client..."
cd "$BASE_DIR/client"
npm ci --include=dev
npm run build

echo "Copying to httpdocs..."
cp -r "$BASE_DIR/client/dist/"* "$BASE_DIR/"

echo "Installing server deps..."
cd "$BASE_DIR/server"
npm ci --omit=dev

echo "Done! Restart Node.js from Plesk panel."
