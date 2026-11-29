#!/usr/bin/env python3
"""
Synthesizes the 30s Google Calendar + Nayaab soundtrack reading src/calendarTimelineData.json:
- 0-10s: Dull calendar clicks + soft drag/drop taps
- 10-15s (frames 300..450): TOTAL SILENCE during Month 6 delete + empty "Add title" hesitation
- 15-21s: Soft UI taps -> brief quiet look back at Calendar
- 21-30s: Warm acceptance chime + detuned warm Rhodes/electric-piano chords + faint cafe warmth
"""
import json
import os
import subprocess
import wave
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
with open(os.path.join(ROOT, "src", "calendarTimelineData.json"), "r") as f:
    TL = json.load(f)

SR = 44100
FPS = TL["fps"]
TOTAL_FRAMES = TL["totalFrames"]
DURATION = TOTAL_FRAMES / FPS
N_SAMPLES = int(DURATION * SR)

rng = np.random.default_rng(204)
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
    mask = np.zeros_like(freqs)
    mask[(freqs >= lo_hz) & (freqs <= hi_hz)] = 1.0
    lo_edge = (freqs >= lo_hz * 0.6) & (freqs < lo_hz)
    mask[lo_edge] = 0.5 * (1 - np.cos(np.pi * (freqs[lo_edge] - lo_hz * 0.6) / (lo_hz * 0.4 + 1e-6)))
    hi_edge = (freqs > hi_hz) & (freqs <= hi_hz * 1.45)
    mask[hi_edge] = 0.5 * (1 + np.cos(np.pi * (freqs[hi_edge] - hi_hz) / (hi_hz * 0.45 + 1e-6)))
    out = np.fft.irfft(spec * mask, n=n)
    mx = np.max(np.abs(out))
    return out / mx if mx > 1e-9 else out


def synth_dull_calendar_click() -> tuple[np.ndarray, np.ndarray]:
    dur = 0.038
    n = int(dur * SR)
    t = np.arange(n) / SR
    body = bandpass_noise(n, 180.0, 500.0) * (1 - np.exp(-t * 2200.0)) * np.exp(-t * 170.0)
    tick = bandpass_noise(n, 900.0, 1750.0) * (1 - np.exp(-t * 3000.0)) * np.exp(-t * 330.0)
    mono = body * 0.72 + tick * 0.28
    return mono * 0.5, mono * 0.5


def synth_soft_tap() -> tuple[np.ndarray, np.ndarray]:
    dur = 0.024
    n = int(dur * SR)
    t = np.arange(n) / SR
    n1 = bandpass_noise(n, 1500.0, 3200.0) * (1 - np.exp(-t * 2600.0)) * np.exp(-t * 420.0)
    n2 = bandpass_noise(n, 160.0, 420.0) * (1 - np.exp(-t * 1600.0)) * np.exp(-t * 210.0)
    mono = n1 * 0.45 + n2 * 0.55
    return mono * 0.48, mono * 0.52


def synth_accept_chime() -> tuple[np.ndarray, np.ndarray]:
    dur = 0.9
    t = np.arange(int(dur * SR)) / SR
    e1 = (1 - np.exp(-t * 190)) * np.exp(-t * 5.2)
    s1 = np.sin(2 * np.pi * 659.25 * t) * e1 * 0.55
    delay = int(0.085 * SR)
    s2 = np.zeros_like(t)
    if delay < len(t):
        t2 = t[: len(t) - delay]
        e2 = (1 - np.exp(-t2 * 190)) * np.exp(-t2 * 4.4)
        s2[delay:] = np.sin(2 * np.pi * 880.0 * t2) * e2 * 0.62
    mono = s1 + s2
    return mono * 0.46, mono * 0.54


def synth_warm_rhodes(midi: int, dur: float = 2.6, vel: float = 0.6) -> tuple[np.ndarray, np.ndarray]:
    """Warm detuned electric-piano / Rhodes tone with gentle bell tine & stereo chorus."""
    f = 440.0 * (2.0 ** ((midi - 69) / 12.0))
    t = np.arange(int(dur * SR)) / SR
    attack = 1.0 - np.exp(-t * 75.0)
    decay = np.exp(-t * 1.15)
    # Slight stereo detune (±0.35 Hz) gives rich analog warmth
    l_wave = (
        np.sin(2 * np.pi * (f - 0.35) * t) * 0.75
        + np.sin(2 * np.pi * (f * 2.0 - 0.5) * t) * 0.16 * np.exp(-t * 2.4)
        + np.sin(2 * np.pi * f * 4.0 * t) * 0.05 * np.exp(-t * 14.0)  # gentle tine transient
    ) * attack * decay * vel
    r_wave = (
        np.sin(2 * np.pi * (f + 0.35) * t) * 0.75
        + np.sin(2 * np.pi * (f * 2.0 + 0.5) * t) * 0.16 * np.exp(-t * 2.4)
        + np.sin(2 * np.pi * f * 4.0 * t) * 0.05 * np.exp(-t * 14.0)
    ) * attack * decay * vel
    return l_wave, r_wave


