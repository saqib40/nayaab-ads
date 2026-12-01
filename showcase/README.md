# Video showcase

Fresh full-length exports of the primary composition from each project. Open a video link, then use
**Download raw file** to save and watch the MP4 locally; GitHub does not provide an inline player for these
committed files. Cutdowns and individual scene compositions are not duplicated here.

Some films contain rapid cuts or flashing imagery, particularly the Viceland-inspired film.

| Project | Full video | Composition | Timeline | Size / fps |
|---|---|---|---|---|
| [Bruness-inspired typography](../1-bruness-inspired-ad/) | [Watch MP4](videos/bruness-inspired.mp4) | `Main` | 24.20 s | 1920 x 1080 / 30 |
| [Viceland-inspired type](../2-viceland-inspired/) | [Watch MP4](videos/viceland-inspired.mp4) | `MyComp` | 5.00 s | 1080 x 1080 / 30 |
| [Cafe montage](../chayoos/remotion-video/) | [Watch MP4](videos/cafe-let-it-rip.mp4) | `Main` | 15.20 s | 1080 x 1920 / 30 |
| [Cafe Droste loop](../chayoos-2/remotion-recreation/) | [Watch MP4](videos/cafe-droste.mp4) | `ChaayosDroste` | 13.60 s | 1080 x 716 / 30 |
| [Doraemon: Ginny](../doraemon-ad/) | [Watch MP4](videos/doraemon-ad.mp4) | `DoraemonAd` | 23.33 s | 1280 x 720 / 24 |
| [Doraemon: Ankit](../doraemon-ad-2/) | [Watch MP4](videos/doraemon-ad-2.mp4) | `DoraemonAd` | 23.33 s | 1280 x 720 / 24 |
| [Joona product launch](../joona-ad/) | [Watch MP4](videos/joona-product-launch.mp4) | `Main60` | 60.00 s | 1920 x 1080 / 30 |
| [Kerala brand film](../kerala/) | [Watch MP4](videos/kerala-brand-film.mp4) | `KeralaBrand` | 30.13 s | 1920 x 1080 / 30 |
| [Nayaab type and particles](../nayaab-ad-1/) | [Watch MP4](videos/nayaab-type-particles.mp4) | `NayaabAd` | 56.00 s | 1920 x 1080 / 60 |
| [Nayaab brand launch](../nayaab-ad-2/) | [Watch MP4](videos/nayaab-brand-launch.mp4) | `NayaabBrandLaunch` | 60.07 s | 1920 x 1080 / 60 |

Exports use H.264, CRF 22, yuv420p, and AAC audio at the compositions' original dimensions and frame rates.
MP4 container durations can be slightly longer than the video timeline because of audio encoding.
All ten exports together are about 58 MiB; no individual file exceeds GitHub's 100 MiB limit.

The Joona export captures the author's current local creative revision. Its source and media edits have not
all been committed, so the linked public source does not yet reproduce that export exactly.

## Render again

From the selected project directory, run `npm ci`, then use its composition ID from the table:

```bash
npx --no-install remotion render src/index.ts COMPOSITION_ID /absolute/path/output.mp4 \
  --codec=h264 --crf=22 --pixel-format=yuv420p --concurrency=2
```

In PowerShell, put the command on one line. Joona also requires `npm run assets` before rendering.
Remotion needs a supported Chrome installation and its system libraries; use `--browser-executable` if Chrome
is already installed outside the default location.

## Bayaan previews

[Bayaan's README gallery](https://github.com/saqib40/bayaan#in-motion) links to these full videos and includes
silent GIF excerpts. Its Nayaab particle preview continues through the four isolated points and holds that
frame for two seconds. Only the GIF is extended; the full 56-second composition is unchanged.

These are rendered project compositions, not standalone reference files. Third-party footage, brands, fonts,
and music retain their owners' rights; this gallery does not grant reuse rights.
