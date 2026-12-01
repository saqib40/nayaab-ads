import {existsSync, mkdirSync, writeFileSync} from "node:fs";
import {fileURLToPath} from "node:url";

const root = fileURLToPath(new URL("../public/", import.meta.url));
for (const folder of ["audio", "video", "brand"]) {
  mkdirSync(`${root}${folder}`, {recursive: true});
}
const files = {
  music: "audio/music.mp3",
  demo1Voice: "audio/demo1-voice.wav",
  demo1Screen: "video/demo1-screen.mp4",
  demo2Screen: "video/demo2-screen.mp4",
  logo: "brand/logo.svg",
};
const manifest = Object.fromEntries(
  Object.entries(files).map(([key, path]) => [key, existsSync(`${root}${path}`)]),
);
writeFileSync(`${root}asset-manifest.json`, `${JSON.stringify(manifest, null, 2)}\n`);
const missing = Object.entries(manifest).filter(([, available]) => !available);
console.log(
  missing.length
    ? `PLACEHOLDER CUT: missing ${missing.map(([key]) => files[key]).join(", ")}`
    : "All media present. Verify beats, sync, branding, URL, and memory claim before release.",
);
