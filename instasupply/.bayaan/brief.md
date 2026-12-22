# InstaSupply — "3 Ways Contractors Lose Money" — Creative Edit Plan (`.bayaan/brief.md`)

## Assignment Brief
> *"Imagine you can publish only one video, and it needs to gain 500 new followers on its own. Please edit this footage with that goal in mind. We encourage you to research, plan carefully, and bring your full creativity to the edit."*

**Raw source:** `assets/InstaSupply Fiverr Videos 1.mp4` (`1080×1920`, `30 fps`, `32.485 s`, raw single-take A-roll, 0 cuts).
**Transcript:** `.bayaan/transcripts/instasupply-1.md` + word alignment `.bayaan/scratch/words.json`.
**Diagnostics:** `.bayaan/inspect/instasupply-fiverr-videos-1.meta.json` (`-12.9 LUFS`, true peak **`-0.8 dBFS`** warning).

---

## 1. Brand Research (Verified from `instasupply.ca`)

- **What InstaSupply does:** Canadian B2B building-supply marketplace connecting contractors with local independent hardware/building-supply stores across the GTA (25 major categories, pickup or jobsite delivery **in under 3 hours**, live map tracking).
- **Official Brand Palette:**
  - Core Black: **`#0A0A0A`**
  - Core White: **`#FFFFFF`**
  - Accent Green: **`#167A4A`** — strictly for **live / positive / solved moments** (active delivery, checkmarks, savings). **Brand rule: NEVER use green on the logo itself.**
