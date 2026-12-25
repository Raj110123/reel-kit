#!/usr/bin/env python3
"""Builds the animal reels from reels.py.   python3 engine.py [--fast] [01 02 ...]
M = folder of normalised silent clips (1080x1920, 30 fps, SDR), PH = folder of photos, OUT = where the MP4s go.
A shot is (clip, start, seconds on screen, x, y, s, speed): x, y, s are the crop as fractions of the frame,
used to keep every person out of the picture. A photo shot is ('ph:NAME', seconds, x, y, width fraction)."""
import os, sys, json, subprocess, concurrent.futures as cf
from reels import REELS
HERE = os.path.dirname(os.path.abspath(__file__))
M, PH, OUT = (os.environ.get(k, os.path.join(HERE, d)) for k, d in (('M', 'clips'), ('PH', 'photos'), ('OUT', 'out')))
LAND = {'WL'}
fast = '--fast' in sys.argv
want = [a for a in sys.argv[1:] if not a.startswith('-')]
todo = [r for r in REELS if not want or r['id'][:2] in want]
os.makedirs(OUT + '/labels', exist_ok=True)
def norm(s):
    s = list(s)
    if s[0].startswith('ph:'): return dict(ph=s[0][3:], d=s[1], x=s[2], y=s[3], w=s[4])
    s += [0, 0, 1, 1][len(s) - 3:]
    return dict(clip=s[0], t=s[1], d=s[2], x=s[3], y=s[4], s=s[5], v=s[6])
jobs = []
for r in todo:
    t = 0; r['tl'] = []
    for i, sc in enumerate(r['scenes']):
        shots = [norm(s) for s in sc[1]]
        for s in shots: s['n'] = round(s['d'] * 30)
        n = sum(s['n'] for s in shots); o = sc[2] if len(sc) > 2 else {}
        r['tl'].append((t, t + n, sc[0], shots, o)); t += n
        jobs.append(dict(out=f"{OUT}/labels/{r['id']}_{i}.png", lines=sc[0], y=o.get('y', 330), marks=o.get('marks', []), img=o.get('img')))
    r['n'] = t
json.dump(jobs, open(OUT + '/labels/jobs.json', 'w'))
subprocess.run(['node', HERE + '/labels.js', OUT + '/labels/jobs.json'], check=True)
def build(r):
    inp, f, k = [], [], 0
    for a, b, tx, shots, o in r['tl']:
        for s in shots:
            if 'ph' in s:
                inp += ['-loop', '1', '-framerate', '30', '-t', str(s['n'] / 30 + .1), '-i', f"{PH}/{s['ph']}.jpg"]
                f.append(f"[{k}:v]crop=iw*{s['w']}:iw*{s['w']}*16/9:iw*{s['x']}:ih*{s['y']},scale=1080:1920:flags=lanczos:out_color_matrix=bt709:out_range=tv,setsar=1,format=yuv420p,trim=end_frame={s['n']},setpts=N/30/TB[v{k}]")
            else:
                inp += ['-ss', f"{s['t']:.3f}", '-t', f"{s['d'] * s['v'] + .3:.3f}", '-i', f"{M}/{s['clip']}.mp4"]
                w = f"ih*{s['s']}*9/16" if s['clip'] in LAND else f"iw*{s['s']}"
                f.append(f"[{k}:v]crop={w}:ih*{s['s']}:iw*{s['x']}:ih*{s['y']},scale=1080:1920:flags=lanczos,setsar=1,setpts=(PTS-STARTPTS)/{s['v']},fps=30,tpad=stop_mode=clone:stop_duration=1,format=yuv420p,trim=end_frame={s['n']},setpts=N/30/TB[v{k}]")
            k += 1
    f.append(''.join(f'[v{i}]' for i in range(k)) + f'concat=n={k}:v=1:a=0[b0]')
    for i, (a, b, *_) in enumerate(r['tl']):
        inp += ['-i', f"{OUT}/labels/{r['id']}_{i}.png"]
        f.append(f"[b{i}][{k + i}:v]overlay=0:0:enable='between(n,{a},{b - 1})'[b{i + 1}]")
    e = len(r['tl']); last = f'[b{e}]'
    if fast: f.append(f'{last}scale=360:640[o]'); last = '[o]'
    inp += ['-f', 'lavfi', '-i', 'anullsrc=r=44100:cl=stereo']
    q = ['-preset', 'ultrafast', '-crf', '30'] if fast else ['-preset', 'veryfast', '-crf', '20', '-maxrate', '14M', '-bufsize', '20M']
    out = f"{OUT}/{'fast/' if fast else ''}{r['id']}.mp4"; os.makedirs(os.path.dirname(out), exist_ok=True)
    p = subprocess.run(['ffmpeg', '-v', 'error', '-y', *inp, '-filter_complex', ';'.join(f), '-map', last, '-map', f'{k + e}:a', '-frames:v', str(r['n']), '-t', f"{r['n'] / 30:.4f}",
        '-c:v', 'libx264', '-threads', '1', *q, '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '64k', '-movflags', '+faststart', out], capture_output=True, text=True)
    return f"{r['id']} {r['n'] / 30:.1f}s {p.stderr[-400:]}"
with cf.ThreadPoolExecutor(4) as ex:
    for m in ex.map(build, todo): print(m, flush=True)
