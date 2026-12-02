export const CANVAS_WIDTH = 1920;
export const CANVAS_HEIGHT = 1080;
export const FPS = 24;
export const TOTAL_FRAMES = 1479; // 61.64s matching fluent bulbul:v4-flash audio

export interface VideoShot {
  from: number;
  to: number;
  clip?: string; // undefined => pure #000000 blackout card
  startFrom?: number;
  playbackRate?: number;
  scrim?: number;
  zoomStart?: number;
  zoomEnd?: number;
}

export interface TextSpan {
  text: string;
  variant?: "bold" | "italic" | "condensed" | "hollow";
  size?: number;
  kern?: string;
}

export interface TextBlock {
  id: string;
  from: number;
  to: number;
  x: string;
  y: string;
  anchor?: "center" | "topLeft" | "topRight" | "bottomLeft" | "bottomRight";
  align?: "center" | "left" | "right";
  pop?: boolean;
  spans: TextSpan[];
}

export const VIDEO_SHOTS: VideoShot[] = [
  // Hook Part A (0.00s - 3.04s -> frames 0 - 73)
  { from: 0, to: 73, clip: "clips/c01_church_st_night.mp4", startFrom: 0.4, scrim: 0.22, zoomStart: 1.0, zoomEnd: 1.03 },

  // Hook Part B (3.04s - 8.25s -> frames 73 - 198)
  { from: 73, to: 118, clip: "clips/c02_mg_road_crowd.mp4", startFrom: 0.2, scrim: 0.25, zoomStart: 1.02, zoomEnd: 1.05 },
  { from: 118, to: 162, clip: "clips/c03_blr_walk_pov.mp4", startFrom: 0.2, scrim: 0.25, zoomStart: 1.0, zoomEnd: 1.03 },
  { from: 162, to: 198, clip: "clips/c06_blr_traffic_bike.mp4", startFrom: 0.2, scrim: 0.28, zoomStart: 1.0, zoomEnd: 1.04 },

  // Step 1 Intro (8.25s - 14.38s -> frames 198 - 345)
  { from: 198, to: 223 }, // BLACKOUT: STEP 1:
  { from: 223, to: 260, clip: "clips/c05_ind_app_tap.mp4", startFrom: 0.1, scrim: 0.28, zoomStart: 1.0, zoomEnd: 1.04 },
  { from: 260, to: 306, clip: "clips/c06_blr_traffic_bike.mp4", startFrom: 1.6, scrim: 0.28, zoomStart: 1.0, zoomEnd: 1.03 },
  { from: 306, to: 345, clip: "clips/c03_blr_walk_pov.mp4", startFrom: 2.0, scrim: 0.28, zoomStart: 1.0, zoomEnd: 1.03 },

  // Step 1 Montage: Software in Between (14.38s - 24.75s -> frames 345 - 594)
  { from: 345, to: 418, clip: "clips/c07_blr_auto_pov.mp4", startFrom: 0.2, scrim: 0.25, zoomStart: 1.0, zoomEnd: 1.03 },
  { from: 418, to: 460, clip: "clips/c08_blr_auto_fast.mp4", startFrom: 0.2, scrim: 0.24, zoomStart: 1.02, zoomEnd: 1.06 },
  { from: 460, to: 496, clip: "clips/c09_blinkit_delivery.mp4", startFrom: 0.2, scrim: 0.26, zoomStart: 1.0, zoomEnd: 1.04 },
  { from: 496, to: 526, clip: "clips/c10_zepto_bag.mp4", startFrom: 0.2, scrim: 0.28, zoomStart: 1.0, zoomEnd: 1.04 },
  { from: 526, to: 562, clip: "clips/c11_ind_chores_maid.mp4", startFrom: 0.2, scrim: 0.28 },
  { from: 562, to: 594, clip: "clips/c12_ind_livingroom_app.mp4", startFrom: 0.2, scrim: 0.30 },

  // Step 1: Luma, Bumble, Tinder, Hinge (24.75s - 32.71s -> frames 594 - 785)
  { from: 594, to: 634, clip: "clips/c05_ind_app_tap.mp4", startFrom: 0.1, scrim: 0.30 },
  { from: 634, to: 646, clip: "clips/c15_hinge_ind_prompt.mp4", startFrom: 0.2, scrim: 0.34 },
  { from: 646, to: 658, clip: "clips/c14_bumble_ind_cab.mp4", startFrom: 0.2, scrim: 0.34 },
  { from: 658, to: 670, clip: "clips/c13_tinder_ind_card.mp4", startFrom: 0.2, scrim: 0.34 },
  { from: 670, to: 684, clip: "clips/c16_hinge_ind_guy.mp4", startFrom: 0.2, scrim: 0.34 },
  { from: 684, to: 734, clip: "clips/c17_blr_badge_tap.mp4", startFrom: 0.2, scrim: 0.30, zoomStart: 1.0, zoomEnd: 1.04 },
  { from: 734, to: 785, clip: "clips/c18_blr_amz_desk.mp4", startFrom: 0.2, scrim: 0.30, zoomStart: 1.0, zoomEnd: 1.03 },

  // Hard Drop Punchline (32.71s - 37.67s -> frames 785 - 904)
  { from: 785, to: 822 }, // BLACKOUT: Clearly it isn't.
  { from: 822, to: 862, clip: "clips/c20_blr_cab_traffic.mp4", startFrom: 0.2, scrim: 0.30 },
  { from: 862, to: 904, clip: "clips/c21_ind_couch_tired.mp4", startFrom: 0.2, scrim: 0.30 },

  // Step 2: Uninstall (37.67s - 45.00s -> frames 904 - 1080)
  { from: 904, to: 932, clip: "clips/c19_blr_cafe_barista.mp4", startFrom: 0.2, scrim: 0.34 },
  { from: 932, to: 960, clip: "clips/c05_ind_app_tap.mp4", startFrom: 0.1, scrim: 0.34 },
  { from: 960, to: 1080, clip: "clips/c22_rain_monsoon.mp4", startFrom: 0.3, scrim: 0.30, zoomStart: 1.0, zoomEnd: 1.05 },

  // Step 3: Nayaab + Outro Song Montage (45.00s - 61.64s -> frames 1080 - 1479)
  { from: 1080, to: 1124 }, // BLACKOUT: STEP 3: -> NAYAAB.
  { from: 1124, to: 1164, clip: "clips/c23_chaayos_enter.mp4", startFrom: 0.2, scrim: 0.24, zoomStart: 1.0, zoomEnd: 1.04 },
  { from: 1164, to: 1204, clip: "clips/c25_chai_tandoori.mp4", startFrom: 0.2, scrim: 0.24, zoomStart: 1.0, zoomEnd: 1.04 },
  { from: 1204, to: 1244, clip: "clips/c26_redlabel_tray.mp4", startFrom: 0.8, scrim: 0.26, zoomStart: 1.0, zoomEnd: 1.03 },
  { from: 1244, to: 1278, clip: "clips/c28_chaayos_tray.mp4", startFrom: 0.2, scrim: 0.26 },
  { from: 1278, to: 1308, clip: "clips/c29_chaayos_polo.mp4", startFrom: 0.2, scrim: 0.26 },

  // Outro Rock Chorus Rapid Cuts (54.50s - 58.25s = frames 1308 - 1398)
  { from: 1308, to: 1321, clip: "clips/c30_chai_tapri_qr.mp4", startFrom: 0.2, scrim: 0.22 },
  { from: 1321, to: 1334, clip: "clips/c24_chai_kulhad_pour.mp4", startFrom: 0.2, scrim: 0.22 },
  { from: 1334, to: 1347, clip: "clips/c31_bumble_cafe_friends.mp4", startFrom: 0.2, scrim: 0.22 },
  { from: 1347, to: 1360, clip: "clips/c32_kolkata_chai_friends.mp4", startFrom: 0.2, scrim: 0.22 },
  { from: 1360, to: 1373, clip: "clips/c33_chaicafe_smiles.mp4", startFrom: 0.2, scrim: 0.22 },
  { from: 1373, to: 1386, clip: "clips/c34_chai_vendor_hand.mp4", startFrom: 0.2, scrim: 0.22 },
  { from: 1386, to: 1398, clip: "clips/c27_redlabel_friends.mp4", startFrom: 0.2, scrim: 0.22 },

  // Final Blackout End Card (58.25s - 61.64s)
  { from: 1398, to: TOTAL_FRAMES }, // BLACKOUT: nayaab.
];