- **Official Taglines (choose 1 for end card):**
  - *"Your local suppliers, in one app."* (echoes the script's *"One app fixes all three"* best!)
  - *"Building Supplies Delivered."*
  - *"Turning chaos into orders."*
- **Logo usage:** Monochrome white on dark (`#0A0A0A`) or black on light (`#FFFFFF`), generous clear space, never distorted or tinted green.

---

## 2. Why This Will Win 500 Followers (Not Just Views)

1. **Reverse countdown hook (`#3 → #2 → #1`)** creates an open loop in the first 2 seconds (*"and you probably did number one today"*).
2. **Contractor Math framing** makes the video *save-worthy* and *send-to-your-crew-worthy* (shares + saves drive organic follower discovery way harder than pure ads).
3. **Editorial motion design, zero generic UGC bounce captions:** Positions InstaSupply as a sharp, modern construction-tech brand worth following — not another loud template reel.
4. **Clean seamless loop / follow hook:** Ends crisp with *"Your local suppliers, in one app."* + subtle follow cue for more contractor cost breakdowns (so viewers know what the next video delivers).

---

## 3. Core Production Upgrades (Incorporating Friend's Notes)

| Decision | Spec | Why |
|---|---|---|
| **Kill drop ceiling** | Base scale **`1.20×`**, dynamic punch **`1.20× ↔ 1.28×`**, anchored bottom-center to push ceiling tiles (`y: 0–16%`) cleanly out of frame | Removes amateur office ceiling, gives stronger eye contact, leaves clean wall space above/around shoulders for kinetic type |
| **Color & separation** | Subtle warm-contrast grade on speaker, mild vignette + gentle desaturation on the beige wall, crisp blacks (`#0A0A0A` shirt) | Separates subject from flat wall and bridges seamlessly into `#0A0A0A` / `#FFFFFF` editorial graphic cards |
| **Tighten pacing (`32.5s → ~27.5s`)** | Trim breath gaps (`0.18–0.36s`) and tail dead air; **preserve a deliberate `0.25s` beat of silence** right before *"One app fixes all three."* | High rewatch speed without losing dramatic contrast at the reveal |
| **Audio cleanup** | `ffmpeg` chain: `highpass=f=85`, light low-mid mud dip (`250–350 Hz`), presence lift (`3–4 kHz`), gentle room-tail reduction, `loudnorm=I=-14:TP=-1.0:LRA=6` | Fixes `-0.8 dBFS` peak warning and tightens small-room echo |
| **Sound design** | Gritty, restrained percussive lo-fi / hip-hop-adjacent beat (`-22 dB`), **hard-muted for ~0.25s** before *"One app"*, slamming back in with a clean sub-hit + `#167A4A` checkmark ticks | Gives rhythm to typography and makes the reveal land physically |

> **Music asset note:** No licensed `.mp3` is in the workspace yet. Option A: drop in a royalty-free gritty percussive beat; Option B: synthesize a crisp minimalist percussive groove + UI SFX locally (zero copyright risk) while previewing in Remotion.

---

## 4. Typography & Visual System (Hero Asset — No B-Roll Needed)

Because no B-roll or UI files were supplied, **architectural editorial typography** is the centerpiece — inspired by contractor invoices, blueprints, and Apple keynote pacing.

- **Palette discipline:**
  - Loss / Problem states (`#3`, `#2`, `#1`): Monochrome `#0A0A0A` / `#FFFFFF` + warm muted clay/charcoal (`#22201E`) and **single restrained alert red (`#D9483B`)** *only* for tiny loss/strikethrough cues (`DEAD $`, `2× WAGES`).
  - Solution / Payoff (`"One app"`): Flip cleanly to **InstaSupply Green `#167A4A`** strictly on checkmarks, live pins, and the `"1 APP"` resolution state (**never on the logo**).
- **Font pairing (`@remotion/google-fonts`):**
  - **Display / Impact:** `Archivo` or `Space Grotesk` (800/900, tight tracking `-0.04em`) for monumental callout words.
  - **Clean UI / Captions:** `Inter Tight` (600/700) for rapid 2–3 word kinetic captions.
  - **Contractor Math / Specs:** `JetBrains Mono` (500/700, tabular numerals) for `03 / 02 / 01`, `2×`, `3 HR`, `GTA`.
- **Two visual layers blended seamlessly:**
  1. **Talking-head A-roll** (`1.20×–1.28×`, no ceiling) with bold minimalist type floating cleanly above shoulders & lower chest + crisp word-synced captions above the bottom safe zone (`y: 73%–82%`).
  2. **4 full-frame editorial graphic breaks (`0.7–1.4 s` each)** on `#0A0A0A` or `#FFFFFF` canvas — breaking the beige wall rhythm so viewers never get visually bored!

---

## 5. Scene-by-Scene Beat Sheet (~27.5–29.5 s Target)

> Timings below show **raw source reference** (`src_s`) before silence trims; exact post-trim frame numbers live in `video/src/timeline.ts` once built.

| Scene | Raw Range (s) | Visual Mode | Kinetic Typography & Motion | Audio / Beat |
|---|---|---|---|---|
| `01` **Hook** | `0.12–4.85` | A-roll (`1.20×` → punch `1.26×` at *"probably"*) | Frame 0: giant **`3 WAYS`** locks in above shoulders as he holds up 3 fingers → stamps **`CONTRACTORS LOSE MONEY`** → checklist ticks appear `03 / 02 / 01` with **`01` pulsing `"TODAY?"`** | Immediate crisp percussion hit on Frame 0; zero slow fade-in |
| `02` **#3 Setup** | `5.05–9.20` | Tight A-roll (`1.20×`) with oversized **`03`** watermark behind/above head | Label **`03 — THE EXTRA BUY`** (`JetBrains Mono`) + floating receipt/tag text **`"JUST IN CASE"`** stamping sideways like an invoice stamp | Pop SFX on `03`; tight cut of `6.37–6.61` pause |
| `03` **#3 Payoff** | `9.20–13.30` | **Editorial break (`~1.2 s` on *"That's money just taking up space"*)** → back to A-roll (`1.24×`) | Quick crisp `#0A0A0A` card: minimal stacked bar/crate SVG blocks filling up a frame labeled **`GARAGE = DEAD $`** (`tabular-nums` counter ticks up) — pure loss red strikethrough | Subtle low thud / muted mechanical click |
| `04` **#2 Setup** | `13.60–17.40` | A-roll (`1.20×`) → hard punch (`1.28×`) on **`"It's hard."`** | **`02 — FINDING SUPPLIERS`** → rapid cycling faded store names (`[Calling…]` / `[Voicemail]` / `[Out of stock]`) snapping to stark white **`HARD.`** | Quick rhythmic clicks, beat dips slightly on *"It's hard."* |
| `05` **#2 Payoff** | `17.40–21.40` | **Editorial break (`~1.4 s` map/node graphic)** overlaid smoothly | Monochrome blueprint grid showing **`2–3`** locked pins spinning in a tight circle while dozens of local supplier pins fade out in the background | Soft radar/tick sound |
| `06` **#1 Setup** | `21.65–24.85` | A-roll hard cut to `1.24×` right on his **1-finger gesture** | Monumental **`01`** + **`SUPPLY RUN`** → **`+ 1 HELPER`** slides in cleanly | Strongest accent hit of the 3 items |
| `07` **#1 Payoff** | `25.15–28.35` | **Editorial break (`~1.4 s` Contractor Math equation)** → flash back to A-roll | **`[DRIVER] + [HELPER] = 2× WAGES`** with a crisp animated line driving to `STORE RUN` + ticking clock/gas meter icon (red dot pulse) | Driving hi-hat pulse builds tension |
| **Pocket** | `28.35→trim` | **HOLD ~0.25 s** | Quick dark breath frame — **complete visual/audio stillness** | **HARD MUTE music** |
| `08` **Reveal** | `29.00–31.00` | **Wipe to `#0A0A0A` / `#FFFFFF` high-contrast brand card** | **`03` `02` `01` collapse inward → `1 APP.`** → *"fixes all three"* snaps in with **3 crisp `#167A4A` InstaSupply green checkmarks** | **Beat slams back** + sub boom + triple ascending tick |
| `09` **End Card** | `31.25–33.20` | Speaker smiling (`~0.7 s`) → clean `8`-frame mask wipe to `#0A0A0A` end card (`~1.8 s`) | Monochrome **white InstaSupply logo** (*NO green on logo!*) + **`Your local suppliers, in one app.`** + subtle spec bar **`25 CATEGORIES • <3 HR DELIVERY • GTA`** + small follow cue **`Follow for contractor math`** (loops smoothly back to `01`) | Clean resolve + short tail fade |

---

## 6. Two Wording Checks to Confirm Before Final Captions

1. `23.27–24.93 s`: *"every supply run's with a helper"* vs *"every supply run is with a helper"*
2. `31.34–32.01 s`: *"InstaSupply"* vs *"it's InstaSupply"*

*(We can build the project now using provisional captions and tweak any word in `src/timeline.ts` in 5 seconds after your ear-check!)*

---

## 7. Next Step

1. Scaffold Remotion project: `npx bayaan new video --blank` and `npm install` + `@remotion/google-fonts`.
2. Generate cleaned/trimmed A-roll audio (and optional minimalist procedural beat + SFX so you can preview immediately with zero copyright issues).
3. Build `src/theme.ts`, `src/timeline.ts`, typography/card components, and scenes `01`–`09`.
4. Preview in Remotion Studio (`npm run dev`), check pacing & crop, run `bayaan audit` + `bayaan inspect` on the rendered MP4.
