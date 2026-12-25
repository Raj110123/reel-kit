#!/usr/bin/env python3
"""Writes IDEAS.md (hook, camera, pacing, audio, time table, caption, call to action) from reels.py."""
import os
from reels import REELS
o = ["# 40 animal reels\n", "All are 1080x1920, 30 fps and silent. Add a song in Instagram. Captions are ready to paste.\n"]
for r in REELS:
    t = 0; rows = []
    for sc in r['scenes']:
        d = sum(round((s[1] if s[0].startswith('ph:') else s[2]) * 30) for s in sc[1]) / 30
        rows.append(f"| {t:.1f} to {t + d:.1f} s | {' / '.join(sc[0])} |"); t += d
    o.append(f"## {r['id'][:2]}. {r['title']} ({t:.0f} s)\n\n- **Hook:** {' '.join(r['scenes'][0][0])}\n- **Camera:** {r['cam']}\n- **Pacing:** {r['pace']}\n- **Song idea:** {r['audio']}\n- **Call to action:** {r['cta']}\n\n| Time | Text on screen |\n|---|---|\n" + '\n'.join(rows) + f"\n\n**Caption**\n\n```\n{r['caption']}\n```\n")
open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'IDEAS.md'), 'w').write('\n'.join(o))
