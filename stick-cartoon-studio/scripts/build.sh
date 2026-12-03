#!/usr/bin/env bash
# usage: scripts/build.sh <proj> <out.mp4> [workers]
# proj/config.json: "voice": path to the voiceover (default proj/voice.mp3), "music": "auto"|"none"|path, "musicMood", "bpm",
#                   "musicVolume" (0.12), "sfx": true|false, "sfxVolume" (0.5)
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; DIR="$(cd "$1" && pwd)"; OUT="$2"
N="${3:-$( (nproc 2>/dev/null || sysctl -n hw.ncpu) )}"
cfg(){ python3 -c "import json,sys;c=json.load(open('$DIR/config.json'));v=c.get('$1','$2');print(v if not isinstance(v,bool) else str(v).lower())"; }
VOICE="$(cfg voice "$DIR/voice.mp3")"; [[ "$VOICE" = /* ]] || VOICE="$DIR/$VOICE"
MUSIC="$(cfg music auto)"; MOOD="$(cfg musicMood chill)"; BPM="$(cfg bpm 100)"; MV="$(cfg musicVolume 0.12)"; SFX="$(cfg sfx true)"; SV="$(cfg sfxVolume 0.5)"
DUR=$(python3 -c "import json;print(json.load(open('$DIR/timing.json'))['duration'])"); FPS="$(cfg fps 30)"
F=$(python3 -c "import math;print(math.ceil($DUR*$FPS))")
# draft mode: PREVIEW_SECONDS=15 scripts/build.sh proj out.mp4  -> renders only the first 15 s
if [ -n "${PREVIEW_SECONDS:-}" ]; then F=$(python3 -c "print(min($F,int(${PREVIEW_SECONDS}*$FPS)))"); fi
mkdir -p "$DIR/seg"; rm -f "$DIR"/seg/*.tmp.mp4; : > "$DIR/seg/list.txt"
echo "rendering $F frames with $N workers..."
for i in $(seq 0 $((N-1))); do s=$((i*F/N)); e=$(((i+1)*F/N))
  node "$HERE/render.js" "$DIR" seg $s $e "$DIR/seg/s$i.mp4" &
  echo "file 's$i.mp4'" >> "$DIR/seg/list.txt"; done
wait
for i in $(seq 0 $((N-1))); do [ -f "$DIR/seg/s$i.mp4" ] || { echo "chunk $i failed"; exit 1; }; done
ffmpeg -y -loglevel error -f concat -safe 0 -i "$DIR/seg/list.txt" -c copy "$DIR/seg/video.mp4"
# ---- audio: voice + sfx + music (ducked under the voice)
INPUTS=(-i "$DIR/seg/video.mp4" -i "$VOICE"); FC="[1:a]aresample=44100,aformat=channel_layouts=stereo,asplit=2[v][vk]"; MIX="[v]"; n=1
if [ "$SFX" != "false" ]; then node "$HERE/render.js" "$DIR" cues >/dev/null && python3 "$HERE/sfx.py" mix "$DIR"
  INPUTS+=(-i "$DIR/sfx.wav"); n=$((n+1)); FC="$FC;[$n:a]aresample=44100,aformat=channel_layouts=stereo,volume=$SV[s]"; MIX="$MIX[s]"; fi
if [ "$MUSIC" != "none" ]; then
  if [ "$MUSIC" = "auto" ]; then python3 "$HERE/sfx.py" music "$DIR" --bpm "$BPM" --mood "$MOOD"; MF="$DIR/music.wav"; else MF="$MUSIC"; [[ "$MF" = /* ]] || MF="$DIR/$MF"; fi
  INPUTS+=(-stream_loop -1 -i "$MF"); n=$((n+1))
  FC="$FC;[$n:a]aresample=44100,aformat=channel_layouts=stereo,volume=$MV[m0];[m0][vk]sidechaincompress=threshold=0.02:ratio=6:attack=15:release=350[m]"; MIX="$MIX[m]"
else FC="$FC;[vk]anullsink"; fi
k=$(( $(echo "$MIX" | grep -o '\[' | wc -l) ))
FC="$FC;${MIX}amix=inputs=$k:normalize=0:duration=first,alimiter=limit=0.95[a]"
ffmpeg -y -loglevel error "${INPUTS[@]}" -filter_complex "$FC" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$OUT"
echo "done: $OUT"
