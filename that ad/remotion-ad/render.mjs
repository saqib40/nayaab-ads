import path from "path";
import { fileURLToPath } from "url";
import { bundle } from "@remotion/bundler";
import {
  openBrowser,
  renderMedia,
  selectComposition,
} from "@remotion/renderer";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const entryPoint = path.relative(
  process.cwd(),
  path.join(__dirname, "src", "index.ts")
);
const outputLocation = path.resolve(__dirname, "..", "nayaab_bangalore_ad.mp4");

async function main() {
  console.log("1. Bundling Remotion project:", entryPoint);
  let lastBundle = -1;
  const serveUrl = await bundle({
    entryPoint,
    ignoreRegisterRootWarning: true,
    onProgress: (progress) => {
      const pct = Math.floor(progress);
      if (pct >= lastBundle + 20 || pct === 100) {
        lastBundle = pct;
        console.log(`Bundle: ${pct}%`);
      }
    },
  });

  console.log("2. Opening Chrome...");
  const browser = await openBrowser("chrome", {
    browserExecutable:
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  });

  try {
    console.log("3. Selecting composition...");
    const composition = await selectComposition({
      serveUrl,
      id: "NayaabBangaloreAd",
      puppeteerInstance: browser,
    });

    console.log(
      `4. Rendering ${composition.durationInFrames} frames (${composition.width}x${composition.height} @ ${composition.fps}fps)...`
    );

    let lastPct = -1;
    await renderMedia({
      composition,
      serveUrl,
      codec: "h264",
      crf: 18,
      concurrency: 4,
      outputLocation,
      puppeteerInstance: browser,
      onProgress: ({ progress, renderedFrames, encodedFrames }) => {
        const pct = Math.floor(progress * 100);
        if (pct >= lastPct + 10) {
          lastPct = pct;
          console.log(
            `Render: ${pct}% (rendered=${renderedFrames}, encoded=${encodedFrames})`
          );
        }
      },
    });

    console.log("5. Render complete:", outputLocation);
  } finally {
    await browser.close({ silent: true });
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
