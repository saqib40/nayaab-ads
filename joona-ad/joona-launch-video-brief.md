# Joona Launch Video: Editor Brief (Remotion)

A ~60-second kinetic typography and motion graphics launch video for **Joona**, a free, open-source, local-first voice dictation app for Windows and macOS with strong support for Indian languages.

There is **no voiceover**. The video is carried by typography, music, and two real screen-capture demos with live audio. Build it in **Remotion** (React + TypeScript).

---

## 1. Goals

- **Hook in 3 seconds:** price and RAM pain, with no setup.
- **Make the viewer feel** that this tool was made for how Indians actually speak (code-mixed Hindi/English, 22 languages).
- **Leave them with** one action: download.
- **Audience:** everyone (not only developers). Developer details are kept to a fast montage.

**Tone:** confident, fast, warm. Not corporate, not gimmicky.

---

## 2. Technical Spec

| Item | Value |
|---|---|
| Framework | Remotion (latest stable), TypeScript |
| Resolution | 1920x1080 (16:9) primary |
| Frame rate | 30 fps (use 60 fps only if motion looks choppy on fast type) |
| Duration | ~60 s = 1800 frames at 30 fps (final length follows the music, see 4) |
| Audio | One music track supplied by me, plus two demo audio clips (see 6) |
| Output | H.264 MP4, plus a ProRes or high-bitrate master if easy |

### Suggested project structure

```
public/
  audio/
    music.mp3            <- main track (supplied)
    demo1-voice.wav      <- Hindi/Hinglish demo audio (supplied)
  video/
    demo1-screen.mp4     <- screen capture for demo 1 (supplied)
    demo2-screen.mp4     <- screen capture for demo 2 (supplied)
  fonts/                 <- if not using @remotion/google-fonts
src/
  Root.tsx               <- registers compositions
  Main.tsx               <- full 60s composition, composes the scenes
  timeline.ts            <- ALL timing lives here (single source of truth)
  theme.ts               <- colours, fonts, easing
  scenes/
    Hook.tsx
    Reveal.tsx
    Negatives.tsx
    Demo1.tsx
    Trust.tsx
    Demo2.tsx
    Montage.tsx
    Close.tsx
  components/
    KineticText.tsx      <- reusable word/letter animation
    Keycap.tsx           <- animated keyboard key
    Waveform.tsx         <- audio-reactive waveform
    CloudBadge.tsx
```

### Compositions to register

- `Main60` the full cut (primary deliverable)
- `Cut30` the 30-second social cut
- `Cut15` the 15-second teaser

All three should reuse the same scene components and read from `timeline.ts`, so a timing change updates every cut.

---

## 3. Architecture Rules

1. **All timing is data-driven.** Put every scene's start and duration in `timeline.ts` (in seconds, converted to frames with `fps`). Never hard-code frame numbers inside scene components.
2. **Use `<Sequence>`** for each scene, and `useCurrentFrame()` / `useVideoConfig()` inside scenes.
3. **Use `spring()` and `interpolate()`** for motion. Define shared easings in `theme.ts` so the whole video feels like one system.
4. **Beat sync:** once the music is in, put the beat timestamps in `timeline.ts` as an array (`beats: number[]`, seconds). Key text entrances and cuts should snap to the nearest beat (see 4).
5. **Audio-reactive visuals** (the waveform): use `@remotion/media-utils` (`useAudioData` and `visualizeAudio`) on the demo voice clip.
6. **Music ducking:** use the `volume` callback on `<Audio>` so the music drops to about 15-25% during demo audio and returns after (see 6).
7. **Demo footage:** use `<OffthreadVideo>` for the screen captures, not `<Video>`, for reliable render.
8. **Fonts:** use `@remotion/google-fonts` or local fonts, and wait for load with `delayRender`. **Devanagari support is mandatory** (e.g. Noto Sans Devanagari or Hind) because the demo shows Hindi script.

---

## 4. Music and Beat Sync

I will supply the music. When it arrives:

1. Find the **BPM** and the **big structural moments**: the build, the drop, the peak, the resolve.
2. Write beat timestamps into `timeline.ts`.
3. **Adjust scene durations to fit the track**, not the other way around. The timings in 5 are targets. The real structure should follow the music.
4. The **logo reveal (Act 2) should land on the main drop**, ideally around 8-15 s.
5. If the track is shorter or longer than 60 s, scale the scenes and trim the montage first (see 9).

