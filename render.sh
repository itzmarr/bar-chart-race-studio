#!/bin/bash
set -e
START=$(date +%s.%N)
ffmpeg -y -f lavfi -i "testsrc2=size=1080x1920:rate=30:duration=20" -vf "hue=h='t*30',eq=saturation=1.5,noise=alls=8:allf=t,gblur=sigma=2,unsharp=5:5:1.0" -c:v libx264 -preset slow -crf 18 -pix_fmt yuv420p -r 30 out.mp4
END=$(date +%s.%N)
echo "RENDER_SECONDS=$(echo "$END - $START" | bc)" | tee timing.txt
ffprobe -v error -show_entries format=duration,size -show_entries stream=width,height,codec_name,r_frame_rate -of default=noprint_wrappers=1 out.mp4 | tee probe.txt
md5sum out.mp4 | tee md5.txt
