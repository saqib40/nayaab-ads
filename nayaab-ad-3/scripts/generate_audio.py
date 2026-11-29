#!/usr/bin/env python3
"""
Synthesizes a warm, natural Parisian-Love-style soundtrack + soft tactile laptop SFX
for the Nayaab Remotion ad, reading src/timelineData.json directly.

Key design rules:
- Dry SFX bus (no metallic echo on keystrokes or mouse clicks!)
- Zero pitched sine bleeps in keystrokes: shaped filtered noise bursts (~18ms)
- Warm reverb bus ONLY on felt piano & chimes
- Balanced levels matching Parisian Love (-34dB typing / -18dB peak)
"""
import json
import os
import subprocess
import wave
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
with open(os.path.join(ROOT, "src", "timelineData.json"), "r") as f:
    TL = json.load(f)

SR = 44100
FPS = TL["fps"]
TOTAL_FRAMES = TL["totalFrames"]
DURATION = TOTAL_FRAMES / FPS
N_SAMPLES = int(DURATION * SR)

rng = np.random.default_rng(42)

sfx_l = np.zeros(N_SAMPLES, dtype=np.float64)
sfx_r = np.zeros(N_SAMPLES, dtype=np.float64)
music_l = np.zeros(N_SAMPLES, dtype=np.float64)
music_r = np.zeros(N_SAMPLES, dtype=np.float64)


def add_to_bus(bus_l: np.ndarray, bus_r: np.ndarray, start_sec: float, sig_l: np.ndarray, sig_r: np.ndarray, gain: float = 1.0):
    idx = int(start_sec * SR)
    if idx >= N_SAMPLES or idx + len(sig_l) <= 0:
        return
    src_start = max(0, -idx)
    dst_start = max(0, idx)
    length = min(len(sig_l) - src_start, N_SAMPLES - dst_start)
    if length <= 0:
        return
    bus_l[dst_start : dst_start + length] += sig_l[src_start : src_start + length] * gain
    bus_r[dst_start : dst_start + length] += sig_r[src_start : src_start + length] * gain


def bandpass_noise(n: int, lo_hz: float, hi_hz: float) -> np.ndarray:
    noise = rng.normal(0.0, 1.0, n)
    spec = np.fft.rfft(noise)
    freqs = np.fft.rfftfreq(n, 1.0 / SR)
    # Smooth cosine-tapered band mask to avoid ringing
    mask = np.zeros_like(freqs)
    in_band = (freqs >= lo_hz) & (freqs <= hi_hz)
    mask[in_band] = 1.0
    # Smooth edges
    lo_edge = (freqs >= lo_hz * 0.65) & (freqs < lo_hz)
    mask[lo_edge] = 0.5 * (1 - np.cos(np.pi * (freqs[lo_edge] - lo_hz * 0.65) / (lo_hz * 0.35 + 1e-6)))
    hi_edge = (freqs > hi_hz) & (freqs <= hi_hz * 1.45)
    mask[hi_edge] = 0.5 * (1 + np.cos(np.pi * (freqs[hi_edge] - hi_hz) / (hi_hz * 0.45 + 1e-6)))
    out = np.fft.irfft(spec * mask, n=n)
    mx = np.max(np.abs(out))
    return out / mx if mx > 1e-9 else out


def synth_laptop_keystroke(is_backspace: bool = False) -> tuple[np.ndarray, np.ndarray]:
    """Soft scissor-switch / MacBook keystroke: ultra-short damped noise, zero tonal ping."""
    dur = 0.028
    n = int(dur * SR)
    t = np.arange(n) / SR

    # 1. Soft plastic keycap contact transient (~3-6ms)
    center_hi = rng.uniform(2200, 3400) if not is_backspace else rng.uniform(1600, 2300)
    tick_noise = bandpass_noise(n, center_hi * 0.65, center_hi * 1.45)
    tick_env = (1.0 - np.exp(-t * 2400.0)) * np.exp(-t * 360.0)

    # 2. Muffled chassis thud (~14ms, warm low-mid noise)
    thud_noise = bandpass_noise(n, 140.0, 420.0)
    thud_env = (1.0 - np.exp(-t * 1400.0)) * np.exp(-t * 170.0)

    # 3. Subtle key release micro-tick 11ms later
    rel_delay = int(0.011 * SR)
    rel_env = np.zeros(n)
    if rel_delay < n:
        tr = t[: n - rel_delay]
        rel_env[rel_delay:] = (1.0 - np.exp(-tr * 2200.0)) * np.exp(-tr * 450.0) * 0.25
    rel_noise = bandpass_noise(n, 2800.0, 4800.0)

    mono = (
        tick_noise * tick_env * 0.48
        + thud_noise * thud_env * 0.52
        + rel_noise * rel_env * 0.35
    ) * rng.uniform(0.75, 1.0)

    pan = rng.uniform(0.46, 0.54)
    return mono * (1.0 - pan), mono * pan