---

## 5. Script and Scene Breakdown

Times are targets. Snap to beats. **Each text screen holds about 1-1.5 s. Max about 5 words per screen** unless noted.

### Act 1: The problem (0:00-0:08)
*Music: sparse, a single pulse.*

| Beat | Text | Motion |
|---|---|---|
| 1 | Voice typing shouldn't cost | Words land one by one |
| 2 | **$15 a month.** | Number scales up and slams in |
| 3 | Or eat | Quick and quiet |
| 4 | **16 GB of RAM.** | Same slam as beat 2 (mirror it) |

### Act 2: The reveal (0:08-0:15)
*Music: builds, then drops on the logo.*

| Beat | Text | Motion |
|---|---|---|
| 5 | **Joona** | Logo type snaps in **on the drop** |
| 6 | Free · Open source · MIT | Small subtitle fades up beneath |
| 7 | Hold. Speak. | Keycaps press on the beat (see 8), then a waveform |
| 8 | Done. | Text types itself at a blinking cursor |

### Act 3: The negatives (0:15-0:21)
*Music: full beat enters. One cut per hit.*

| Beat | Text |
|---|---|
| 9 | No account. |
| 10 | No subscription. |
| 11 | No word limits. |
| 12 | No telemetry. |
| 13 | **Just your voice.** (the four lines wipe away on this) |

### Act 4: Demo 1, the heart (0:21-0:37)
*Music ducks low so the real audio is heard clearly.*

| Beat | Text / Content | Motion |
|---|---|---|
| 14 | Speak the way you actually talk. | Settles, then shrinks to a caption |
| 15 | *[Hindi + English mixed audio, with screen capture]* | Text appears live as spoken. Waveform reacts to audio |
| 16 | Hindi in. English out. | Devanagari line morphs into English in place |
| 17 | Or Hinglish, in Roman script. | Second quick example |
| 18 | **22 Indian languages.** | Bold, on the music's return |

### Act 5: Trust beat (0:37-0:41)
*Music: soft and steady.*

| Beat | Text | Motion |
|---|---|---|
| 19 | Your voice never leaves your computer. | Slow, calm type |
| 20 | Unless you say so. | Small cloud badge flickers on and off beside it |

### Act 6: Demo 2 (0:41-0:50)
*Music: energy returns.*

| Beat | Text / Content | Motion |
|---|---|---|
| 21 | Select text. | Highlight sweeps across a sentence |
| 22 | Say the change. | Keycaps (Ctrl+Win+Alt / Ctrl+Cmd+Option) plus waveform |
| 23 | *[text rewrites itself in place]* | Screen capture |
| 24 | Light enough for the laptop you already own. **[Under X MB.]** | Number is the hero. **X = placeholder, see 10** |

### Act 7: Provider montage (0:50-0:55)
*Music: peak. Rapid cuts, one name per beat.*

Names only, set as typography. **Do not use brand logos.**

`OpenAI · Anthropic · Gemini · Groq · Ollama · …`

Then hold longer: **Bring your own keys. Or none at all.**

*(Full list if the track allows more beats: OpenAI, Anthropic, Gemini, Groq, OpenRouter, Ollama, Deepgram, ElevenLabs.)*

### Act 8: Close (0:55-1:00)
*Music: resolves.*

| Beat | Text |
|---|---|
| 25 | Every cursor. |
| 26 | Every app. |
| 27 | Every Indian language. |
| 28 | **Joona** |
| 29 | Download for Windows & macOS · [URL placeholder] |

> **Copy note:** the original draft used "Every machine," but Joona is Windows and macOS only, so that line over-claims. The version above (cursor, app, language) is the recommended one. Alt: "Every app. Every language. Every word you say."

---

## 6. Audio Handling

- **Main music:** `public/audio/music.mp3`, played for the full duration.
- **Demo 1 voice clip:** `public/audio/demo1-voice.wav` (or the audio is embedded in the screen capture, to confirm with me). It plays during Act 4 and must be clearly audible.
- **Ducking:** during Act 4 (and Act 6 if its demo has audio), drop music volume to about 0.15-0.25 with a short ramp (~10-15 frames) in and out.
- **Sync demo audio to the on-screen text.** The typed text in the screen capture must visibly match what is spoken. Trim or offset the clip if it drifts.
- Add subtle **UI sound design** if it fits the mix (key press clicks on keycaps, a soft tick as text types). Keep them quiet and beat-aligned. Optional.

