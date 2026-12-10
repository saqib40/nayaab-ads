# Style spec: Vox Editorial Explainer (Parrots + OK + Shark)

Reference: `.bayaan/reference/vox-parrots/` (`dBGw7uXc0eo.mp4` · 261.48 s · 23.976 fps · 1280x720 · 16:9), supplemented by `.inspect/vox-ok.png` (`1UnIDL-eHOs.mp4`) and `.inspect/vox-shark.png` (`QMbHLF_zwjs.mp4`).
Analyzed at 2 fps (`vox-parrots`); zooms: `14.000-20.000@24`, `68.000-74.000@24` (`vox-parrots`), `40.000-46.000@24`, `244.000-250.000@24` (`vox-ok`).

## 1. Summary

High-clarity editorial documentary explainer driven by voiceover, tactile paper-and-ink cutouts, animated primary research papers with highlighter sweeps, and crisp split-screen compositions. What makes it work is contrast between calm, warm-paper analytical beats (documents, diagrams, waveforms) and snappy 12 fps ("on twos") physical paper motion synced to a ~108 BPM marimba/percussive pulse.

## 2. Pacing and cut rhythm

- Scenes: 53 in `vox-parrots` (0.92 s shortest real shot to 27.36 s talking/outro; median ~3.3 s; 0.08 s cluster at 13.68–14.09 s corresponds to the rapid document-build pop-in).
- Music: ~107.8 bpm (`beats.json`); beat period 0.557 s (~13.4 frames at 24 fps, 16.7 frames at 30 fps).
- Cuts on beats: `vox-ok` (`33/110` cuts within 80 ms of energy onset), `vox-shark` (`8/49`); editorial cuts follow sentence/clause cadence first, while graphic pops and highlight sweeps snap to the beat.
- Structure: Hook & problem contrast -> Scientific gold-standard & paper proof -> Mechanism diagrams & cutouts -> Real-world evidence/cases -> Takeaway & end card.
- Holds: Typical paper/diagram hold 1.0–2.5 s after reveal (`244.000-250.000@24`); longest uninterrupted camera/B-roll holds 10–21 s when layered with progressive graphic annotations.

## 3. Layout grid

- Safe margins: ~5% horizontal (`96 px` at 1920x1080), ~7% vertical (`76 px` at 1920x1080).
- Grid:
  - **50/50 or 42/58 editorial split** (`vox-parrots` tiles 1–2, `vox-ok` `244-250s`): presenter or cutout card on one half, live waveform / quote / document on the other.
  - **Framed interview card on paper** (`vox-parrots` tiles 8, 18, 30): presenter video framed inside a 3–4 px yellow-accented rectangle (`~55–62%` canvas height) centered or offset over textured off-white paper.
  - **Full-canvas paper workbench** (`vox-parrots` `14-20s`, `68-74s`): journal page or dark slate workbench filling the frame, with callout strips and masking-tape labels.

## 4. Typography

| Role | Look | Size (% of height) | Case / tracking | Seen at |
|---|---|---|---|---|
| Hero / Editorial Quote | High-contrast serif or bold geometric sans; inverted highlight or selective accent words | 5.5–7.5% (60–82 px @ 1080p) | Sentence case, tight `-0.02em` | `vox-shark` tile 5; `vox-ok` 245s |
| Journal / Paper Header | Clean sans + classic serif body inside cropped white paper column | 2.2–3.4% (24–38 px @ 1080p) | Title case + small-caps kicker | `vox-parrots` `14.0-18.4s` |
| Label / Lower Third | Solid dark charcoal pill/bar (`#1E1E1E`) with crisp white sans + secondary line | 2.0–2.6% (22–28 px @ 1080p) | Sentence case or tracked uppercase | `vox-shark` tiles 8, 22 |
| Telemetry / Annotation | Monospace or clean sans callout with dashed leader line | 1.8–2.2% (20–24 px @ 1080p) | Tracked uppercase / tabular nums | `vox-parrots` `18.5-20.0s`, `68-74s` |

Text behaviour: Short 2–7 word highlights per beat; selective yellow/blue/red accent keywords inside neutral ink or white text; underlined or circled phrases on archival documents.

## 5. Colour