def synth_mouse_click() -> tuple[np.ndarray, np.ndarray]:
    """Crisp, subtle trackpad/mouse micro-switch click (no sine ping)."""
    dur = 0.036
    n = int(dur * SR)
    t = np.arange(n) / SR

    down_noise = bandpass_noise(n, 1800.0, 4600.0)
    down_env = (1.0 - np.exp(-t * 3200.0)) * np.exp(-t * 480.0)

    body_noise = bandpass_noise(n, 220.0, 680.0)
    body_env = (1.0 - np.exp(-t * 1800.0)) * np.exp(-t * 240.0)

    # Subtle release 20ms later
    rel_idx = int(0.020 * SR)
    rel_env = np.zeros(n)
    if rel_idx < n:
        tr = t[: n - rel_idx]
        rel_env[rel_idx:] = (1.0 - np.exp(-tr * 3000.0)) * np.exp(-tr * 520.0) * 0.42

    mono = down_noise * (down_env + rel_env) * 0.55 + body_noise * body_env * 0.45
    return mono * 0.5, mono * 0.5


def synth_chime(freq: float = 880.0, dur: float = 0.7) -> tuple[np.ndarray, np.ndarray]:
    t = np.arange(int(dur * SR)) / SR
    env = (1 - np.exp(-t * 180)) * np.exp(-t * 5.8)
    sig = (
        np.sin(2 * np.pi * freq * t) * 0.72
        + np.sin(2 * np.pi * freq * 2.0 * t) * 0.14 * np.exp(-t * 9.0)
    ) * env
    return sig * 0.46, sig * 0.54


def synth_felt_piano(midi: int, dur: float = 2.6, vel: float = 0.7) -> tuple[np.ndarray, np.ndarray]:
    freq = 440.0 * (2.0 ** ((midi - 69) / 12.0))
    t = np.arange(int(dur * SR)) / SR
    attack = 1.0 - np.exp(-t * 50.0)
    decay = np.exp(-t * 1.45)
    sig = (
        np.sin(2 * np.pi * freq * t) * 0.74
        + np.sin(2 * np.pi * freq * 2.0 * t) * 0.20 * np.exp(-t * 2.2)
        + np.sin(2 * np.pi * freq * 3.0 * t) * 0.06 * np.exp(-t * 3.5)
    ) * attack * decay * vel
    pan = np.clip(0.5 + (midi - 60) * 0.012, 0.30, 0.70)
    return sig * (1.0 - pan), sig * pan


# 1. Dry, subtle laptop keystrokes locked to Typewriter frames (gentle human micro-timing)
for seg in TL["typingEvents"]:
    f_start = seg["startFrame"]
    f_end = seg["endFrame"]
    n_chars = len(seg["text"])
    is_bs = seg["mode"] == "backspace"
    for i in range(n_chars):
        char_frame = f_start + (i / max(1, n_chars)) * (f_end - f_start)
        jitter = rng.uniform(-0.008, 0.008)
        kl, kr = synth_laptop_keystroke(is_backspace=is_bs)
        # Gentle -20dB level so typing feels intimate & tactile, never loud
        add_to_bus(sfx_l, sfx_r, max(0.0, char_frame / FPS + jitter), kl, kr, gain=0.22 if not is_bs else 0.18)

# 2. Dry mouse clicks
for cf in TL["clickFrames"]:
    cl, cr = synth_mouse_click()
    add_to_bus(sfx_l, sfx_r, cf / FPS, cl, cr, gain=0.28)

