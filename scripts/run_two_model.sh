#!/usr/bin/env bash
# Two-model end-to-end comparison (Prof. Liu, 3 Dec 2026): Qwen2.5-3B vs Qwen2.5-7B on all 484 scored
# FinCL items, No tools and Search, accuracy + latency + peak memory from the same run.
# Plugged in only; pauses follow the laptop's GPU-safety rule.
set -euo pipefail
cd "$(dirname "$0")/.."
PY=${PY:-.venv/Scripts/python}
for model in qwen2.5:3b qwen2.5:7b; do
  for track in closed tools_noorac; do
    echo "=== $model $track $(date +%H:%M:%S)"
    PYTHONUTF8=1 "$PY" -I scripts/profile_runs.py --model "ollama:$model" --track "$track" --n 484 \
      --pause-every 10 --pause 60 --cool-to 65
  done
done
echo "=== done $(date +%H:%M:%S)"
