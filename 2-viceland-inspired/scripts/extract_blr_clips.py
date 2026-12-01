#!/usr/bin/env python3
"""
Extracts clean, text-free, muted 24fps H.264 clips from bangalore reels/
into public/clips/ for frame-exact Remotion <OffthreadVideo> playback.
"""
import os
import subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REELS = os.path.join(ROOT, "bangalore reels")
OUT_DIR = os.path.join(ROOT, "public", "clips")
os.makedirs(OUT_DIR, exist_ok=True)

RARE = os.path.join(REELS, "Video by _rareography [DeEwT79z_9p].mp4")
CTR = os.path.join(REELS, "Video by centraltiffinroom [DVkjw2fESlQ].mp4")
THOL = os.path.join(REELS, "Video by tholha.a [DX1r_9dyIY1].mp4")

# (out_name, src_path, start_s, dur_s, slowmo_factor)
CLIPS = [
    ("ctr_bus.mp4", CTR, 17.20, 1.80, 1.0),
    ("ctr_train.mp4", CTR, 24.15, 0.95, 1.4),         # ~1.33s smooth slow-mo
    ("rare_sunset_walk.mp4", RARE, 12.82, 1.30, 1.6), # ~2.08s smooth golden hour walk
    ("rare_opera.mp4", RARE, 4.28, 0.50, 1.6),        # ~0.80s Opera House
    ("rare_crew_steps.mp4", RARE, 7.40, 0.48, 1.0),
    ("rare_cafe_guy.mp4", RARE, 7.90, 0.50, 1.0),
    ("rare_musician.mp4", RARE, 9.75, 0.72, 1.0),
    ("rare_lanterns.mp4", RARE, 11.32, 0.46, 1.0),
    ("ctr_uncles.mp4", CTR, 8.55, 2.00, 1.0),
    ("ctr_kolam.mp4", CTR, 12.18, 1.48, 1.2),         # ~1.77s smooth kolam draw
    ("ctr_cricket.mp4", CTR, 20.85, 1.60, 1.0),
    ("ctr_coconut.mp4", CTR, 27.40, 1.88, 1.0),
    ("ctr_dosa_sizzle.mp4", CTR, 29.36, 4.50, 1.0),
    ("ctr_dosa_plated.mp4", CTR, 35.70, 2.80, 1.15),  # ~3.22s, ends well before CTR logo
    ("thol_yellow_fan.mp4", THOL, 8.12, 0.46, 1.0),
    ("thol_tabebuia.mp4", THOL, 9.56, 0.94, 1.3),     # ~1.22s golden blossoms
    ("thol_auto_drive.mp4", THOL, 12.85, 0.44, 1.0),
]

for name, src, ss, dur, slow in CLIPS:
    out_path = os.path.join(OUT_DIR, name)
    vf = f"setpts={slow}*PTS,fps=24,scale=1440:1080:force_original_aspect_ratio=increase,crop=1440:1080"
    subprocess.run(
        [
            "ffmpeg", "-y", "-ss", str(ss), "-t", str(dur), "-i", src,
            "-an", "-vf", vf,
            "-c:v", "libx264", "-preset", "fast", "-crf", "16",
            "-g", "12", "-pix_fmt", "yuv420p",
            out_path,
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
        check=True,
    )
    print(f"Extracted {name}")
print("All clips extracted cleanly.")
