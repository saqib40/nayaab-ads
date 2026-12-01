import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { GrainOverlay } from "./components/GrainOverlay";
import {
  AccumulationMatrix,
  BottomUpTonightStack,
  CharGridWall,
  ClipSegment,
  ColumnScheduleCard,
  DiagonalCarveDissolution,
  DiagonalWaveRibbon,
  EncyclopediaCard,
  IntroPushApartWordmark,
  InvertedWordmark,
  LineAccumulationOverFootage,
  NowNextLaterMatrix,
  OutroSplitConvergence,
  OverlappingPhotoCard,
  ScatterToGridSnap,
  SingleWordFlash,
  SplitOverSubject,
  TrustCard,
  UtilityCard,
  WordByWordNarrative,
} from "./components/Archetypes";
import { vicelandTheme } from "./theme";

const INTRO_SEGMENTS: ClipSegment[] = [
  { src: "clips/ctr_bus.mp4", from: 0, duration: 43 },
  { src: "clips/ctr_train.mp4", from: 43, duration: 31 },
  { src: "clips/rare_sunset_walk.mp4", from: 74, duration: 44 },
  { src: "clips/rare_opera.mp4", from: 118, duration: 16 },
];

const TONIGHT_CLIPS = [
  "clips/rare_crew_steps.mp4",
  "clips/thol_auto_drive.mp4",
  "clips/rare_lanterns.mp4",
  "clips/ctr_coconut.mp4",
  "clips/rare_musician.mp4",
  "clips/rare_cafe_guy.mp4",
];

const OUTRO_CLIPS = [
  "clips/rare_crew_steps.mp4",
  "images/turf.jpg",
  "clips/thol_yellow_fan.mp4",
  "images/cafe.jpg",
  "clips/rare_musician.mp4",
  "images/park.jpg",
  "clips/ctr_dosa_sizzle.mp4",
  "images/openmic.jpg",
  "clips/rare_cafe_guy.mp4",
  "images/street_crew.jpg",
  "clips/thol_auto_drive.mp4",
  "images/couch.jpg",
  "clips/rare_lanterns.mp4",
  "clips/ctr_coconut.mp4",
];

