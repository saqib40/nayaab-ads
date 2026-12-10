# Aluva: Zero-Hardware CNS Readiness — Editor Brief (Remotion)

A ~122-second Vox-style documentary explainer and product demo ad for **Aluva**, an offline-first Android & iOS app that measures Central Nervous System (CNS) readiness and circadian fatigue in 60 seconds using only a smartphone touchscreen and front camera. Visual language, pacing, paper cutouts, animated research papers, and kinetic typography follow the Vox reference system (`.bayaan/style-spec.md`); all footage, app captures, research citations, and copy are Aluva's own or verified public scientific literature.

Voiceover: Yes — recorded presenter narration from `assets/1.mp4`, `2.mp4`, `3.mp4`, `5.mp4`, `6.mp4`, `7.mp4` (matching `script.txt`), bridged between Act 2 and Act 3 by a 5.5 s kinetic-type + live-app PVT/Go-No-Go visual sequence covering the unrecorded first half of paragraph 3.

---

## 1. Goals

- **Hook in 4 seconds:** Contrast ₹30,000+ wearables + subscriptions with Aluva putting CNS readiness in any phone for free.
- **Make the viewer feel:** Scientific awe + immediate clarity — fatigue is measurable before injury or an accident happens.
- **Leave them with** one action: Try Aluva (free, offline, on-device).
- **Audience:** Grassroots athletes, lifters, runners, coaches, and shift-work/rail safety teams. **Tone:** Editorial, evidence-first, tactile. Not hypey crypto/SaaS slop.

---

## 2. Technical spec

| Item | Value |
|---|---|
| Framework | Remotion 4 + TypeScript (scaffolded via `bayaan new`) |
| Resolution | `1920x1080` (16:9 Vox explainer master) |
| Frame rate | `30` fps (native to recorded camera clips `1..7.mp4`; cutout layers stepped on 2s = 15 fps) |
| Duration | ~122 s (~3660 frames) across 8 tightly paced acts |
| Audio | Normalized presenter narration + procedural 108 BPM marimba/pulse underscore + tactile paper/tap/highlighter SFX |
| Output | `out/aluva-ad.mp4` (H.264 MP4) |

### Assets

| Asset | Path (under `aluva-ad/public/`) | Status |
|---|---|---|
| Presenter clips (`1,2,3,5,6,7`) | `public/clips/clip1..7.mp4` (un-mirrored & audio-normalized) | supplied (`assets/1..7.mp4`) |
| Aluva app wordmark / icon | `public/brand/aluva-icon.png`, `public/brand/aluva-banner.png` | supplied (`/Users/saqibhussain/Desktop/aluva/`) |
| Live phone captures (Rested, Overtrained, Loco Pilot, History, Precheck, PVT dots) | `public/app/*.png`, `public/app/*.mp4` | captured via `adb` from live Android device |
| Fonts | `@remotion/google-fonts`: `Newsreader` / `Playfair Display` (editorial serif), `Inter` (Aluva UI sans), `IBM Plex Mono` (telemetry/citations) | supplied (`Inter` + Google Fonts) |
| Underscore & SFX | `public/audio/underscore.wav`, `public/audio/sfx-*.wav` | generated locally (100% royalty-free) |

---

## 3. Architecture rules

1. **All timing is data-driven** in `src/timeline.ts`; scenes read timing via props.
2. One `<Sequence>` per act/scene; animations use relative `useCurrentFrame()`.
3. Shared Aluva + Vox palette, typography, and easings live in `src/theme.ts`.
4. Paper-cutout and ink layers use deterministic stepped motion (`Math.floor(frame / 2) * 2`) for authentic Vox stop-motion tactility alongside smooth 30 fps video & UI curves.

---

## 4. Look remap (Vox + Aluva)