- Background(s): Warm archival paper (`#F2EFE9` / `#EDE8DF`), clean light grey (`#CFCECC`), and deep chalkboard/slate (`#181A1F` / `#26231E`, `palette.json` overall `#26231e` 22.6%, `#cfcecc` 13.6%).
- Foreground / type: Charcoal ink (`#1A1917`) on paper; warm off-white (`#F5F3EE`) on slate.
- Accent(s): Signature **Vox Highlighter Yellow** (`#F6D84C` / `#FFF04D`, `multiply` over paper text), **Editorial Red** (`#D63E32`) for underlines/circles/arrows, and **Sky/Slate Blue** (`#4E89B8`) for contrast quotes.

## 6. Motion vocabulary

| Name | What moves | Duration (s / frames @ 30fps) | Easing (from zoom energy) | Evidence |
|---|---|---|---|---|
| `twos-cutout-pop` | Paper/cutout scale + slight rotation (`-2°..+2°`) quantized on twos (`frame / 2`) | 0.25–0.35 s (8–11 f) | Snappy spring / step on 2s | `.bayaan/zoom/14.000-20.000@24` alternating energy `3.0 / 0.08` |
| `highlighter-sweep` | Yellow or red highlighter rectangle expands `width: 0 -> 100%` over text with `multiply` blend | 0.35–0.55 s (10–16 f) | Ease-out (fast start, crisp settle) | `.bayaan/zoom/14.000-20.000@24` rows 1–4 |
| `paper-slide-wipe` | Full-screen paper sheet slides off diagonally/vertically to uncover next canvas | 0.35–0.45 s (11–14 f) | Fast ease-in-out | `.bayaan/zoom/40.000-46.000@24` row 5 tiles 6–10 |
| `ink-draw-loop` | SVG `strokeDashoffset` draws circle/oval/arrow/underline over text or subject | 0.30–0.45 s (9–14 f) | Ease-out | `.bayaan/zoom/244.000-250.000@24`; `.bayaan/zoom/40.000-46.000@24` |
| `paper-zoom-drift` | Gentle continuous push-in (`1.00 -> 1.06`) on paper or photo cutout during narration | 2.0–6.0 s | Linear / subtle ease | `.bayaan/zoom/14.000-20.000@24` |
| `split-card-reveal` | Left/right cutout frame pops in + right column reveals serif quote word-by-word | 0.40 s (12 f) | Ease-out settle | `.bayaan/zoom/244.000-250.000@24` rows 3–6 |

## 7. Transitions

| Type | Duration | Where | Notes |
|---|---|---|---|
| Hard cut | 0 | Between B-roll / talking head / diagram | Tight to speech clause; no sloppy fades |
| `paper-slide-wipe` | 12 f (0.4 s) | Between major acts or topic pivots | Paper sheet pulls away to reveal dark slate or fresh sheet |
| Quick scale-zoom cut | 8–10 f | Document excerpt -> anatomical diagram | Seen at `18.45s` in `vox-parrots` (`energy 59.60`) |

## 8. Camera moves

Subtle 1–2% slow push-in on static diagrams (`paper-zoom-drift`), zero cheesy 3D spins; motion comes from layered 2D paper cutouts, sliding cards, and animated ink/highlighter marks.

## 9. Per-scene structural pattern (mapped to Aluva in `brief.md`)

1. Hook & Cost Contrast (split-screen comparison + paper-framed presenter)
2. Research Paper Proof (journal cutout + `highlighter-sweep` + slow-tail distribution chart)
3. 60-Second Mechanics Interlude (PVT dot + Go/No-Go hollow ring kinetic demo + live app)
4. On-Device Ocular Telemetry (PERCLOS paper cutout + 478-landmark eye diagram + privacy badge)
5. Personal Baseline & Device Fairness (rolling 7-day baseline chart + Rs. 7k phone vs flagship parity)
6. Athlete Mode Live Outcomes (Rested GREEN `Push heavy 16:30–19:00` vs Overtrained AMBER `Technique only`)
7. Safety-Critical Duty Mode & End Card (Loco pilot 3rd night turn RED `Unfit`, microsleep override, Aluva logo CTA)

## 10. Audio

Crisp spoken narration front-and-center, supported by a light ~108 BPM minimalist marimba/pluck instrumental bed ducked under voice (`-22 dB` relative), accented with subtle paper-flip, marker-sweep, and tactile UI tap SFX synced to graphic entrances.

## 11. Open questions

- Resolved: `1..6.mp4` are 1080x1920 vertical talking-head clips (1,2,3,5 mirrored) and `7.mp4` is landscape/rotated; placing vertical clips inside Vox-style framed paper cards on a 1920x1080 canvas keeps 16:9 Vox framing authentic while integrating vertical smartphone captures cleanly.