export const VicelandNayaabAd: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: vicelandTheme.colors.black }}>
      <Audio src={staticFile("audio/viceland_master.wav")} />

      {/* 0..134 (0.0s–5.6s): Continuous live Bengaluru street intro — NAYAAB together -> push apart -> collapse */}
      <Sequence durationInFrames={134}>
        <IntroPushApartWordmark segments={INTRO_SEGMENTS} />
      </Sequence>

      {/* 134..254 (5.6s–10.6s): Binary character-grid wall (stomp drop) */}
      <Sequence from={134} durationInFrames={120}>
        <CharGridWall text="STOP DATING YOUR COFOUNDER" />
      </Sequence>

      {/* 254..326 (10.6s–13.6s): Column-first schedule card (NOISEY: MONTREAL style) */}
      <Sequence from={254} durationInFrames={72}>
        <ColumnScheduleCard
          line1="TURF FOOTBALL:"
          line2="KORAMANGALA"
          line3="NO PASSING"
          timeText="SUN. 7:00A"
          dayIndex={0}
          image="images/turf.jpg"
        />
      </Sequence>

      {/* 326..355 (13.6s–14.8s): Clean punchline card */}
      <Sequence from={326} durationInFrames={29}>
        <SingleWordFlash text="TOUCH GRASS." />
      </Sequence>

      {/* 355..391 (14.8s–16.3s): Bottom-up TONIGHT stack & un-stack over live Bengaluru cuts */}
      <Sequence from={355} durationInFrames={36}>
        <BottomUpTonightStack text="TONIGHT" clips={TONIGHT_CLIPS} />
      </Sequence>

      {/* 391..552 (16.3s–23.0s): Word-by-word accumulation over sizzling dosa -> mid-sentence paper inversion */}
      <Sequence from={391} durationInFrames={161}>
        <WordByWordNarrative
          headerWord="RAHUL"
          rows={[
            ["MOVED", "TO", "HSR"],
            ["KNEW", "NOBODY"],
            ["STALKED", "THEIR", "SPOTIFY"],
            ["SHOWED", "UP", "FOR", "DOSA"],
          ]}
          image="clips/ctr_dosa_sizzle.mp4"
          invertToPaperFrame={42}
          framesPerWord={5}
        />
      </Sequence>

      {/* 552..612 (23.0s–25.5s): Line-by-line accumulation over stage shot */}
      <Sequence from={552} durationInFrames={60}>
        <LineAccumulationOverFootage
          lines={[
            "OPEN MIC:",
            "TRAUMA DUMPING LIVE",
            "INDIRANAGAR",
            "FRI. 8:00P",
          ]}
          image="images/openmic.jpg"
        />
      </Sequence>

      {/* 612..674 (25.5s–28.1s): Clean centered event card (Cubbon Park) */}
      <Sequence from={612} durationInFrames={62}>
        <OverlappingPhotoCard
          line1="CUBBON PARK:"
          line2="THREE GUYS & ONE DOG"
          overlap1="SATURDAY"
          overlap2="10:00 AM"
          image="images/park.jpg"
        />
      </Sequence>

      {/* 674..851 (28.1s–35.45s): Full-presence VIBE CHECK Encyclopedia card */}
      <Sequence from={674} durationInFrames={177}>
        <EncyclopediaCard
          heading="VIBE CHECK"
          body="A Bengaluru survival mechanism that stops you from ending up at a Koramangala cafe with a guy pitching his stealth AI wrapper. Hosts inspect your profile, past photos, Instagram, and Spotify history before letting you near the group chat. If you're normal, you're in. If you're weird, you're not."
        />
      </Sequence>

      {/* 851..923 (35.45s–38.45s): Scatter-to-2x2 snap over deadpan Bengaluru uncles */}
      <Sequence from={851} durationInFrames={72}>
        <ScatterToGridSnap
          letters={["R", "E", "A", "L"]}
          image="clips/ctr_uncles.mp4"
        />
      </Sequence>

      {/* 923..996 (38.45s–41.5s): Diagonal sine-wave ribbon over Tabebuia blossoms */}
      <Sequence from={923} durationInFrames={73}>
        <DiagonalWaveRibbon
          word="VIBES"
          image="clips/thol_tabebuia.mp4"
          paperSwitchFrame={24}
        />
      </Sequence>

      {/* 996..1024 (41.5s–42.67s): Wide-split word over centered subject (G O E S style) */}
      <Sequence from={996} durationInFrames={28}>
        <SplitOverSubject
          leftLetters={["V", "I"]}
          rightLetters={["B", "E"]}
          image="images/tej.jpg"
        />
      </Sequence>

      {/* 1024..1068 (42.67s–44.5s): Stepped trust card (BALLS DEEP style) */}
      <Sequence from={1024} durationInFrames={44}>
        <TrustCard mode="vouched" />
      </Sequence>

      {/* 1068..1138 (44.5s–47.4s): Account Paused punchline */}
      <Sequence from={1068} durationInFrames={70}>
        <TrustCard mode="paused" />
      </Sequence>

      {/* 1138..1176 (47.4s–49.0s): 180° inverted wordmark over chalk kolam */}
      <Sequence from={1138} durationInFrames={38}>
        <InvertedWordmark image="clips/ctr_kolam.mp4" />
      </Sequence>

      {/* 1176..1248 (49.0s–52.0s): Accumulation Matrix over live street cricket */}
      <Sequence from={1176} durationInFrames={72}>
        <AccumulationMatrix word="VOUCH" image="clips/ctr_cricket.mp4" />
      </Sequence>

      {/* 1248..1320 (52.0s–55.0s): Diagonal triangle carve dissolution over golden CTR dosas */}
      <Sequence from={1248} durationInFrames={72}>
        <DiagonalCarveDissolution
          text="NO WEIRD VIBES · BENGALURU"
          image="clips/ctr_dosa_plated.mp4"
        />
      </Sequence>

      {/* 1320..1404 (55.0s–58.5s): NOW / NEXT / LATER matrix */}
      <Sequence from={1320} durationInFrames={84}>
        <NowNextLaterMatrix
          items={[
            {
              col: "NOW",
              title: "Biryani & Yap",
              area: "HSR Layout",
              image: "images/couch.jpg",
            },
            {
              col: "NEXT",
              title: "Filter Coffee",
              area: "Indiranagar",
              image: "images/cafe.jpg",
            },
            {
              col: "LATER",
              title: "Zero Regrets",
              area: "Koramangala",
              image: "images/neon_cafe.jpg",
            },
          ]}
        />
      </Sequence>

      {/* 1404..1452 (58.5s–60.5s): Utility CTA Card */}
      <Sequence from={1404} durationInFrames={48}>
        <UtilityCard line1="NAYAAB.APP" line2="NOT A DATING APP." />
      </Sequence>

      {/* 1452..1584 (60.5s–66.0s): Live B-roll + Nayaab photos convergence -> silence end slam -> logo -> black */}
      <Sequence from={1452} durationInFrames={132}>
        <OutroSplitConvergence clips={OUTRO_CLIPS} />
      </Sequence>

      {/* Subtle 24fps documentary film grain */}
      <GrainOverlay opacity={0.05} />
    </AbsoluteFill>
  );
};