def synth_cafe_ambience(dur_sec: float) -> tuple[np.ndarray, np.ndarray]:
    n = int(dur_sec * SR)
    t = np.arange(n) / SR
    murmur_l = bandpass_noise(n, 260.0, 1100.0)
    murmur_r = bandpass_noise(n, 280.0, 1150.0)
    lfo_l = 0.65 + 0.35 * np.sin(2 * np.pi * 0.8 * t + 0.3) * np.sin(2 * np.pi * 1.9 * t)
    lfo_r = 0.65 + 0.35 * np.sin(2 * np.pi * 1.05 * t + 1.1) * np.sin(2 * np.pi * 1.6 * t)
    room_l = murmur_l * np.abs(lfo_l) * 0.32
    room_r = murmur_r * np.abs(lfo_r) * 0.32

    for clink_t, f_clink, pan in [(1.4, 2850.0, 0.35), (3.1, 3300.0, 0.65)]:
        c_idx = int(clink_t * SR)
        c_len = int(0.16 * SR)
        if c_idx + c_len < n:
            tc = np.arange(c_len) / SR
            clink = (
                np.sin(2 * np.pi * f_clink * tc) * 0.6
                + np.sin(2 * np.pi * f_clink * 1.41 * tc) * 0.35
            ) * (1 - np.exp(-tc * 1200.0)) * np.exp(-tc * 30.0) * 0.25
            room_l[c_idx : c_idx + c_len] += clink * (1 - pan)
            room_r[c_idx : c_idx + c_len] += clink * pan

    fade_in = int(0.8 * SR)
    fade_out = int(1.0 * SR)
    env = np.ones(n)
    env[:fade_in] = np.linspace(0.0, 1.0, fade_in)
    env[-fade_out:] = np.linspace(1.0, 0.0, fade_out)
    return room_l * env, room_r * env


sil_s = TL["silenceStartFrame"]
sil_e = TL["silenceEndFrame"]

for df in TL["dullClickFrames"]:
    if not (sil_s <= df < sil_e):
        cl, cr = synth_dull_calendar_click()
        add_to_bus(sfx_l, sfx_r, df / FPS, cl, cr, gain=0.35)

for tf in TL["softTapFrames"]:
    # Keep Month 6 silence completely pure (300..449)!
    if not (sil_s <= tf < sil_e):
        tl, tr = synth_soft_tap()
        add_to_bus(sfx_l, sfx_r, tf / FPS, tl, tr, gain=0.22)

# Acceptance chime at 21.0s (frame 630)
chl, chr_ = synth_accept_chime()
add_to_bus(music_l, music_r, TL["acceptChimeFrame"] / FPS, chl, chr_, gain=0.16)

# Warm Rhodes chords entering at 21.0s -> 29.8s
chords = [
    [48, 60, 64, 67, 71],  # Cmaj7
    [43, 55, 59, 62, 67],  # G6
    [45, 57, 60, 64, 67],  # Am7
    [41, 53, 57, 60, 64],  # Fmaj7
]
t_cur = TL["musicStartFrame"] / FPS
chord_idx = 0
while t_cur < 27.1:
    chord = chords[chord_idx % len(chords)]
    for off, p_idx in zip([0.0, 0.25, 0.55, 0.90, 1.30], [0, 1, 2, 3, 4]):
        nt = t_cur + off
        if nt >= 27.2:
            break
        pl, pr = synth_warm_rhodes(chord[p_idx], dur=2.5, vel=0.36 if p_idx == 0 else 0.27)
        add_to_bus(music_l, music_r, nt, pl, pr, gain=0.55)
    t_cur += 1.75
    chord_idx += 1

# Warm resolving Cmaj9 chord on the dark end card (27.3s)
for i, midi in enumerate([48, 55, 60, 64, 67, 74]):
    pl, pr = synth_warm_rhodes(midi, dur=2.8, vel=0.35)
    add_to_bus(music_l, music_r, 27.25 + i * 0.045, pl, pr, gain=0.58)

# Faint cafe ambience (23.0s - 28.5s)
cafe_start = TL["cafeStartFrame"] / FPS
cafe_dur = (TL["cafeEndFrame"] - TL["cafeStartFrame"]) / FPS
cfl, cfr = synth_cafe_ambience(cafe_dur)
add_to_bus(sfx_l, sfx_r, cafe_start, cfl, cfr, gain=0.14)

fade_len = int(0.8 * SR)
fade_curve = np.linspace(1.0, 0.0, fade_len)
music_l[-fade_len:] *= fade_curve
music_r[-fade_len:] *= fade_curve
sfx_l[-fade_len:] *= fade_curve
sfx_r[-fade_len:] *= fade_curve


def write_wav(path: str, l_arr: np.ndarray, r_arr: np.ndarray):
    inter = np.empty(N_SAMPLES * 2, dtype=np.int16)
    inter[0::2] = np.clip(l_arr * 32767.0, -32767, 32767).astype(np.int16)
    inter[1::2] = np.clip(r_arr * 32767.0, -32767, 32767).astype(np.int16)
    with wave.open(path, "w") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(inter.tobytes())


sfx_wav = os.path.join(ROOT, "public", "audio", "cal_sfx.wav")
music_wav = os.path.join(ROOT, "public", "audio", "cal_music.wav")
master_wav = os.path.join(ROOT, "public", "audio", "calendar_master.wav")

write_wav(sfx_wav, sfx_l, sfx_r)
write_wav(music_wav, music_l, music_r)

cmd = [
    "ffmpeg",
    "-y",
    "-i",
    sfx_wav,
    "-i",
    music_wav,
    "-filter_complex",
    "[0:a]lowpass=f=6000,volume=1.0[sfx];"
    "[1:a]aecho=0.8:0.88:45|70:0.22|0.14,lowpass=f=8500,volume=1.15[mus];"
    "[sfx][mus]amix=inputs=2:duration=longest:normalize=0,volume=5.0dB,alimiter=limit=0.65:level=disabled[out]",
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
print(f"Generated upgraded calendar audio: {master_wav}")
