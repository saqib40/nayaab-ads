# video

Remotion recreation of the `video` reference, scaffolded by [bayaan](https://github.com/saqib40/bayaan).

- `src/timeline.ts` is the single source of timing truth: one entry per detected scene, with its
  reference range (`refRange`, seconds) for 1:1 diffing, plus the reference beats in frames.
- `src/theme.ts` holds the reference palette and placeholder fonts/easing.
- `src/scenes/SceneNN.tsx` are stubs; each names the reference range and frames to study.
- `.bayaan/reference/video/` is the analysis workspace (frames, scenes, beats, palette).

```bash
npm install
npm run dev        # Remotion Studio
npm run typecheck
npm run render     # out/video.mp4
```

Remotion is free for individuals and companies of up to three people; larger companies need a
Remotion company license: https://remotion.dev/license
