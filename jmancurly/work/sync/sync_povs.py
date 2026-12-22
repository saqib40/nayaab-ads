import json
import os
import subprocess
import numpy as np
from scipy.signal import fftconvolve, butter, sosfilt

SR = 2000  # 2kHz mono is plenty for sub-10ms cross-correlation & tiny RAM

def load_audio(path, sr=SR):
    cmd = [
        "ffmpeg", "-v", "error", "-i", path,
        "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"
    ]
    raw = subprocess.check_output(cmd)
    return np.frombuffer(raw, dtype=np.float32)

def bandpass(x, sr=SR, low=250, high=900):
    sos = butter(4, [low, high], btype="band", fs=sr, output="sos")
    return sosfilt(sos, x).astype(np.float32)

def envelope(x, sr=SR, hop=100):
    # 50ms RMS envelope at 20Hz -> super robust against room reverb / acoustic delay
    n = (len(x) // hop) * hop
    x2 = x[:n].reshape(-1, hop)
    e = np.sqrt(np.mean(x2 * x2, axis=1) + 1e-12)
    e = np.log1p(e * 100.0)
    e -= np.mean(e)
    std = np.std(e)
    return (e / std if std > 1e-8 else e), sr / hop

def align_envelope(ref, target, sr=SR, hop=40):
    """Align target onto ref timeline.
    Returns (offset_seconds, z_score):
      target_time + offset_seconds == ref_time
      i.e., if offset > 0, target started AFTER ref started.
    """
    er, er_sr = envelope(ref, sr, hop)
    et, _ = envelope(target, sr, hop)
    # normalized cross-correlation via FFT
    cc = fftconvolve(er, et[::-1], mode="full")
    # lag index corresponds to (len(et) - 1) -> offset = 0
    best_idx = int(np.argmax(cc))
    lag_frames = best_idx - (len(et) - 1)
    offset_s = lag_frames / er_sr
    # compute robust z-score
    std = float(np.std(cc))
    med = float(np.median(cc))
    z = (float(cc[best_idx]) - med) / std if std > 1e-9 else 0.0
    return offset_s, z

def refine_waveform(ref, target, rough_offset_s, sr=SR, win_s=180.0, search_s=3.0):
    """Pick an active window in target, refine offset via bandpass waveform FFT."""
    # Find loudest 180s window in target (avoiding edges)
    win = int(win_s * sr)
    if len(target) <= win:
        t_start = 0
        t_seg = target
    else:
        step = int(30 * sr)
        best_e, t_start = -1.0, 0
        for s in range(int(60 * sr), len(target) - win, step):
            e = float(np.mean(target[s:s+win] ** 2))
            if e > best_e:
                best_e = e
                t_start = s
        t_seg = target[t_start:t_start + win]

    r_center = t_start + int(rough_offset_s * sr)
    pad = int(search_s * sr)
    r_start = max(0, r_center - pad)
    r_end = min(len(ref), r_center + win + pad)
    if r_end - r_start <= len(t_seg) // 2:
        return rough_offset_s, 0.0

    r_seg = ref[r_start:r_end]
    rb = bandpass(r_seg, sr)
    tb = bandpass(t_seg, sr)
    rb -= np.mean(rb)
    tb -= np.mean(tb)

    cc = fftconvolve(rb, tb[::-1], mode="full")
    best_idx = int(np.argmax(np.abs(cc)))
    lag = best_idx - (len(tb) - 1)
    # r_start + lag == t_start + refined_offset * sr
    refined_offset_s = (r_start + lag - t_start) / sr
    z = float(np.abs(cc[best_idx]) - np.median(np.abs(cc))) / (float(np.std(cc)) + 1e-9)
    return refined_offset_s, z

def multi_window_check(ref, target, offset_s, sr=SR, label=""):
    """Verify offset across 3 spaced windows to detect any clock drift."""
    checks = []
    dur_t = len(target) / sr
    for frac in (0.2, 0.5, 0.8):
        t0 = int(dur_t * frac * sr)
        win = int(min(90.0, dur_t * 0.15) * sr)
        if t0 + win > len(target):
            continue
        r0 = int((t0 / sr + offset_s - 2.0) * sr)
        r1 = int((t0 / sr + offset_s + win / sr + 2.0) * sr)
        if r0 < 0 or r1 > len(ref):
            continue
        er, er_sr = envelope(ref[r0:r1], sr, hop=20)
        et, _ = envelope(target[t0:t0+win], sr, hop=20)
        cc = fftconvolve(er, et[::-1], mode="full")
        idx = int(np.argmax(cc))
        lag = idx - (len(et) - 1)
        local_off = (r0 / sr) + (lag / er_sr) - (t0 / sr)
        z = float(cc[idx] - np.median(cc)) / (float(np.std(cc)) + 1e-9)
        checks.append({
            "at_target_s": round(t0 / sr, 1),
            "offset_s": round(local_off, 3),
            "drift_s": round(local_off - offset_s, 3),
            "z": round(z, 2)
        })
    return checks

def main():
    ref_path = "work/audio/jman_pov.mp3"
    print(f"Loading master reference: {ref_path}")
    ref = load_audio(ref_path)
    ref_dur = len(ref) / SR
    print(f"  duration = {ref_dur:.2f}s")

    targets = [
        ("jman_irl",   "work/audio/jman_irl.mp3",   "assets/jman's IRL.mov"),
        ("arckzy_pt1", "work/audio/arckzy_pt1.mp3", "assets/arckzy footage pt1.mp4"),
        ("arckzy_pt2", "work/audio/arckzy_pt2.mp3", "assets/arckzy footage pt 2.mp4"),
        ("arckzy_pt3", "work/audio/arckzy_pt3.mp3", "assets/arckzy footage pt 3.mp4"),
        ("elliot_t1",  "work/audio/elliot_t1.mp3",  "assets/backrooms elliot pov.mp4"),
        ("elliot_t2",  "work/audio/elliot_t2.mp3",  "assets/backrooms elliot pov.mp4"),
        ("elliot_t3",  "work/audio/elliot_t3.mp3",  "assets/backrooms elliot pov.mp4"),
        ("majora_mic", "work/audio/majora_mic.mp3", "assets/majora pov jman clark.mp4"),
        ("majora_game","work/audio/majora_game.mp3","assets/majora pov jman clark.mp4"),
        ("majora_dc",  "work/audio/majora_discord.mp3","assets/majora pov jman clark.mp4"),
        ("maxo_desk",  "work/audio/maxo_desk.mp3",  "assets/maxo pov backrooms for jman.mkv"),
        ("maxo_mic",   "work/audio/maxo_mic.mp3",   "assets/maxo pov backrooms for jman.mkv"),
    ]

    results = {
        "master": "assets/jman's POV.mp4",
        "master_duration_s": round(ref_dur, 3),
        "convention": "master_time_s = local_file_time_s + offset_s",
        "tracks": {}
    }

    for name, audio_path, video_path in targets:
        if not os.path.exists(audio_path):
            print(f"MISSING {audio_path}")
            continue
        print(f"\nAligning {name} ({audio_path}) ...")
        sig = load_audio(audio_path)
        dur = len(sig) / SR
        off_env, z_env = align_envelope(ref, sig)
        off_wf, z_wf = refine_waveform(ref, sig, off_env)
        # Prefer envelope if waveform confidence is very weak
        final_off = off_wf if z_wf >= 6.0 else off_env
        checks = multi_window_check(ref, sig, final_off, label=name)
        print(f"  dur={dur:.1f}s | env_off={off_env:.3f}s (z={z_env:.1f}) | wf_off={off_wf:.3f}s (z={z_wf:.1f})")
        for c in checks:
            print(f"    check @{c['at_target_s']}s: off={c['offset_s']}s (drift={c['drift_s']}s, z={c['z']})")
        results["tracks"][name] = {
            "audio": audio_path,
            "video": video_path,
            "duration_s": round(dur, 3),
            "env_offset_s": round(off_env, 3),
            "env_z": round(z_env, 2),
            "wf_offset_s": round(off_wf, 3),
            "wf_z": round(z_wf, 2),
            "recommended_offset_s": round(final_off, 3),
            "drift_checks": checks,
        }

    out_path = "work/sync/offsets.json"
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, "w") as f:
        json.dump(results, f, indent=2)
    print(f"\nSaved {out_path}")

if __name__ == "__main__":
    main()