export const TEXT_BLOCKS: TextBlock[] = [
  // 1. Hook A
  {
    id: "hook_a1",
    from: 2,
    to: 35,
    x: "50%",
    y: "50%",
    spans: [{ text: "Bangalore...", variant: "bold", size: 84 }],
  },
  {
    id: "hook_a2",
    from: 35,
    to: 55,
    x: "50%",
    y: "50%",
    pop: false,
    spans: [{ text: "Bangalore, but you want to", variant: "bold", size: 80 }],
  },
  {
    id: "hook_a3",
    from: 55,
    to: 73,
    x: "50%",
    y: "50%",
    pop: false,
    spans: [{ text: "Bangalore, but you want to meet people.", variant: "bold", size: 80 }],
  },

  // 2. Hook B
  {
    id: "hook_b1",
    from: 75,
    to: 94,
    x: "50%",
    y: "50%",
    spans: [{ text: "There are people", variant: "bold", size: 82 }],
  },
  {
    id: "hook_b2",
    from: 94,
    to: 118,
    x: "50%",
    y: "50%",
    pop: false,
    spans: [{ text: "There are people all around you,", variant: "bold", size: 80 }],
  },
  {
    id: "hook_b3",
    from: 118,
    to: 140,
    x: "50%",
    y: "50%",
    spans: [{ text: "but you still want to meet", variant: "bold", size: 80 }],
  },
  {
    id: "hook_b4",
    from: 140,
    to: 162,
    x: "50%",
    y: "50%",
    spans: [{ text: "PEOPLE", variant: "condensed", size: 320, kern: "-0.04em" }],
  },
  {
    id: "hook_b5_top",
    from: 162,
    to: 198,
    x: "50%",
    y: "31%",
    spans: [{ text: "LIKE,", variant: "bold", size: 60 }],
  },
  {
    id: "hook_b5_main",
    from: 162,
    to: 198,
    x: "50%",
    y: "56%",
    spans: [{ text: "YOUR PEOPLE.", variant: "condensed", size: 300, kern: "-0.045em" }],
  },

  // 3. Step 1 Intro
  {
    id: "step1_black",
    from: 198,
    to: 223,
    x: "50%",
    y: "50%",
    spans: [{ text: "STEP 1:", variant: "condensed", size: 280, kern: "-0.04em" }],
  },
  {
    id: "step1_saas",
    from: 223,
    to: 262,
    x: "50%",
    y: "50%",
    spans: [
      { text: "you get on ", variant: "bold", size: 86 },
      { text: "SaaS.", variant: "italic", size: 90 },
    ],
  },
  {
    id: "step1_city",
    from: 262,
    to: 345,
    x: "11%",
    y: "35%",
    anchor: "topLeft",
    align: "left",
    spans: [{ text: "Everyone does in this city,", variant: "bold", size: 74 }],
  },
  {
    id: "step1_everything",
    from: 315,
    to: 345,
    x: "88%",
    y: "66%",
    anchor: "bottomRight",
    align: "right",
    spans: [
      { text: "for ", variant: "bold", size: 74 },
      { text: "everything.", variant: "italic", size: 78 },
    ],
  },

  // 4. Step 1 Montage
  {
    id: "s1_awkward",
    from: 345,
    to: 380,
    x: "50%",
    y: "50%",
    spans: [
      { text: "Everything here is ", variant: "bold", size: 78 },
      { text: "awkward", variant: "italic", size: 82 },
    ],
  },
  {
    id: "s1_software",
    from: 380,
    to: 418,
    x: "50%",
    y: "50%",
    spans: [{ text: "unless software comes in between.", variant: "bold", size: 76 }],
  },
  {
    id: "s1_auto_lbl",
    from: 418,
    to: 460,
    x: "10%",
    y: "28%",
    anchor: "topLeft",
    align: "left",
    spans: [{ text: "Step 1:", variant: "bold", size: 54 }],
  },
  {
    id: "s1_auto",
    from: 418,
    to: 460,
    x: "50%",
    y: "54%",
    spans: [{ text: "CAN'T HAIL AN AUTO,", variant: "condensed", size: 225, kern: "-0.04em" }],
  },
  {
    id: "s1_groceries",
    from: 460,
    to: 526,
    x: "8%",
    y: "42%",
    anchor: "topLeft",
    align: "left",
    spans: [{ text: "can't buy groceries,", variant: "bold", size: 76 }],
  },
  {
    id: "s1_maid",
    from: 496,
    to: 526,
    x: "92%",
    y: "62%",
    anchor: "bottomRight",
    align: "right",
    spans: [{ text: "can't get a maid,", variant: "bold", size: 76 }],
  },
  {
    id: "s1_clean",
    from: 526,
    to: 562,
    x: "50%",
    y: "50%",
    spans: [{ text: "can't clean your house", variant: "bold", size: 80 }],
  },
  {
    id: "s1_app_between",
    from: 562,
    to: 594,
    x: "50%",
    y: "50%",
    spans: [
      { text: "without an ", variant: "bold", size: 78 },
      { text: "app", variant: "italic", size: 84 },
      { text: " in between.", variant: "bold", size: 78 },
    ],
  },

  // 5. Luma, Bumble, Tinder, Hinge
  {
    id: "s1_naturally",
    from: 594,
    to: 634,
    x: "50%",
    y: "50%",
    spans: [{ text: "So naturally, you get on", variant: "bold", size: 80 }],
  },
  {
    id: "app_luma",
    from: 634,
    to: 646,
    x: "50%",
    y: "50%",
    spans: [{ text: "LUMA", variant: "condensed", size: 320, kern: "-0.04em" }],
  },
  {
    id: "app_bumble",
    from: 646,
    to: 658,
    x: "50%",
    y: "50%",
    spans: [{ text: "BUMBLE", variant: "condensed", size: 320, kern: "-0.04em" }],
  },
  {
    id: "app_tinder",
    from: 658,
    to: 670,
    x: "50%",
    y: "50%",
    spans: [{ text: "TINDER", variant: "condensed", size: 320, kern: "-0.04em" }],
  },
  {
    id: "app_hinge",
    from: 670,
    to: 684,
    x: "50%",
    y: "50%",
    spans: [{ text: "HINGE", variant: "condensed", size: 320, kern: "-0.04em" }],
  },
  {
    id: "s1_guys",
    from: 684,
    to: 734,
    x: "50%",
    y: "50%",
    spans: [{ text: "built by guys who treat human connection", variant: "bold", size: 72 }],
  },
  {
    id: "s1_opt_top",
    from: 734,
    to: 785,
    x: "50%",
    y: "35%",
    spans: [{ text: "like an", variant: "bold", size: 64 }],
  },
  {
    id: "s1_opt_main",
    from: 734,
    to: 785,
    x: "50%",
    y: "55%",
    spans: [{ text: "OPTIMIZATION PROBLEM.", variant: "condensed", size: 205, kern: "-0.045em" }],
  },

  // 6. Deadpan Punchline
  {
    id: "punch_isnt",
    from: 785,
    to: 822,
    x: "50%",
    y: "50%",
    spans: [
      { text: "Clearly it ", variant: "bold", size: 88 },
      { text: "isn't.", variant: "italic", size: 92 },
    ],
  },
  {
    id: "punch_very",
    from: 822,
    to: 854,
    x: "50%",
    y: "50%",
    spans: [{ text: "And very clearly,", variant: "bold", size: 82 }],
  },
  {
    id: "punch_city",
    from: 854,
    to: 904,
    x: "50%",
    y: "50%",
    spans: [{ text: "it doesn't work in this city.", variant: "bold", size: 82 }],
  },

  // 7. Step 2: Uninstall
  {
    id: "s2_head",
    from: 904,
    to: 932,
    x: "50%",
    y: "50%",
    spans: [{ text: "STEP 2:", variant: "condensed", size: 280, kern: "-0.04em" }],
  },
  {
    id: "s2_un_lbl",
    from: 932,
    to: 965,
    x: "10%",
    y: "27%",
    anchor: "topLeft",
    align: "left",
    spans: [{ text: "Step 2:", variant: "bold", size: 54 }],
  },
  {
    id: "s2_uninstall",
    from: 932,
    to: 965,
    x: "50%",
    y: "54%",
    spans: [{ text: "UNINSTALL.", variant: "condensed", size: 300, kern: "-0.04em" }],
  },
  {
    id: "s2_everything",
    from: 965,
    to: 1012,
    x: "50%",
    y: "50%",
    spans: [
      { text: "You uninstall ", variant: "bold", size: 80 },
      { text: "everything.", variant: "italic", size: 84 },
    ],
  },
  {
    id: "s2_myth",
    from: 1012,
    to: 1080,
    x: "50%",
    y: "50%",
    spans: [
      { text: "accept ", variant: "bold", size: 78 },
      { text: "your people", variant: "italic", size: 82 },
      { text: " is a myth.", variant: "bold", size: 78 },
    ],
  },

  // 8. Step 3: Nayaab
  {
    id: "s3_head",
    from: 1080,
    to: 1104,
    x: "50%",
    y: "50%",
    spans: [{ text: "STEP 3:", variant: "condensed", size: 280, kern: "-0.04em" }],
  },
  {
    id: "s3_nayaab",
    from: 1104,
    to: 1124,
    x: "50%",
    y: "50%",
    spans: [{ text: "NAYAAB.", variant: "condensed", size: 320, kern: "-0.04em" }],
  },
  {
    id: "s3_download",
    from: 1124,
    to: 1166,
    x: "50%",
    y: "50%",
    spans: [{ text: "You download Nayaab", variant: "bold", size: 82 }],
  },
  {
    id: "s3_watching",
    from: 1166,
    to: 1206,
    x: "50%",
    y: "50%",
    spans: [{ text: "watching this ad,", variant: "bold", size: 82 }],
  },
  {
    id: "s3_3folks",
    from: 1206,
    to: 1244,
    x: "10%",
    y: "28%",
    anchor: "topLeft",
    align: "left",
    spans: [{ text: "and join 3 more folks", variant: "bold", size: 76 }],
  },
  {
    id: "s3_chai",
    from: 1226,
    to: 1244,
    x: "88%",
    y: "72%",
    anchor: "bottomRight",
    align: "right",
    spans: [{ text: "sipping chai", variant: "italic", size: 88 }],
  },
  {
    id: "s3_riemann",
    from: 1244,
    to: 1280,
    x: "50%",
    y: "50%",
    spans: [
      { text: "and talking ", variant: "bold", size: 76 },
      { text: "Riemann hypothesis", variant: "italic", size: 80 },
    ],
  },
  {
    id: "s3_chaayos",
    from: 1280,
    to: 1308,
    x: "50%",
    y: "50%",
    spans: [{ text: "at Chaayos.", variant: "bold", size: 96 }],
  },

  // 9. Outro Chorus Hollow Impact (EASIER-style!)
  {
    id: "outro_hollow",
    from: 1308,
    to: 1398,
    x: "50%",
    y: "52%",
    spans: [{ text: "YOUR PEOPLE", variant: "hollow", size: 325, kern: "-0.04em" }],
  },
  {
    id: "outro_step3",
    from: 1334,
    to: 1398,
    x: "25%",
    y: "44%",
    spans: [{ text: "STEP 3:", variant: "bold", size: 70 }],
  },

  // 10. Final Blackout End Card (echoing "beginning.")
  {
    id: "end_nayaab",
    from: 1398,
    to: TOTAL_FRAMES,
    x: "50%",
    y: "50%",
    spans: [{ text: "nayaab.", variant: "bold", size: 118 }],
  },
];