# 3. Subtle notification chimes (into music/reverb bus)
chime_pitches = [783.99, 880.0, 987.77, 1046.5, 1174.66, 1318.5, 1046.5]
for idx, chf in enumerate(TL["chimeFrames"]):
    pitch = chime_pitches[idx % len(chime_pitches)]
    chl, chr_ = synth_chime(freq=pitch, dur=0.75)
    add_to_bus(music_l, music_r, chf / FPS, chl, chr_, gain=0.11)

# 4. Warm felt piano progression (into music/reverb bus)
sparse_notes = [
    (0.4, 60, 1.8, 0.24),
    (3.2, 64, 2.0, 0.26),
    (7.1, 62, 1.9, 0.25),
    (9.4, 60, 1.6, 0.21),
]
for sec, midi, dur, vel in sparse_notes:
    pl, pr = synth_felt_piano(midi, dur=dur, vel=vel)
    add_to_bus(music_l, music_r, sec, pl, pr, gain=0.45)

chords = [
    [48, 60, 64, 67, 71],  # Cmaj7
    [45, 57, 60, 64, 67],  # Am7
    [41, 53, 57, 60, 64],  # Fmaj7
    [43, 55, 59, 62, 67],  # G6
]

t_cur = 11.0
chord_idx = 0
while t_cur < 40.5:
    chord = chords[chord_idx % len(chords)]
    is_hesitation = 30.0 <= t_cur <= 33.2
    base_vel = 0.21 if is_hesitation else 0.35
    offsets = [0.0, 0.35, 0.7, 1.05, 1.45, 1.75]
    pattern = [0, 2, 3, 4, 3, 2]
    for off, p_idx in zip(offsets, pattern):
        nt = t_cur + off
        if nt >= 40.7:
            break
        midi = chord[p_idx]
        pl, pr = synth_felt_piano(midi, dur=2.4, vel=base_vel * (1.1 if p_idx == 0 else 0.85))
        add_to_bus(music_l, music_r, nt, pl, pr, gain=0.52)
    t_cur += 2.0
    chord_idx += 1

# Signature Silence Drop from 41.0s to 47.2s -> no piano!

# Resolving End Card Chord at 47.2s (frame 1416)
for i, midi in enumerate([48, 55, 60, 64, 67, 74]):
    pl, pr = synth_felt_piano(midi, dur=4.2, vel=0.35)
    add_to_bus(music_l, music_r, 47.2 + i * 0.045, pl, pr, gain=0.56)

# Soft fade out at 50.8s -> 52.0s
fade_len = int(1.2 * SR)
fade_curve = np.linspace(1.0, 0.0, fade_len)
music_l[-fade_len:] *= fade_curve
music_r[-fade_len:] *= fade_curve


def write_wav(path: str, l_arr: np.ndarray, r_arr: np.ndarray):
    inter = np.empty(N_SAMPLES * 2, dtype=np.int16)
    inter[0::2] = np.clip(l_arr * 32767.0, -32767, 32767).astype(np.int16)
    inter[1::2] = np.clip(r_arr * 32767.0, -32767, 32767).astype(np.int16)
    with wave.open(path, "w") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(inter.tobytes())


sfx_wav = os.path.join(ROOT, "public", "audio", "sfx_bus.wav")
music_wav = os.path.join(ROOT, "public", "audio", "music_bus.wav")
master_wav = os.path.join(ROOT, "public", "audio", "master.wav")

write_wav(sfx_wav, sfx_l, sfx_r)
write_wav(music_wav, music_l, music_r)

# Apply warm room reverb ONLY to the music/chimes bus, keep SFX dry & warm-filtered, then mix cleanly without loudnorm pumping!
cmd = [
    "ffmpeg",
    "-y",
    "-i",
    sfx_wav,
    "-i",
    music_wav,
    "-filter_complex",
    "[0:a]lowpass=f=6500,volume=1.0[sfx];"
    "[1:a]aecho=0.8:0.88:40|65:0.20|0.12,lowpass=f=9500,volume=1.15[mus];"
    "[sfx][mus]amix=inputs=2:duration=longest:normalize=0,volume=5.5dB,alimiter=limit=0.65:level=disabled[out]",
    "-map",
    "[out]",
    "-ar",
    "44100",
    "-ac",
    "2",
    master_wav,
]
subprocess.run(cmd, check=True)
os.remove(sfx_wav)
os.remove(music_wav)
print(f"Generated natural mastered audio: {master_wav}")