---

## 7. Visual Direction

*(Placeholders. Confirm or adjust with me before heavy polish.)*

- **Overall look:** clean, high-contrast typography on a flat or lightly textured background. Avoid clutter.
- **Palette:** [TBD, pick one strong accent colour plus a near-black and an off-white]. Use accent for the key numbers ($15, 16 GB, 22) and the logo.
- **Type:** one display typeface for hero lines plus one clean sans for supporting text. **Must support Devanagari and other Indic scripts**, because demo 1 shows them.
- **Motion principles:**
  - Fast in, quick settle, clean out. Nothing lingers longer than needed.
  - Numbers get the biggest, boldest moves ($15, 16 GB, 22, "Under X MB").
  - Use consistent easing across the whole video.
  - Cuts and entrances land **on the beat**.
- **Keycaps:** realistic-feeling but flat-styled keys that depress with a small scale and shadow shift. Show Windows (Ctrl + Win) first and macOS (Ctrl + Cmd) as a quick swap or second pass.
- **Cloud badge** (Act 5): a tiny icon-plus-label pill that blinks on to show "this dictation left your device," then off. Keep it subtle.

---

## 8. Components to Build

- **`KineticText`**: word-by-word and letter-by-letter reveals, with scale, slide, and fade variants. Takes `startFrame` and a variant name.
- **`Keycap`**: props for label, pressed frame, and optional modifier combos. Windows and macOS variants.
- **`Waveform`**: audio-reactive bars using `visualizeAudio`, tied to the demo clip.
- **`ScriptMorph`** (Act 4, beat 16): a Devanagari line transitioning into the English translation in place. Cross-fade with a vertical slide is fine.
- **`CloudBadge`**: described in 7.
- **`NumberSlam`**: for $15, 16 GB, 22, and the MB figure.

---

## 9. Cutdowns

### Cut30 (social, 30 s)
Hook (beats 1-4) -> Joona reveal (5-6) -> Hold/Speak/Done (7-8) -> Negatives (9-12, three lines) -> **one** short demo clip (about 6 s) -> "22 Indian languages" -> Close.

### Cut15 (teaser, 15 s)
Hook -> Joona -> keycaps and text appearing -> "22 Indian languages." -> Download.

### Trimming the 60 s if the track runs short
In this order: (1) trust beat to a single line, (2) montage to 5-6 names, (3) negatives to three lines.

Also deliver **9:16** and **1:1** variants if time allows. Keep text inside the safe zones. This is a nice-to-have, not required for v1.

---

## 10. Open Items and Placeholders

Things I still need to provide or decide. **Do not invent these. Leave a clearly marked placeholder.**

- [ ] Music track (and its BPM/beat map)
- [ ] Demo 1 audio and screen capture
- [ ] Demo 2 screen capture
- [ ] Logo file and final brand palette
- [ ] Real memory figure for "Under X MB"
- [ ] Download URL / GitHub link for the end card
- [ ] Final decision on the close line ("Every app" version vs. alternatives)
- [ ] Whether Sarvam should be credited on screen (default: no, to keep the privacy message clean)

---

## 11. Accuracy Guardrails

These claims come from the product README and must stay accurate:

- **Local by default.** Transcription runs on-device. Voice only leaves the computer if the user **opts in** to a cloud provider.
- **Sarvam (Indian languages) is opt-in cloud.** Do not present Indian-language support as fully offline.
- **Platforms:** Windows and macOS only. Do not imply Linux or "every machine."
- **No account, no subscription, no word limits, no telemetry.**
- **Free and MIT licensed.**
- Provider names appear as **text only**. Do not use their logos.

---

## 12. Deliverables

1. `Main60` render (MP4, 1920x1080)
2. `Cut30` and `Cut15` renders
3. The Remotion project, runnable with `npm i && npm run dev` (Remotion Studio) and `npx remotion render`
4. A short README noting how to change timings (`timeline.ts`) and swap the music

**Order of work:** get the Act 1-2 hook and reveal working with the real music first and send a preview before building the rest. Early feedback on feel and pacing is more valuable than a finished-but-off-target full cut.
