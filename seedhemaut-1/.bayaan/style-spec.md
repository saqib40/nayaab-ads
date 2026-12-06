# Style spec: ref (DObeY2LkteC)

Reference: `.bayaan/reference/ref/` · 32.233 s · 30 fps · 720x1280 · 9:16
Analyzed at 8 fps (scene-threshold 0.085); zooms: `2.500-4.500@30`, `16.500-19.500@30`, `19.000-22.000@30`, `26.500-30.000@30`.

## 1. Summary

Moody, contemplative vertical letterbox reel edit built around a 32.2 s Hindi/Hinglish spoken-word monologue. A persistent black 9:16 letterbox frame holds a 4:3 (720x540) twilight footage window in the center, paired with a stark white two-line hook prompt in the upper black bar and understated warm-yellow lyric subtitles near the bottom edge of the footage.

## 2. Pacing and cut rhythm

- Scenes: 13 detected cuts at threshold 0.085 (0.666 s to 3.700 s, median 3.133 s; plus one subtle internal cut inside scene08 at 20.133 s observed in `.bayaan/zoom/19.000-22.000@30`).
- Audio envelope: ~129.2 bpm estimated in `beats.json` (77 energy peaks driven by spoken cadence + ambient underscore).
- Structure:
  - Act 1 — Hook & Question (0.000–13.333 s): ~3.1–3.5 s contemplative shots establishing the question ("shuruaat Seedhe Maut se nahi hoti... abey kis cheez ka wait kar rahe ho?").
  - Act 2 — Escalation & Rapid Montage (13.333–21.667 s): cuts accelerate from 3.47 s down to 1.07 s (`16.800`), 0.67 s (`17.867`), and step-printed motion-blur montage (`18.533–20.133`) into night waterfront (`20.133–21.667`).
  - Act 3 — Release & Final Question (21.667–32.233 s): medium holds (`1.67 s`, `3.70 s`) tightening into 1.0–1.4 s profile cuts (`27.033`, `28.033`) and a 2.77 s final wide dusk hold landing on "what are you waiting for?".
- Holds: typical Act 1 shot hold ~3.3 s; tightest montage shots ~0.67–1.07 s.

## 3. Layout grid

- Canvas: `720x1280` (9:16 portrait).
- Top black letterbox bar: `y = 0..369` px.
- Center 4:3 footage window: `x = 0..720`, `y = 370..910` (`720x540` px, verified from `.bayaan/reference/ref/frames/8/t000014.375.jpg`).
- Bottom black letterbox bar: `y = 910..1280` px.
- Header prompt safe margin: `left = 40 px` (5.5% of width), line 1 at `y = 222..250`, line 2 at `y = 298..326`.
- Subtitle anchor: horizontally centered at `x = 360 px`, bottom of video window around `y = 860..888 px` (~25 px above lower letterbox edge).

## 4. Typography

| Role | Look | Size (% of height) | Case / tracking | Seen at |
|---|---|---|---|---|
| Hero Header | Bold geometric/grotesk sans, pure white `#ffffff`, 2 lines left-aligned above video frame | ~32 px (~2.5% of 1280) | lowercase, tight normal tracking | persistent `0.000–32.233 s` |
| Lyric Captions | Regular clean sans, warm muted yellow `#e0cc66` with subtle dark shadow | ~18–20 px (~1.5% of 1280) | lowercase Hinglish, centered single line | synced to speech `1.35–32.10 s` |

Text behaviour: 1 short phrase per subtitle beat (3–8 words, single line), cutting cleanly with speech cadence.

## 5. Colour

- Letterbox surround: pure black `#000000` (`#050206` compressed, 52% overall area in `palette.json`).
- Footage grade: twilight / blue-hour desaturated cool slate (`#1c1a21`, `#2c2f3f`, `#494859`, `#59667e`), low-key contrast, muted shadows.
- Header type: `#ffffff`.
- Lyric subtitle accent: warm muted gold/yellow `#e0cc66`.

## 6. Motion vocabulary

