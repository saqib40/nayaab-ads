# Style Spec — Backrooms vs. Captain Clark (68s Longform Intro)

Synthesized from 9 reference intros analyzed with `bayaan analyze` (first 105s each, 1 fps, scene threshold 0.3).

## Measured Reference Benchmark

| Reference | 0–3s Cuts | 0–15s Cuts | 0–30s Cuts | 0–60s Cuts | Avg Shot (60s) | Est. BPM | Primary Lesson Applied |
|---|---|---|---|---|---|---|---|
| `01-jman-gilla` | 0 | 1 | 7 | 19 | 3.03s | 102.0 | Target channel split-screen (VR left + IRL right), olive-yellow palette, crisp tabular countdown timer |
| `02-jman-ghost` | 0 | 3 | 7 | 17 | 3.35s | 104.1 | Lowercase top-left POV labels (`elliot's pov:`, `coming up:`), clean 3–5 word subtitles, natural banter |
| `03-jman-noclip` | 2 | 5 | 12 | 25 | 2.47s | 107.7 | Fast physical IRL comedy cut into readable yellow Backrooms POV |
| `04-mrbeast-island` | 2 | 11 | 16 | 34 | 1.72s | 101.2 | Instant stakes in 0–3s, bold tilted countdown timer anchor (`15:00`) |
| `05-mrbeast-1000days` | 1 | 5 | 15 | 40 | 1.53s | 114.5 | Milestone pill (`ROUND 1/5`) + `coming up:` teaser flashes |
| `06-mrbeast-99nights` | 1 | 4 | 12 | 21 | 2.93s | 108.0 | Inline objective counters (`1v4`), color-coded player badges |
| `07-markrober-octopus` | 2 | 14 | 21 | 38 | 1.60s | 108.2 | One crisp visual concept per spoken rule sentence |
| `08-ryan-penny` | 2 | 8 | 18 | 27 | 2.25s | 133.3 | Dimmed backdrop + yellow `RULE 1 / RULE 2 / RULE 3` cards over live footage |
| `09-ryan-house` | 0 | 9 | 12 | 21 | 2.83s | 113.4 | Persistent unobtrusive corner progress pill |

## Target Style System (`src/theme.ts`)

- **Canvas:** `1920 × 1080`, `60 fps`, `68.0 s` (`4080` frames — well under 90s cap).
- **Palette** (matched directly to `01-jman-gilla` & raw Backrooms footage):
  - Background / Dark Scrim: `#0C0D0F` (frosted backing `rgba(12, 13, 15, 0.72)`)
  - Backrooms Environment Echo: `#8B7F50` / `#6C5F38` / `#A59869`
  - Primary Text: `#F7F7F5` (crisp off-white)
  - Muted Secondary Text: `#B8B6AE`
  - Rule / Timer Accent: `#F5C542` (hazard amber — Ryan Trahan `RULE N` + Backrooms fluorescent cue)
  - Danger / Captain Clark Accent: `#E63946` (crimson — reserved strictly for monster threat & clock urgency)
  - Player Identity Dots (minimalist, subtle):
    - `jman`: `#A855F7` (purple — matches his avatar sleeve!)
    - `majora`: `#F5C542` (amber)
    - `maxo`: `#38BDF8` (cyan)
    - `elliot`: `#34D399` (emerald)
    - `arckzy`: `#FB7185` (coral)
- **Typography:**
  - Display / Rules / Stamps: `Inter` / system bold grotesque, tight tracking (`-0.02em`), crisp drop shadow.
  - POV Labels (jmancurly house style): lowercase, clean medium weight, top-left with subtle scrim pill + 8px player color dot (`jman's pov:`, `elliot's pov:`, `majora's pov:`, `maxo's pov:`, `arckzy's pov:`, `coming up:`).
  - Timers / Round Badges: tabular numerals (`fontVariantNumeric: 'tabular-nums'`).
  - Subtitles: clean bottom-center lowercase white text, max 5 words per beat, subtle dark shadow/stroke — never bouncing neon TikTok spam.
- **Signature Layout:**
  - **Jman Split-Screen:** `64%` VR POV (left, `1228px`) + `4px` clean dark divider + `36%` full-body IRL camera (right, `688px`, smartly cropped around Jman standing on his VR mat so he reads huge & expressive!).
  - **Grandma Clarity:** Every spoken rule gets ONE clear graphic icon + short headline (`<= 6` words) over darkened live action.
- **Motion Vocabulary:**
  - `slam-in`: fast spring settle (`damping: 18, stiffness: 260`, ~10–14 frames) for title/rule numbers.
  - `slide-badge`: crisp horizontal ease-out reveal (`12 frames`) for POV/player pills.
  - `punch-zoom`: subtle `1.00 -> 1.09` ease-out scale for dry comedy emphasis (shotgun sniper scope).
  - `flash-cut`: 2-frame warm-white/dark dip on `coming up:` teaser transitions (no Vine booms).
  - `tick-pulse`: restrained 1 Hz opacity/scale micro-pulse on the `15:00` countdown clock.
