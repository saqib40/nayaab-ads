# Aluva Demo Ad (Remotion + Bayaan)

A ~122-second (1920x1080 @ 30 fps) Vox-style editorial explainer and product demo video for **Aluva**, scaffolded with [bayaan](https://github.com/saqib40/bayaan).

## Structure

- `src/timeline.ts` — Single source of timing truth (`act01`–`act07`, 3,666 frames @ 30 fps, 108 BPM beat grid).
- `src/theme.ts` — Aluva light/dark palette merged with Vox highlighter/ink accents, `Inter`, `Newsreader`, and `IBM Plex Mono` fonts, plus `onTwos()` 15 fps stepped cutout motion helper.
- `src/components/VoxPrimitives.tsx` — Reusable Vox visual building blocks (`PaperBackdrop`, `PaperCutout`, `HighlighterSweep`, `InkStroke`, `ResearchPaperCard`, `PresenterCard`, `PhoneMockup`, `PaperSlideWipe`).
- `src/scenes/Act01Gap.tsx` .. `Act07EndCard.tsx` — Scene components corresponding to each narration act.
- `public/clips/` — Un-mirrored, audio-normalized (`-16 LUFS`, 30 fps) presenter clips (`clip1.mp4`, `clip2.mp4`, `clip3.mp4`, `clip5.mp4`, `clip6.mp4`, `clip7.mp4`).
- `public/app/` — Live Android captures pulled via `adb` from `app.aluva.readiness`.
- `public/audio/` — Royalty-free 108 BPM marimba/pulse underscore (`underscore.wav`) and tactile paper/tap/highlighter SFX.

## Commands

```bash
npm install
npm run dev        # Open Remotion Studio
npm run typecheck  # TypeScript check
npm run render     # Render out/aluva-ad.mp4
```

## Customizing timing or music

- Adjust act durations or `from` offsets in `src/timeline.ts`.
- Replace `public/audio/underscore.wav` (keep `-16` to `-22 dB` ducking curve in `src/Main.tsx`).
- To add a voice recording for the first two sentences of paragraph 3, drop the clip into `public/clips/` and update `act03a` in `src/timeline.ts` and `src/scenes/Act03aProtocol.tsx`.
