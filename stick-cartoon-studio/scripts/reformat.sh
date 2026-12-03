#!/usr/bin/env bash
# Export the finished 9:16 video to other social formats.
# usage: scripts/reformat.sh in_9x16.mp4 out.mp4 4:5|1:1|16:9|9:16-hd
#   4:5  (Instagram feed, 1080x1350)  : crops the action zone (y 230..1580)
#   1:1  (square feed, 1080x1080)      : crops y 330..1410 (captions included)
#   16:9 (YouTube/Facebook, 1920x1080) : vertical video centred on a blurred, darkened copy of itself
set -e; IN="$1"; OUT="$2"; F="$3"
case "$F" in
  4:5)  VF="crop=1080:1350:0:230";;
  1:1)  VF="crop=1080:1080:0:330";;
  16:9) ffmpeg -y -v error -i "$IN" -filter_complex "[0:v]scale=1920:-2,crop=1920:1080,boxblur=30:5,eq=brightness=-0.15[bg];[0:v]scale=-2:1080[fg];[bg][fg]overlay=(W-w)/2:0" -c:a copy "$OUT"; echo "done $OUT"; exit;;
  *) echo "format must be 4:5, 1:1 or 16:9"; exit 1;;
esac
ffmpeg -y -v error -i "$IN" -vf "$VF" -c:a copy "$OUT"; echo "done $OUT"
