# ─── Medusa Backend — Entrypoint ──────────────────────────
# 1. Corre migraciones de base de datos
# 2. Inicia el servidor Medusa
# ─────────────────────────────────────────────────────────

#!/bin/sh
set -e

echo "[entrypoint] Running Medusa migrations..."
npx medusa migrations run 2>&1

echo "[entrypoint] Starting Medusa server..."
exec "$@"
