#!/usr/bin/env bash
# Full site check before a publish: build, serve, data rules, browser crawl on desktop and phone, summary.
# Usage: scripts/sitecheck/run.sh [--quick] [--resume] [--no-build] [--programs y2-anglo,y1-anglo] [--only flows,crawl,...]
# Exit code: 0 when nothing hard failed, 1 otherwise. Details in scripts/sitecheck/out/.
set -u
cd "$(dirname "$0")/../.."
ROOT="$(pwd)"
OUTDIR="$ROOT/scripts/sitecheck/out"
PORT=8765
BUILD=1
UIARGS=()
while [ $# -gt 0 ]; do
  case "$1" in
    --no-build) BUILD=0 ;;
    --quick|--resume) UIARGS+=("$1") ;;
    --programs|--only|--date) UIARGS+=("$1" "$2"); shift ;;
    *) echo "unknown option $1"; exit 2 ;;
  esac
  shift
done
mkdir -p "$OUTDIR"
T0=$(date +%s)

if [ "$BUILD" = 1 ]; then
  echo "== build"
  node build/build.mjs > "$OUTDIR/build.log" 2>&1 || { tail -30 "$OUTDIR/build.log"; echo "BUILD FAILED: nothing else was checked"; exit 1; }
  tail -3 "$OUTDIR/build.log"
fi

if ! curl -s -o /dev/null "http://127.0.0.1:$PORT/"; then
  echo "== starting the local server on port $PORT"
  (setsid nohup python3 -m http.server "$PORT" >/dev/null 2>&1 &)
  for i in 1 2 3 4 5 6 7 8 9 10; do curl -s -o /dev/null "http://127.0.0.1:$PORT/" && break; sleep 0.5; done
fi

echo "== data rules"
node scripts/sitecheck/data.mjs; DATA=$?

echo "== browser crawl (desktop and phone in parallel; logs in out/ui-desktop.log and out/ui-phone.log)"
python3 scripts/sitecheck/ui.py --vp desktop "${UIARGS[@]}" > "$OUTDIR/ui-desktop.log" 2>&1 &
P1=$!
python3 scripts/sitecheck/ui.py --vp phone "${UIARGS[@]}" > "$OUTDIR/ui-phone.log" 2>&1 &
P2=$!
wait $P1; wait $P2
grep -h "done:" "$OUTDIR/ui-desktop.log" "$OUTDIR/ui-phone.log"
grep -h -A3 "Traceback" "$OUTDIR/ui-desktop.log" "$OUTDIR/ui-phone.log" | head -20

echo "== summary"
python3 scripts/sitecheck/ui.py --summary; UI=$?
echo
echo "data: $( [ $DATA = 0 ] && echo ok || echo FAILED )   ui: $( [ $UI = 0 ] && echo ok || echo FAILED )   total time $(( $(date +%s) - T0 )) s"
[ $DATA = 0 ] && [ $UI = 0 ]