| Reference role (style spec) | Brand value |
|---|---|
| Warm paper background | `#F6F3EE` (matches Aluva `light.bg`!) + subtle paper grain & desk grid |
| Dark slate background | `#10141C` (matches Aluva `dark.bg`!) |
| Surface card | `#EBE6DE` (light) / `#1A2030` (dark) |
| Primary ink / type | `#1E1A16` (light) / `#EDE6DA` (dark) |
| Vox highlighter yellow | `#F5DC4B` (`multiply` blend over paper) |
| Editorial red / ink circle | `#B23B30` (Aluva `light.band.RED`) |
| Aluva night-blue accent | `#3D5A80` (light) / `#9BB4D8` (dark) |
| Readiness bands | Green `#2F7A56`/`#7DCAA0` · Amber `#A56B1F`/`#E2B15A` · Red `#B23B30`/`#E07A6A` |
| Hero / Editorial Serif | `Newsreader` (paper titles, pull quotes) |
| UI & Display Sans | `Inter` (Aluva's native font!) |
| Telemetry / Mono | `IBM Plex Mono` (ms latencies, PERCLOS, timestamps) |

---

## 5. Scene breakdown

### Act 1 — The Recovery Gap (0.0–16.0 s · `clip1.mp4`)
- **0.0–5.5 s:** Presenter framed in yellow-bordered paper card on left (`#F6F3EE` paper), torn-paper wearable price tag cutout (`"₹30,000+ wearable + subscription"`) + red strikethrough & `"GUESSING"` stamp on right.
- **5.5–11.5 s:** `"Elite athletes have it"` vs `"Everyone else guesses"` split comparison cards popping on twos.
- **11.5–16.0 s:** `paper-slide-wipe` to Aluva dark slate (`#10141C`), Aluva wordmark + live `Rested` phone card rising: `"Any phone. Free."`

### Act 2 — The Gold Standard: PVT & Slow Tail (16.0–42.0 s · `clip2.mp4`)
- **16.0–25.0 s:** Animated **Basner & Dinges (2011), *Sleep*** research paper cutout (`"Maximizing sensitivity of the psychomotor vigilance test (PVT) to sleep loss"`) with yellow `highlighter-sweep` across key lapse/10-min phrases + aviation/sleep-lab/military paper stamp tags.
- **25.0–33.5 s:** Animated **Basner, Mollicone & Dinges (2011), *Acta Astronautica*** (`"Validity and sensitivity of a brief psychomotor vigilance test (PVT-B)"`) compressing `10:00` countdown clock paper cutout -> `01:00` Aluva badge!
- **33.5–42.0 s:** Animated Reaction-Time distribution histogram on paper: fast cluster (`~270 ms`), red dashed threshold line at `500 ms` (`LAPSES` shaded slow tail), and `FALSE STARTS (<100 ms)` red marker!

### Act 3A — 60-Second Protocol Visual Interlude (42.0–47.5 s · no speaker clip, kinetic + live app)
- Covers paragraph 3 lines 1–2 cleanly on beat:
  - **42.0–44.8 s:** `"00:00 – 00:45"` — Real phone capture `pvt_dots.mp4` + crisp dot-tap burst animation (`"Dot appears at random. Tap fast."`).
  - **44.8–47.5 s:** `"00:45 – 01:00 · GO / NO-GO"` — Animated filled dot (`TAP ✓`) vs hollow ring (`IGNORE ✕`) paper cards testing inhibitory control!

### Act 3B — Ocular Telemetry & On-Device Privacy (47.5–63.0 s · `clip3.mp4`)
- **47.5–56.0 s:** Presenter card + **Dinges et al. (1998), NHTSA Report `DOT-HS-808-762`** research paper cutout (`"Evaluation of techniques for ocular measurement as an index of fatigue"`) with yellow `highlighter-sweep` on `PERCLOS` + interactive SVG 478-landmark eye closure (`EAR` ratio `0.30 -> 0.06` P80 threshold) & gaze-tracking corner targets!
- **56.0–63.0 s:** `"100% ON-DEVICE · ZERO VIDEO UPLOADED"` dark slate security seal with RAM-discard diagram (`Frame -> 478 landmarks -> Scalar EAR -> Discard frame`).

### Act 4 — Personal Baseline & Device Parity (63.0–82.6 s · `clip5.mp4`)
- **63.0–72.5 s:** Circadian + Sleep + Training fusion diagram (**Hursh et al. 2004, *SAFTE*** paper snippet + Aluva `rested_result_bottom.png` 24h curve) + 7-day rolling personal baseline ribbon (`"Your baseline, not a generic average"`).
- **72.5–82.6 s:** Device tier parity visual from live phone Settings (`Performance tier C · 15 fps · p90 57 ms` ₹7,000 phone vs flagship `120 Hz` phone normalized to identical baseline!) + three crossed-out icons: `No watch · No strap · No internet`.

### Act 5 — Athlete Mode: Rested vs. Overtrained (82.6–98.5 s · `clip6.mp4`)
- **82.6–90.0 s:** Live Android capture `rested_result_top.png` & `rested_result_bottom.png` (`89 Readiness · GREEN · Push heavy · Peak window 16:30–19:00`) in crisp phone frame with green callout arrow.
- **90.0–98.5 s:** Live Android capture `overtrained_result_top.png` (`60 Readiness · AMBER · Technique only · 5.5h sleep, RPE 9`) sliding in beside it — `"Democratising the data only top athletes could afford."`

### Act 6 — Safety-Critical Duty Mode: Loco Pilot (98.5–118.5 s · `clip7.mp4`)
- **98.5–107.0 s:** Dark night-shift mood (`#10141C`), `history.png` trend chart (`93 -> 49 -> 20 -> 46` across 3 night freight turns) + train cab/roster timetable cutout (`Freight Turn 3 · 21:45 sign-on`).
- **107.0–118.5 s:** Live `loco_result_top.png` (`46 UNFIT · Unfit for duty · 1 microsleep detected (≥500 ms). Hard override to Red`) + blinking eye closing `>= 500 ms` waveform! `"Before the shift begins, not after the incident."`

### Act 7 — End Card (118.5–123.5 s)
- `paper-slide-wipe` back to clean Aluva editorial lockup: `aluva` logo + `"CNS readiness in 60 seconds. Any phone. Offline. Free."` + `"Athlete Mode · Duty Mode"` badges.

---

## 6. Accuracy guardrails

- All claims verified directly against `/Users/saqibhussain/Desktop/aluva/README.md`, `cns_readiness_circadian_fatigue_engine_spec.md`, `script.txt`, and live Android `app.aluva.readiness` captures.
- Research paper titles, authors, journals, and years verified via web search (`Basner & Dinges 2011 Sleep`, `Basner, Mollicone & Dinges 2011 Acta Astronautica`, `Dinges et al. 1998 NHTSA DOT-HS-808-762`, `Hursh et al. 2004 Aviat Space Environ Med`).
- Phone capture `rested_result_bottom.png` / `loco_result_bottom.png` shows a prototype formatting string `PERCLOS 394.3%` on the scrolled bottom card; we use the clean `rested_result_top.png`, `overtrained_result_top.png`, `loco_result_top.png`, `loco_duty_home.png`, `history.png`, `rested_run.mp4`, `loco_run.mp4`, `pvt_dots.mp4`, and `precheck-60s.png` (and crop/focus cleanly on the 24h Peak window graph on `rested_result_bottom.png`) so every visible number on screen is 100% accurate and readable!
