#!/usr/bin/env python3
"""
Builds a smooth 66.0s (1584 frames @ 24fps) master soundtrack:
  - 0.00s - 29.20s: Ref intro + stomp + brass drop ringing out cleanly (fade 28.05->29.20)
  - 28.40s - 35.45s: Clean, warm E-minor chord sustain (no distortion buzz) + 1.2s reverse-cymbal riser
                    leading seamlessly right onto the 35.45s downbeat
  - 35.45s - 65.74s: Single clean drop of the 100 BPM hip-hop groove through the end-card silence slam
"""
import os
import subprocess
import wave
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VIDEO = os.path.join(ROOT, "Viceland Montage [194580519].mp4")
OUT_WAV = os.path.join(ROOT, "public", "audio", "viceland_master.wav")
PAD_WAV = os.path.join(ROOT, "public", "audio", "_bridge_pad.wav")

SR = 44100
# 28.40s -> 35.45s = 7.05s (with 0.80s acrossfade at start -> starts after 28.40s, ends right at 35.45s)
PAD_DUR = 7.05
N = int(round(PAD_DUR * SR))
t = np.arange(N) / SR

# Pure, warm E-minor chord (E2=82.41, B2=123.47, E3=164.81, G3=196.00, B3=246.94) — zero distortion buzz
pad_l = (
    np.sin(2 * np.pi * 82.41 * t) * 0.28
    + np.sin(2 * np.pi * 123.47 * t) * 0.20
    + np.sin(2 * np.pi * 164.81 * t + 0.04 * np.sin(2 * np.pi * 0.6 * t)) * 0.16
    + np.sin(2 * np.pi * 196.00 * t) * 0.11
    + np.sin(2 * np.pi * 246.94 * t) * 0.07
)
pad_r = (
    np.sin(2 * np.pi * 82.41 * t) * 0.28
    + np.sin(2 * np.pi * 123.60 * t) * 0.20
    + np.sin(2 * np.pi * 165.10 * t + 0.04 * np.cos(2 * np.pi * 0.6 * t)) * 0.16
    + np.sin(2 * np.pi * 196.00 * t) * 0.11
    + np.sin(2 * np.pi * 246.94 * t) * 0.07
)

# Smooth fade in/out + 0.25s silence breath right before 35.45s drop, preceded by a 1.15s air riser
rng = np.random.default_rng(77)
white_noise = rng.normal(0.0, 1.0, N)
spec = np.fft.rfft(white_noise)
freqs = np.fft.rfftfreq(N, 1.0 / SR)
bp = np.where((freqs >= 700.0) & (freqs <= 4200.0), 1.0, 0.0)
riser_noise = np.fft.irfft(spec * bp, n=N)
riser_noise = riser_noise / (np.max(np.abs(riser_noise)) + 1e-9)

riser_start = PAD_DUR - 1.40
riser_end = PAD_DUR - 0.16
prog = np.clip((t - riser_start) / (riser_end - riser_start), 0.0, 1.0)
riser_env = np.where((t >= riser_start) & (t <= riser_end), prog ** 2.4, 0.0)

pad_env = np.clip(t / 0.85, 0.0, 1.0) * np.clip((PAD_DUR - 0.16 - t) / 0.12, 0.0, 1.0)
mix_l = pad_l * pad_env * 0.92 + riser_noise * riser_env * 0.44
mix_r = pad_r * pad_env * 0.92 + np.roll(riser_noise, 220) * riser_env * 0.44

interleaved = np.empty(N * 2, dtype=np.int16)
interleaved[0::2] = np.clip(mix_l * 32767.0, -32767, 32767).astype(np.int16)
interleaved[1::2] = np.clip(mix_r * 32767.0, -32767, 32767).astype(np.int16)
with wave.open(PAD_WAV, "wb") as wf:
    wf.setnchannels(2)
    wf.setsampwidth(2)
    wf.setframerate(SR)
    wf.writeframes(interleaved.tobytes())

# 29.20 + 7.05 - 0.80 = 35.45s exact downbeat!
fc = (
    "[0:a]aresample=44100,atrim=0.0:29.20,asetpts=PTS-STARTPTS,afade=t=out:st=28.05:d=1.15[a1];"
    "[1:a]aresample=44100,asetpts=PTS-STARTPTS[pad];"
    "[a1][pad]acrossfade=d=0.80:c1=tri:c2=tri[part1];"
    "[0:a]aresample=44100,atrim=105.60:115.20,asetpts=PTS-STARTPTS[b1];"
    "[0:a]aresample=44100,atrim=105.60:126.29,asetpts=PTS-STARTPTS[b2];"
    "aevalsrc=0:channel_layout=stereo:sample_rate=44100:d=0.26[tail];"
    "[part1][b1][b2][tail]concat=n=4:v=0:a=1[out]"
)

subprocess.run(
    ["ffmpeg", "-y", "-i", VIDEO, "-i", PAD_WAV, "-filter_complex", fc, "-map", "[out]", "-ar", "44100", OUT_WAV],
    check=True,
)
os.remove(PAD_WAV)
print(f"Wrote {OUT_WAV}")
