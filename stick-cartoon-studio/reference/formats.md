# Formats

Native render: **9:16, 1080x1920, 30 fps, H.264 + AAC** — Instagram Reels, TikTok, YouTube Shorts, Facebook Reels, Snapchat.
Keep ≤60 s for Shorts and for the user's "up to 60 s" requests (Reels allow longer, but 30–60 s retains best).

| export | command | result |
|---|---|---|
| 4:5 feed post | `scripts/reformat.sh final.mp4 out_4x5.mp4 4:5` | 1080x1350 crop of the action + subtitles |
| 1:1 square | `scripts/reformat.sh final.mp4 out_1x1.mp4 1:1` | 1080x1080 crop |
| 16:9 YouTube/Facebook | `scripts/reformat.sh final.mp4 out_16x9.mp4 16:9` | 1920x1080, video centred on blurred copy |
| cover image | `node scripts/render.js proj stills 12` | proj/preview/f_12.jpg (pick the funniest frame) |
| GIF teaser | `ffmpeg -ss 8 -t 4 -i final.mp4 -vf "fps=12,scale=480:-1" teaser.gif` | |

Safe zones (9:16): keep text out of the top 200 px, bottom 330 px and right 140 px.
