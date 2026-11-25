import assert from "node:assert/strict";
import {test} from "node:test";
import {parseAssets} from "./assets";
import {
  activeCue, demoWindow, getTimeline, musicVolume, nearestBeat, toFrames, type CutId,
} from "./timeline";

test("all cuts cover exactly their required frame ranges without gaps", () => {
  const expected: Record<CutId, number> = {Main60: 1800, Cut30: 900, Cut15: 450, HookReveal: 450};
  for (const [cut, frames] of Object.entries(expected)) {
    let end = 0;
    for (const scene of getTimeline(cut as CutId)) {
      assert.equal(toFrames(scene.start), end);
      assert.ok(scene.duration > 0);
      end += toFrames(scene.duration);
      assert.ok(scene.cues.every((cue) => cue < scene.duration));
    }
    assert.equal(end, frames);
  }
});

test("real beat maps snap cuts and entrances while preserving the final endpoint", () => {
  const map = Array.from({length: 121}, (_, i) => i / 2);
  const timeline = getTimeline("Main60", map);
  for (const scene of timeline) {
    assert.ok(map.includes(scene.start));
    for (const cue of scene.cues) {
      assert.ok(map.includes(scene.start + cue));
    }
  }
  assert.equal(timeline.at(-1)!.start + timeline.at(-1)!.duration, 60);
  assert.equal(nearestBeat(2.24, [2, 2.5]), 2);
  assert.equal(nearestBeat(2.26, [2, 2.5]), 2.5);
  assert.throws(() => nearestBeat(1, [Number.NaN]), /finite/);
  const fractional = getTimeline("Main60", [0, 8.02, 15.01, 21.02, 37.01, 41.02, 50.01, 55.02, 60]);
  for (let i = 1; i < fractional.length; i++) {
    const previous = fractional[i - 1];
    assert.equal(
      toFrames(previous.start) + toFrames(previous.duration),
      toFrames(fractional[i].start),
    );
  }
});

test("short-cut demo timing trims footage and teaser disables it completely", () => {
  const social = getTimeline("Cut30").find((scene) => scene.id === "demo1")!;
  assert.deepEqual(demoWindow(social), {start: 1.5, duration: 6.5});
  const teaser = getTimeline("Cut15").find((scene) => scene.id === "demo1")!;
  assert.equal(demoWindow(teaser), null);
  assert.equal(activeCue(0, teaser), 4);
});

test("music ducks to 20 percent through demos with continuous ramps and returns", () => {
  const windows = [{start: 10, duration: 3}];
  const volumeAt = (seconds: number) => musicVolume(toFrames(seconds), windows);
  assert.equal(volumeAt(9), 0.75);
  assert.ok(Math.abs(volumeAt(9.8) - 0.475) < 1e-9);
  assert.ok(Math.abs(volumeAt(10) - 0.2) < 1e-9);
  assert.ok(Math.abs(volumeAt(13) - 0.2) < 1e-9);
  assert.ok(Math.abs(volumeAt(13.2) - 0.475) < 1e-9);
  assert.equal(volumeAt(14), 0.75);
  assert.equal(musicVolume(300, []), 0.75);
});

test("malformed manifests fail explicitly instead of hiding supplied media", () => {
  assert.throws(() => parseAssets(null), /Invalid asset manifest/);
  assert.throws(() => parseAssets({music: "yes"}), /music/);
});

test("music fades at each cut's ending without changing the earlier ducking", () => {
  for (const duration of [450, 900, 1800]) {
    assert.equal(musicVolume(duration - 25, [], 30, duration), 0.75);
    assert.equal(musicVolume(duration - 13, [], 30, duration), 0.375);
    assert.equal(musicVolume(duration - 1, [], 30, duration), 0);
    assert.equal(musicVolume(duration, [], 30, duration), 0);
  }
  assert.ok(Math.abs(musicVolume(330, [{start: 10, duration: 3}], 30, 1800) - 0.2) < 1e-9);
});
