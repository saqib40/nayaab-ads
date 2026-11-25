# Joona launch video

Remotion + React + TypeScript. **This is a placeholder cut, not a finished ad.**
The supplied `final audio.m4a` is used as background music. A 320 kbps MP3 copy
at `public/audio/music.mp3` enables Studio playback in browsers without AAC/M4A
decoding support. The original is unchanged; there is no time stretching.
Demo recordings, logo and final download URL are
still missing. The film labels those placeholders and illustrative script examples.
The memory card uses the user-supplied claim **Under 50 MB**.
There is no synthetic voiceover or fabricated demo footage.
The white/lavender base, saturated hero palette and typographic logo are provisional.

## Visual direction

The supplied Saaras reference informs the overall feel, not the content:
editorial serif headlines, restrained sans-serif captions, generous white space,
lavender/peach gradient hero cards, gentle masked-feeling text reveals, and
floating sculptural accents. Joona uses an original animated voice-halo motif;
no reference footage, audio, logos, or graphics are embedded in the renders.
The previous oversized slams and heavy keycap shadows are replaced by small
scale settles, short vertical drifts, soft dissolves, and pale floating cards.
Short negatives, provider names and closing lines use quicker reveals.
Exits occupy at most 20% of a shot so brief cards remain readable:
hook typography lifts upward, reveal/memory cards move left, the negatives
move right, and provider names alternate left/right. Language cards lift away;
demo playback remains stationary. Privacy and the final download card use a
quiet fade, not a directional move. Exits accelerate only near the cut,
leaving the rest of each shot still for reading.
Scene labels and progress rules are removed from the picture, while the WIP
notice and all accuracy/placeholder labels remain.

The short Bulbul reference adds a second gear: monochrome hook cards,
oversized travelling numbers and Joona wordmarks, saturated magenta/coral/indigo
hero fields with subtle procedural grain, and coloured rules that draw outward
as words accumulate. "Hold." leads "Speak."; the four "No..." promises build
into a list before "Just your voice.", and the closing "Every..." lines build
together before the download card.

The introduction now begins with a dedicated edge-cropped, black-on-white
Joona wordmark pan: its enormous size stays constant while it travels left
across the entire frame. It cuts to the smaller white-on-colour identity card,
rather than shrinking into place. `motion.namePanShare` sets the share of the
first reveal shot spent on this pan. Reveal cue overrides reserve enough time
for it in both short cuts without changing any overall cut length.

Colour fields hold, then blend over 0.75s; there is no rapid strobe/rainbow flash.
A dark scrim keeps small white captions readable over the bright washes.
Only hook/reveal/close get the high-energy treatment. Demo footage, language
qualifiers and the privacy section retain the calmer white/lavender layout.
Reference media is used for analysis only, not included in the film.

The three cut lengths, factual copy, media offsets and ducking are unchanged.
`theme.ts` owns the palette and easing; `motion` in `timeline.ts` owns reveal,
exit, halo rotation/breathing and script-morph timings.

## Connected product interactions and required Joona assets

The oversized introduction remains. Hold/Speak/Done is now one continuous
sequence: shortcut keys press and contract into a listening pill, the surrounding
surface expands into a text field, and a cursor inserts "Done." without a cut.
This sequence is visibly labelled **ILLUSTRATIVE INTERACTION** until it can be
matched to actual Joona UI. The pill does not invent a reactive waveform when
voice audio is absent.

The missing-demo cards contain explicitly **ILLUSTRATIVE UI**, not purported
product footage. Dictation types sample Hinglish into generic Notes/Email/Document
contexts while keeping the listening pill fixed. Rewrite sweeps a selection,
shows the illustrative request "Make this more polite.", and replaces the text
in place. Supplied recordings automatically replace these illustrations using
the existing media paths. Recorded speech/text synchronisation still requires
the real assets; the illustrative text is not claimed to match any recording.
The close now builds "Your voice. / Any text field. / Free. No word limits."

Language messaging is **Any Indian language**, not a Hindi/Hinglish-only
positioning or a fixed language count. Existing Hindi/English/Hinglish samples
are explicitly labelled examples, not the extent of support. The negatives
sequence omits the telemetry claim and retains its original overall duration.

Still needed from you:

- `public/video/demo1-screen.mp4`: real dictation in an Indian language, showing the
  shortcut, Joona's actual listening UI, and insertion into a text field.
- `public/audio/demo1-voice.wav`: matching speech, or extract it from the capture.
- `public/video/demo2-screen.mp4`: select text, speak a rewrite request, show the
  actual replacement. Include its audio in the recording.
- A capture or screenshot of Joona's real listening/status indicator and the
  Windows/macOS shortcut states, to replace/confirm the illustrative UI styling.
