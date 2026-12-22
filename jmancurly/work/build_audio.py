import os
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

SR = 48000
DUR = 71.0
N = int(SR * DUR)

def lowpass(x, fc, order=3):
    sos = butter(order, fc, btype="low", fs=SR, output="sos")
    return sosfilt(sos, x)

def highpass(x, fc, order=3):
    sos = butter(order, fc, btype="high", fs=SR, output="sos")
    return sosfilt(sos, x)

def add(buf, start_s, sig, gain=1.0, pan=0.0):
    i0 = int(start_s * SR)
    if i0 < 0:
        sig = sig[-i0:]
        i0 = 0
    if i0 >= buf.shape[0]:
        return
    n = min(len(sig), buf.shape[0] - i0)
    l = gain * np.cos((pan + 1) * np.pi / 4)
    r = gain * np.sin((pan + 1) * np.pi / 4)
    if sig.ndim == 1:
        buf[i0:i0+n, 0] += sig[:n] * l
        buf[i0:i0+n, 1] += sig[:n] * r
    else:
        buf[i0:i0+n] += sig[:n] * gain

def sub_hit(dur=0.9, f0=110.0, f1=34.0):
    t = np.linspace(0, dur, int(SR*dur), endpoint=False)
    freq = f1 + (f0 - f1) * np.exp(-t * 9.5)
    phase = 2 * np.pi * np.cumsum(freq) / SR
    body = np.sin(phase) * np.exp(-t * 4.0)
    # tiny crisp transient click
    rng = np.random.default_rng(7)
    noise = lowpass(rng.standard_normal(len(t)), 1400) * np.exp(-t * 28.0) * 0.25
    return np.tanh((body + noise) * 1.4) * 0.75

def riser(dur=2.4):
    t = np.linspace(0, dur, int(SR*dur), endpoint=False)
    env = (t / dur) ** 2.2
    rng = np.random.default_rng(42)
    nz = rng.standard_normal(len(t))
    # sweeping tone + filtered noise
    f = 90.0 * (6.0 ** (t / dur))
    ph = 2 * np.pi * np.cumsum(f) / SR
    tone = (np.sin(ph) + 0.35 * np.sin(2 * ph)) * 0.35
    shimmer = highpass(lowpass(nz, 4200), 500) * 0.35
    cut = np.ones_like(t)
    cut[-int(0.03*SR):] = np.linspace(1, 0, int(0.03*SR))
    return (tone + shimmer) * env * cut * 0.6

def whoosh(dur=0.35):
    t = np.linspace(0, dur, int(SR*dur), endpoint=False)
    rng = np.random.default_rng(13)
    nz = rng.standard_normal(len(t))
    env = np.sin(np.pi * t / dur) ** 1.6
    # simple band shaping
    s = highpass(lowpass(nz, 2200), 220)
    return s * env * 0.45

def ui_pop(f=680.0, dur=0.11):
    t = np.linspace(0, dur, int(SR*dur), endpoint=False)
    freq = f * (1.0 + 0.35 * np.exp(-t * 35))
    ph = 2 * np.pi * np.cumsum(freq) / SR
    return np.sin(ph) * np.exp(-t * 28.0) * 0.32

def tick(f=1450.0, dur=0.045):
    t = np.linspace(0, dur, int(SR*dur), endpoint=False)
    env = np.exp(-t * 95.0)
    return (np.sin(2*np.pi*f*t) + 0.4*np.sin(2*np.pi*f*2.3*t)) * env * 0.25

def dark_drone_chord(t, root=55.0):
    # eerie suspended fifth + detuned octave, classic liminal Backrooms synth pad
    freqs = [root, root*1.004, root*1.498, root*2.002, root*2.996*0.5]
    sig = np.zeros_like(t)
    for i, f in enumerate(freqs):
        w = 0.28 / (1 + i*0.25)
        sig += w * np.sin(2*np.pi*f*t + i*0.7)
    # subtle slow LFO breathing
    lfo = 0.72 + 0.28 * np.sin(2*np.pi*0.18*t)
    return sig * lfo

def synth_pulse_note(f, dur=0.22):
    t = np.linspace(0, dur, int(SR*dur), endpoint=False)
    saw = 2*(t*f - np.floor(0.5 + t*f))
    body = 0.55*np.sin(2*np.pi*f*t) + 0.45*lowpass(saw, min(900, f*6))
    env = np.minimum(1.0, t / 0.008) * np.exp(-t * 9.5)
    return body * env