| Name | What moves | Duration (s / frames) | Easing | Evidence |
|---|---|---|---|---|
| `hard-cut` | Instant 1-frame footage switch inside 4:3 window | 1 frame (0.033 s) | step | `.bayaan/zoom/2.500-4.500@30/diff-strip.jpg` |
| `slow-drift` | Gentle handheld / atmospheric subject & camera drift | full shot (1–3.7 s) | linear | `.bayaan/zoom/2.500-4.500@30/motion-sheet.jpg` |
| `step-blur` | Low-frame-rate / shutter-drag motion streaks (6–8 fps look) | ~1.6 s (48 frames) | stepped ~4–5f | `.bayaan/zoom/19.000-22.000@30/diff-strip.jpg` |
| `rack-bokeh` | Soft out-of-focus city/water lights | 0.67 s (20 frames) | steady | `.bayaan/zoom/16.500-19.500@30/motion-sheet.jpg` |
| `caption-pop` | Single-line yellow subtitle swap timed to vocal phrase | instant / 2f fade | linear | `t000001.625.jpg`, `t000014.375.jpg` |

## 7. Transitions

| Type | Duration | Where | Notes |
|---|---|---|---|
| Hard cut | 0 frames | All 12+ cuts | Clean 1-frame cuts inside the fixed 720x540 letterbox window; top header stays rock-steady |

## 8. Camera moves

Subtle organic handheld/cinematic motion inside each clip (gentle drift, slight pan or slow push-in), never frantic shakes except the deliberate `step-blur` sequence at `18.533–20.133 s`.

## 9. Per-scene table

| Scene | refRange (s) | Layout | Content role | Motion | Transition out | Beat-synced? |
|---|---|---|---|---|---|---|
| scene01 | 0.000–3.133 | 4:3 letterbox + top hook + yellow sub | Hook / sky establishing | `slow-drift` + `caption-pop` | `hard-cut` | yes (3.133) |
| scene02 | 3.133–6.500 | 4:3 letterbox + top hook + yellow sub | Wide calm water / reflection | `slow-drift` + `caption-pop` | `hard-cut` | near 6.65 |
| scene03 | 6.500–9.967 | 4:3 letterbox + top hook + yellow sub | Close portrait / vocal focus | `slow-drift` + `caption-pop` | `hard-cut` | yes |
| scene04 | 9.967–13.333 | 4:3 letterbox + top hook + yellow sub | Solitary figure / questioning | `slow-drift` + `caption-pop` | `hard-cut` | yes |
| scene05 | 13.333–16.800 | 4:3 letterbox + top hook + yellow sub | Group silhouette / tension | `slow-drift` + `caption-pop` | `hard-cut` | yes (16.80) |
| scene06 | 16.800–17.867 | 4:3 letterbox + top hook + yellow sub | Quick reaction / pressure | `slow-drift` + `caption-pop` | `hard-cut` | yes |
| scene07 | 17.867–18.533 | 4:3 letterbox + top hook + yellow sub | Bokeh lights / blur beat | `rack-bokeh` + `caption-pop` | `hard-cut` | yes |
| scene08 | 18.533–21.667 | 4:3 letterbox + top hook + yellow sub | Step-blur motion → night lights (cut @20.133) | `step-blur` + `slow-drift` | `hard-cut` | yes |
| scene09 | 21.667–23.333 | 4:3 letterbox + top hook + yellow sub | Movement / water steps | `slow-drift` + `caption-pop` | `hard-cut` | yes |
| scene10 | 23.333–27.033 | 4:3 letterbox + top hook + yellow sub | Wide dusk introspection | `slow-drift` + `caption-pop` | `hard-cut` | yes |
| scene11 | 27.033–28.033 | 4:3 letterbox + top hook + yellow sub | Side profile silhouette | `slow-drift` + `caption-pop` | `hard-cut` | yes |
| scene12 | 28.033–29.467 | 4:3 letterbox + top hook + yellow sub | Back-shoulder close silhouette | `slow-drift` + `caption-pop` | `hard-cut` | yes |
| scene13 | 29.467–32.233 | 4:3 letterbox + top hook + yellow sub | Final wide hold / closing question | `slow-drift` + `caption-pop` | end | yes |

## 10. Audio

Spoken Hindi/Hinglish monologue (`32.233 s`, 44.1 kHz stereo) over sparse ambient/atmospheric beat (~129.2 bpm envelope). Vocal pauses occur around `3.0–4.3 s`, `6.8–8.9 s`, `20.8–21.7 s`, and `30.1–31.1 s`, aligning cleanly with shot transitions.

## 11. Open questions

- None; letterbox bounds (`y=370..910`), header position (`x=40, y=222`), and hard-cut cadence confirmed via zoom strips.
