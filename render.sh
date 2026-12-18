#!/bin/bash
set -euo pipefail
START=$(date +%s.%N)
curl -fsSL https://anoma.ly/release/baku/cli/stable/install | sh
export PATH="$HOME/.local/bin:$HOME/.baku/bin:$PATH"
command -v ba || find "$HOME" -maxdepth 5 -name ba -type f 2>/dev/null | head
export BAKU_RUNTIME_DIR=/tmp/baku
mkdir -p "$BAKU_RUNTIME_DIR" frames
ba --session baku-test session.ping
ba --session baku-test script scene.js --root "$PWD"
ba --session baku-test render.sequence --out_dir "$PWD/frames" --frame_start 1 --frame_end 72 --width 540 --height 960 --samples 16 --fps 24 --encode_mp4 "$PWD/out.mp4"
ba --session baku-test session.shutdown || true
ls frames | head
END=$(date +%s.%N)
echo "RENDER_SECONDS=$(echo "$END - $START" | bc)" | tee timing.txt
ffprobe -v error -show_entries format=duration,size -show_entries stream=width,height,codec_name,r_frame_rate -of default=noprint_wrappers=1 out.mp4 | tee probe.txt
md5sum out.mp4 | tee md5.txt