def main():
    os.makedirs("intro-video/public/audio", exist_ok=True)
    bed = np.zeros((N, 2), dtype=np.float32)
    t_all = np.linspace(0, DUR, N, endpoint=False)

    # 1. Atmospheric liminal pad across whole piece (ducked cleanly during VO & SILENCED for comedy beat!)
    pad = dark_drone_chord(t_all, root=55.0)  # A1
    pad_r = dark_drone_chord(t_all, root=55.25)
    bed[:, 0] += pad * 0.14
    bed[:, 1] += pad_r * 0.14

    # 2. Driving 110 BPM pulse (beat = 0.54545s) — enters strong at 0:03, softer under rules, drops COMPLETELY at shotgun joke (41.0-46.8s), builds hard into Round 1 (48.0-68.0s)
    beat = 60.0 / 110.0
    bass_notes = [55.0, 55.0, 65.41, 55.0, 49.0, 49.0, 55.0, 58.27]  # A1, C2, G1, A1, Bb1 (tense!)
    for bi in range(int(DUR / (beat/2))):
        ts = bi * (beat / 2)
        if 43.0 <= ts <= 49.3:
            continue  # EARNED SILENCE for sniper-shotgun deadpan joke!
        # dynamic gain envelope per act
        if ts < 3.0:
            g = 0.22 if bi % 2 == 0 else 0.08
        elif ts < 7.2:
            g = 0.30 if bi % 2 == 0 else 0.15  # high energy coming-up montage
        elif ts < 29.0:
            g = 0.13 if bi % 2 == 0 else 0.05  # restrained bed under Jman's rule VO
        elif ts < 43.0:
            g = 0.21 if bi % 2 == 0 else 0.10  # lively cast/stakes build
        elif ts < 53.35:
            g = 0.24 if bi % 2 == 0 else 0.11  # launch into Round 1
        elif ts < 68.0:
            g = 0.28 if bi % 2 == 0 else 0.14  # intense maze tension
        else:
            g = 0.14 * max(0.0, 1.0 - (ts - 68.0) / 3.0)
        f = bass_notes[(bi // 4) % len(bass_notes)]
        note = synth_pulse_note(f, dur=0.23)
        pan = -0.15 if bi % 2 == 0 else 0.15
        add(bed, ts, note, gain=g, pan=pan)

    # Light rhythmic hi-tick texture in action acts (0:03-0:07.2, 0:26.8-0:40.8, 0:50.5-1:05.5)
    rng = np.random.default_rng(101)
    for bi in range(int(DUR / (beat/2))):
        ts = bi * (beat / 2)
        active = (3.0 <= ts < 7.2) or (29.0 <= ts < 43.0) or (53.35 <= ts < 68.0)
        if not active:
            continue
        dur_h = 0.045
        th = np.linspace(0, dur_h, int(SR*dur_h), endpoint=False)
        hat = highpass(rng.standard_normal(len(th)), 6500) * np.exp(-th * 80) * (0.055 if bi % 2 == 1 else 0.03)
        add(bed, ts, hat, gain=1.0, pan=0.2 if bi%2==0 else -0.2)

    # 3. Master volume automation: silence drop on shotgun joke + smooth end fade
    env = np.ones(N, dtype=np.float32)
    # quick dip before 43.0s -> silence until 49.1s
    d0, d1, d2, d3 = int(42.9*SR), int(43.25*SR), int(49.1*SR), int(49.6*SR)
    env[d0:d1] = np.linspace(1.0, 0.0, d1-d0)
    env[d1:d2] = 0.0
    env[d2:d3] = np.linspace(0.0, 1.0, d3-d2)
    # clean tail fade 68.8 -> 71.0
    f0 = int(68.8*SR)
    env[f0:] *= np.linspace(1.0, 0.0, N - f0)
    bed *= env[:, None]

    # 4. Separate SFX stem (sub-hits, risers, whooshes, rule pops, timer ticks)
    sfx = np.zeros((N, 2), dtype=np.float32)
    # Hook hits (0.0s giant Clark, 2.0s head grab!)
    add(sfx, 0.00, sub_hit(1.1, 105, 32), gain=0.85)
    add(sfx, 1.95, sub_hit(0.75, 130, 36), gain=0.72)
    # Coming up flash cuts (3.4, 4.7, 5.95, 7.2)
    for ts in (3.40, 4.70, 5.95):
        add(sfx, ts - 0.14, whoosh(0.32), gain=0.55)
    add(sfx, 7.15, sub_hit(0.8, 95, 34), gain=0.60)
    # Rule card clean UI pops
    for ts, fq in [(7.35, 520), (11.95, 620), (17.90, 700), (23.25, 780), (37.10, 660)]:
        add(sfx, ts, ui_pop(fq), gain=0.45)
    # Player cast card slide clicks (29.0 -> 37.0)
    for i, ts in enumerate([29.1, 30.7, 32.3, 33.9, 35.5]):
        add(sfx, ts, ui_pop(540 + i*65, 0.08), gain=0.32, pan=-0.3 + i*0.15)
    # Riser into Round 1 Launch! (50.4 -> 53.35)
    add(sfx, 50.4, riser(2.95), gain=0.65)
    add(sfx, 53.35, sub_hit(1.0, 120, 33), gain=0.80)
    # Clock ticks during maze tension (54..67s, crisp subtle 1 Hz)
    for ts in range(54, 68):
        add(sfx, float(ts), tick(1500 if ts % 2 == 0 else 1200), gain=0.22, pan=0.35)
    # Final tension boom / cutoff at 68.0s
    add(sfx, 67.95, sub_hit(1.3, 98, 28), gain=0.78)

    # Save stems (peak-safe normalization)
    def save_wav(path, arr, peak_db=-3.0):
        pk = float(np.max(np.abs(arr)) + 1e-9)
        target = 10 ** (peak_db / 20.0)
        scaled = np.clip(arr * min(1.0, target / pk) if pk > target else arr, -0.99, 0.99)
        wavfile.write(path, SR, (scaled * 32767).astype(np.int16))
        print(f"Saved {path} (peak={20*np.log10(pk):.1f} dB -> {min(20*np.log10(pk), peak_db):.1f} dB)")

    save_wav("intro-video/public/audio/score_bed.wav", bed, peak_db=-9.0)
    save_wav("intro-video/public/audio/sfx_stem.wav", sfx, peak_db=-3.5)

if __name__ == "__main__":
    main()