- `public/brand/logo.svg`: final logo; the current wordmark is provisional.
- The final download URL for `release.downloadUrl`.

All missing-media slots remain visibly labelled, even when final approval is
enabled. No competitor screenshots, logos, application icons or audio are used.

## Run and render

```sh
npm i
npm run dev
npm run typecheck
npm test
npm run render:all
```

Studio contains `Main60` (60s), `Cut30` (30s), `Cut15` (15s), and
`HookReveal` (15s, Acts 1–2 for early review). All are 1920×1080 at 30fps.
Renders go to `out/`, H.264 at CRF 16. Optional ProRes master:
`npm run render:master` (much larger).

Render one composition:

```sh
npm run render -- Cut15 out/joona-cut15.mp4
# Equivalent, after npm run assets:
npx remotion render src/index.ts Main60 out/joona-main60.mp4
```

Remotion downloads its browser on the first render. Font loaders wait for
Instrument Serif, Manrope and Noto Sans Devanagari, including the Devanagari subset.
First rendering needs network access for those fonts. Additional Indic scripts
need their matching Noto font before inserting examples in those scripts.

## Supply assets

Use these exact paths:

| File | Purpose |
| --- | --- |
| `public/audio/music.mp3` | Browser-compatible copy of the supplied 66.73-second background track |
| `public/audio/demo1-voice.wav` | Indian-language demo voice, optional if embedded |
| `public/video/demo1-screen.mp4` | Real dictation screen capture |
| `public/video/demo2-screen.mp4` | Real rewrite capture, including its audio |
| `public/brand/logo.svg` | Final supplied logo |

Run `npm run assets` after swapping files; dev, bundle and render scripts do
this automatically. The generated manifest prevents requests for missing media.
Present-but-invalid media raises Remotion's media error; it is not silently hidden.
Demo 1 embedded audio is muted only when the separate voice file exists.
If demo 1 voice is embedded, extract it to the WAV path to enable the reactive
waveform. Demo 2 uses embedded audio. Supply clips long enough for each cut's
playback window; short files must be retimed rather than treated as complete demos.

To replace the soundtrack from an M4A source (requires FFmpeg):

```sh
ffmpeg -i "final audio.m4a" -vn -c:a libmp3lame -b:a 320k public/audio/music.mp3
npm run assets
```

Reload Studio after replacing media. Its speaker control must be unmuted.

## Timing and music sync

**Every timing value lives in `src/timeline.ts`.**

- `sceneData`: primary scene durations and local cue timestamps, in seconds.
- `cuts`: scene selection/durations and optional local cue overrides.
  Shared cues scale with scene length; the demo gets deliberate cutdown overrides.
  A negative cue disables a shot (the teaser shows only the language hero).
- `beats`: actual measured music timestamps, initially empty. There is no
  invented BPM. Scene cuts and entrances snap to the nearest supplied beat;
  the final endpoint stays at the selected cut's duration.
- `demo`: source offsets and maximum playback lengths. Match separate voice
  audio and screen recording before supplying them; both use the same offset.
  Playback windows come from the scene cues, not hard-coded frame positions.
- `motion`: entrance, stagger, exit, keyboard and duck ramp durations.
- `release`: verified `memoryMb`, `downloadUrl`, and final approval toggle.

The supplied 66.73-second track starts at zero in every cut. The main video
remains 60 seconds, and the short cuts remain 30 and 15 seconds, as requested.
Playback ends with each composition; `motion.musicFadeOut` applies a 0.8-second
fade reaching zero on the last frame. The unused tail is trimmed, not sped up.
Beat-map authoring and musical retiming remain pending; this is a soundtrack
placement pass, not a claim that the typography is beat-synced.
Identify BPM, build, drop, peak and resolve before entering a verified beat map.
Review `HookReveal` **with the real music before further polish**.
Trim trust, montage, then negatives if needed, as in the editor brief.
Music ramps from 75% to 20% around audible demos, over 0.4s on either side.
The cuts reuse the same music from its beginning; choose appropriate edits of the
track for final short cuts rather than expecting automatic musical rearrangement.

## Release checklist

- Supply both real demos; validate speech/text sync and audio levels.
- Replace illustrative Hindi/English/Hinglish copy with the recorded examples.
- Approve palette/logo, close copy and download URL; validate the supplied Under 50 MB claim before release.
- Preserve the explicit **opt-in cloud** qualification for Indian languages.
- Windows/macOS only; provider names are text, never brand logos.
- Confirm final pacing and beat sync in each cut.
- Only then set `release.approved = true` to remove the WIP label.

Vertical and square layouts are deferred, as permitted for v1 in the brief.
