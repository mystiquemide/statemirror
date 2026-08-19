#!/usr/bin/env bash
# Start a dedicated local Postgres for StateMirror and write .env (loopback only).
# Safe to run on a fresh clone. Re-running recreates the container (dev data is lost).
set -euo pipefail

NAME=statemirror-postgres

PORT=""
for P in 55432 55433 54329 15432 25432 5459; do
  if ! ss -ltn 2>/dev/null | awk '{print $4}' | grep -qE "[:.]${P}\$"; then
    PORT=$P
    break
  fi
done
if [ -z "$PORT" ]; then
  echo "No free port found for Postgres." >&2
  exit 1
fi

docker rm -f "$NAME" >/dev/null 2>&1 || true

PW="$(openssl rand -hex 16)"
docker run -d --name "$NAME" \
  -e POSTGRES_USER=statemirror \
  -e POSTGRES_PASSWORD="$PW" \
  -e POSTGRES_DB=statemirror \
  -p "127.0.0.1:${PORT}:5432" \
  postgres:16-alpine >/dev/null

for _ in $(seq 1 30); do
  if docker exec "$NAME" pg_isready -U statemirror -d statemirror >/dev/null 2>&1; then
    break
  fi
  sleep 1
done

printf 'DATABASE_URL="postgresql://statemirror:%s@127.0.0.1:%s/statemirror?schema=public"\n' "$PW" "$PORT" > .env
echo "Postgres up on 127.0.0.1:${PORT}. Wrote .env (secret hidden). Next: npm install && npm run setup"
