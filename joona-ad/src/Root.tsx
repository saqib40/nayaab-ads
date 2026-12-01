import {Composition, staticFile} from "remotion";
import {Main} from "./Main";
import {emptyAssets, parseAssets} from "./assets";
import {type CutId, cutDuration, FPS, toFrames} from "./timeline";

const ids: CutId[] = ["Main60", "Cut30", "Cut15", "HookReveal"];

export const Root = () => (
  <>
    {ids.map((cut) => <Composition
      key={cut} id={cut} component={Main}
      durationInFrames={toFrames(cutDuration(cut))} fps={FPS} width={1920} height={1080}
      defaultProps={{cut, assets: emptyAssets}}
      calculateMetadata={async ({props}) => {
        const response = await fetch(staticFile("asset-manifest.json"));
        if (!response.ok) {
          throw new Error(`Asset manifest failed (${response.status}). Run npm run assets.`);
        }
        return {props: {...props, assets: parseAssets(await response.json())}};
      }}
    />)}
  </>
);
