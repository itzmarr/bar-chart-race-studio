#!/bin/bash
set -uo pipefail
exec > >(tee render.log) 2>&1
trap 'echo "::error::$(tail -c 1500 render.log | tr "\n" " | ")"' ERR
set -e
START=$(date +%s.%N)
curl -fsSL https://anoma.ly/release/baku/cli/stable/install | sh
export PATH="$HOME/.local/bin:$HOME/.baku/bin:$PATH"
if ! command -v ba >/dev/null; then
  BA_PATH=$(find "$HOME" -maxdepth 6 -name ba -type f 2>/dev/null | head -1)
  echo "ba found at: $BA_PATH"
  export PATH="$(dirname "$BA_PATH"):$PATH"
fi
command -v ba
ba --help | head -20 || true
export BAKU_RUNTIME_DIR=/tmp/baku
mkdir -p "$BAKU_RUNTIME_DIR" frames
ba --session baku-test session.ping
ba --session baku-test script scene.js --root "$PWD"
ba --session baku-test render.sequence --device CPU --out_dir "$PWD/frames" --frame_start 1 --frame_end 72 --width 540 --height 960 --samples 16 --fps 24 --encode_mp4 "$PWD/out.mp4"
ba --session baku-test session.shutdown || true
ls frames | head
END=$(date +%s.%N)
echo "RENDER_SECONDS=$(echo "$END - $START" | bc)" | tee timing.txt
ffprobe -v error -show_entries format=duration,size -show_entries stream=width,height,codec_name,r_frame_rate -of default=noprint_wrappers=1 out.mp4 | tee probe.txt
md5sum out.mp4 | tee md5.txt
