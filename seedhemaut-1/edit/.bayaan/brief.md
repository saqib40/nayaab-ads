# Seedhe Maut: "Shuruaat" - Editor Brief (Remotion)

A 32.2-second vertical (9:16) letterboxed cinematic edit built in Remotion using the `DObeY2LkteC` Hinglish spoken-word audio, synced Hinglish lyric captions, and clips downloaded from Seedhe Maut's official YouTube channel (`@SeedheMaut`). Structure, pacing, letterbox framing, and cut cadence follow the `ref` reference (`.bayaan/style-spec.md`).

Voiceover: Yes (spoken-word audio `public/audio/DObeY2LkteC.mp3`). Carried by 4:3 letterboxed Seedhe Maut footage, persistent top hook prompt, and bottom-centered warm-yellow lyric subtitles.

---

## 1. Goals

- **Hook in 3 seconds:** Open on moody Seedhe Maut twilight/atmospheric visuals with the question `"people - why you listen to seedhemaut / why?"` and the opening line `"shuruaat Seedhe Maut se nahi hoti"`.
- **Make the viewer feel:** Introspective urgency — the weight of waiting for permission, inspiration, or a sign, contrasted against Seedhe Maut's raw journey and live energy.
- **Leave them with** one lingering question: `"what are you waiting for?"`.
- **Audience:** DHH / Seedhe Maut listeners, indie/hip-hop fans, creators. **Tone:** Raw, atmospheric, introspective. Not flashy/neon/over-edited.

---

## 2. Technical spec

| Item | Value |
|---|---|
| Framework | Remotion, TypeScript (scaffolded by `bayaan new`) |
| Resolution | 720x1280 (9:16), from `.bayaan/reference/ref/meta.json` |
| Frame rate | 30 fps |
| Duration | 32.233 s = 967 frames (1:1 timeline with reference) |
| Audio | `public/audio/DObeY2LkteC.mp3` (extracted from reel via `yt-dlp`) |
| Output | H.264 MP4 (`edit/out/seedhemaut-edit.mp4`) |

### Assets

| Asset | Path | Status |
|---|---|---|
| Audio | `public/audio/DObeY2LkteC.mp3` | supplied |
| Lyric timings | `DObeY2LkteC_sarvam.json` / `src/lyrics.ts` | supplied |
| Seedhe Maut clips | `public/clips/scene01.mp4` .. `scene13.mp4` (trimmed from `@SeedheMaut` YouTube downloads in `../clips/`) | downloading |
| Fonts | System / `@remotion/google-fonts` Inter | supplied |

---

## 3. Architecture rules

1. **All timing is data-driven** in `src/timeline.ts` and `src/lyrics.ts`; never hard-code frame numbers inside scenes.
2. One `<Sequence>` per scene in `Main.tsx`, plus a persistent `LetterboxOverlay` (top hook prompt + synced lyric captions).
3. Shared palette, fonts, letterbox geometry (`y = 370..910`, `720x540`), and colour grade in `src/theme.ts`.
4. Clips use `<OffthreadVideo>` cropped/scaled to cover the `720x540` 4:3 window with subtle twilight/moody colour grading matching the reference (`contrast`, desaturated cool slate shadows).

---

## 4. Look remap

| Reference role (style spec) | Edit value |
|---|---|
| Background | `#000000` (pure black letterbox surround) |
| Footage colour grade | Cool twilight slate (`contrast(1.06) brightness(0.76) saturate(0.72)`) |
| Header type | `#ffffff`, Inter Bold 700, 32 px, left `40 px`, `y = 216 px` |
| Lyric subtitle | `#e0cc66`, Inter Regular/Medium 500, 19 px, centered at bottom of 4:3 frame (`y = 875 px`) |

---

## 5. Scene breakdown

### Act 1: Hook & Question (0.000–13.333 s)
- `scene01` (`0.000–3.133 s`): Establishing moody wide shot (SMX / dusk stage/cityscape) · `"shuruaat Seedhe Maut se nahi hoti"`
- `scene02` (`3.133–6.500 s`): Wide reflective / atmospheric shot · `"shuruaat"` → `"shuruaat hoti hai ek sawal se"`
- `scene03` (`6.500–9.967 s`): Medium close-up Encore ABJ / Calm portrait · `"toh sawal pucha jaata hai ki"`
- `scene04` (`9.967–13.333 s`): Solitary silhouette / contemplative shot · `"abey kis cheez ka wait kar rahe ho?"` → `"kis cheez ka intezar hai?"`

### Act 2: Escalation & Montage (13.333–21.667 s)
- `scene05` (`13.333–16.800 s`): Group / duo silhouette shot · `"shayad tu wait kar raha hai sahi mauke ka"`
- `scene06` (`16.800–17.867 s`): Quick close-up pressure shot · `"ke kab gharwalo se permission mile"`
- `scene07` (`17.867–18.533 s`): Stage lights / bokeh out-of-focus beat · `"taaki tu wo kar sake jo"`
- `scene08` (`18.533–21.667 s`): Step-blurred motion (`18.533–20.133 s`) cutting to glowing night crowd/lights (`20.133–21.667 s`) · `"tereko zindagi mei humesha se karna hai"`

### Act 3: Release & Final Question (21.667–32.233 s)
- `scene09` (`21.667–23.333 s`): Walking / movement shot · `"ya tu wait kar raha hai"`
- `scene10` (`23.333–27.033 s`): Wide atmospheric introspection · `"ya tu wait kar raha hai inspiration ka?"` → `"apne mental state ke sahi hone ka?"`
- `scene11` (`27.033–28.033 s`): Side-profile silhouette · `"duniya se kisi tareeke ke ishaare ka?"`
- `scene12` (`28.033–29.467 s`): Tight back/shoulder profile · `"duniya se kisi tareeke ke ishaare ka?"`
- `scene13` (`29.467–32.233 s`): Final wide hold / iconic Seedhe Maut frame · `"what are you waiting for?"`

---

## 6. Deliverables

1. Remotion project in `edit/` passing `npm run typecheck` and verified with `bayaan check` / `bayaan diff`.
2. Final rendered MP4 (`edit/out/seedhemaut-edit.mp4` and copied to `seedhemaut-edit.mp4` in workspace root if convenient).
