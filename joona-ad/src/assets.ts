export type Assets = {
  music: boolean;
  demo1Voice: boolean;
  demo1Screen: boolean;
  demo2Screen: boolean;
  logo: boolean;
};

export const emptyAssets: Assets = {
  music: false,
  demo1Voice: false,
  demo1Screen: false,
  demo2Screen: false,
  logo: false,
};

export const media = {
  music: "audio/music.mp3",
  demo1Voice: "audio/demo1-voice.wav",
  demo1Screen: "video/demo1-screen.mp4",
  demo2Screen: "video/demo2-screen.mp4",
  logo: "brand/logo.svg",
};

export function parseAssets(value: unknown): Assets {
  if (typeof value !== "object" || value === null) {
    throw new Error("Invalid asset manifest. Run npm run assets.");
  }
  for (const key of Object.keys(emptyAssets)) {
    if (!(key in value) || typeof Reflect.get(value, key) !== "boolean") {
      throw new Error(`Invalid asset manifest field: ${key}. Run npm run assets.`);
    }
  }
  return {
    music: Reflect.get(value, "music"),
    demo1Voice: Reflect.get(value, "demo1Voice"),
    demo1Screen: Reflect.get(value, "demo1Screen"),
    demo2Screen: Reflect.get(value, "demo2Screen"),
    logo: Reflect.get(value, "logo"),
  };
}
