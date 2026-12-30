#!/usr/bin/env bash
set -euo pipefail

REPO="${HOME}/apps/americasustentable"
DOCROOT="${HOME}/americasustentable.cl"
MARKER="${HOME}/.americasustentable-deployed-rev"
LOCK_FILE="/tmp/americasustentable-deploy.lock"
LOG_PREFIX="[$(date -u +%Y-%m-%dT%H:%M:%SZ)]"

export PATH="${HOME}/apps/node/bin:${PATH}"
export NEXT_TELEMETRY_DISABLED=1
export NEXT_PUBLIC_VERCEL_ENV=production
export HOSTGATOR_STATIC_EXPORT=1
# Jailshell limita los procesos por usuario; evita que Node y SWC creen hilos de más.
export UV_THREADPOOL_SIZE=1
export RAYON_NUM_THREADS=1
export TOKIO_WORKER_THREADS=1
export TURBO_TASKS_AVAILABLE_PARALLELISM=1
export NODE_OPTIONS="--v8-pool-size=1"

exec 9>"${LOCK_FILE}"
if ! flock -n 9; then
  echo "${LOG_PREFIX} ya hay un despliegue en curso"
  exit 0
fi

cd "${REPO}"

remote_rev="$(git ls-remote origin refs/heads/main | awk 'NR == 1 { print $1 }')"
if [[ -z "${remote_rev}" ]]; then
  echo "${LOG_PREFIX} no se pudo consultar origin/main"
  exit 1
fi

if [[ -f "${MARKER}" && "$(cat "${MARKER}")" == "${remote_rev}" && -f "${DOCROOT}/index.html" ]]; then
  echo "${LOG_PREFIX} sin cambios en main (${remote_rev})"
  exit 0
fi

echo "${LOG_PREFIX} desplegando main ${remote_rev}"
git fetch --quiet origin main
git reset --hard "${remote_rev}"
git clean -fd
npm ci --no-audit --no-fund
npm run build:hostgator

rsync -a --delete --exclude='.well-known' out/ "${DOCROOT}/"
printf '%s\n' "${remote_rev}" > "${MARKER}"
echo "${LOG_PREFIX} desplegado ${remote_rev}"
