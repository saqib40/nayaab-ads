export const CANVAS_WIDTH = 1920;
export const CANVAS_HEIGHT = 1080;
export const FPS = 24;
export const TOTAL_FRAMES = 1287; // 53.625s matching nayaab_bangalore_ad.m4a

export interface VideoShot {
  from: number;
  to: number;
  clip?: string; // undefined => pure #000000 blackout card
  startFrom?: number; // seconds offset inside clip
  playbackRate?: number;
  scrim?: number; // subtle dark overlay 0..1 for text readability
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
  x: string; // CSS left e.g. '50%' or '12%'
  y: string; // CSS top e.g. '50%'
  anchor?: "center" | "topLeft" | "topRight" | "bottomLeft" | "bottomRight";
  align?: "center" | "left" | "right";
  pop?: boolean;
  spans: TextSpan[];
}

export const VIDEO_SHOTS: VideoShot[] = [
  // Hook Part A (0.00s - 2.50s)
  { from: 0, to: 60, clip: "clips/c01_church_st_night.mp4", startFrom: 0.5, scrim: 0.22, zoomStart: 1.0, zoomEnd: 1.03 },

  // Hook Part B (2.50s - 7.45s)
  { from: 60, to: 102, clip: "clips/c02_mg_road_crowd.mp4", startFrom: 0.2, scrim: 0.25, zoomStart: 1.02, zoomEnd: 1.05 },
  { from: 102, to: 144, clip: "clips/c03_blr_walk_pov.mp4", startFrom: 0.2, scrim: 0.25, zoomStart: 1.0, zoomEnd: 1.03 },
  { from: 144, to: 179, clip: "clips/c04_alone_phone.mp4", startFrom: 0.2, scrim: 0.28, zoomStart: 1.0, zoomEnd: 1.04 },

  // Step 1 Intro (7.45s - 11.75s)
  { from: 179, to: 201 }, // BLACKOUT: STEP 1:
  { from: 201, to: 240, clip: "clips/c05_phone_scroll.mp4", startFrom: 1.0, scrim: 0.28, zoomStart: 1.0, zoomEnd: 1.04 },
  { from: 240, to: 282, clip: "clips/c06_blr_cafe_walk.mp4", startFrom: 0.2, scrim: 0.28, zoomStart: 1.0, zoomEnd: 1.03 },

  // Step 1 Montage: Software in Between (11.75s - 19.85s)
  { from: 282, to: 342, clip: "clips/c07_blr_auto_pov.mp4", startFrom: 0.2, scrim: 0.25, zoomStart: 1.0, zoomEnd: 1.03 },
  { from: 342, to: 375, clip: "clips/c08_blr_auto_fast.mp4", startFrom: 0.2, scrim: 0.24, zoomStart: 1.02, zoomEnd: 1.06 },
  { from: 375, to: 405, clip: "clips/c09_blinkit_delivery.mp4", startFrom: 0.2, scrim: 0.26, zoomStart: 1.0, zoomEnd: 1.04 },
  { from: 405, to: 432, clip: "clips/c10_grocery_cart.mp4", startFrom: 0.2, scrim: 0.26, playbackRate: 1.25 },
  { from: 432, to: 452, clip: "clips/c11_cleaning_mop.mp4", startFrom: 0.2, scrim: 0.26 },
  { from: 452, to: 476, clip: "clips/c05_phone_scroll.mp4", startFrom: 8.0, scrim: 0.28, playbackRate: 1.3 },

  // Step 1: Luma, Bumble, Tinder, Hinge (19.85s - 27.15s)
  { from: 476, to: 506, clip: "clips/c05_phone_scroll.mp4", startFrom: 12.0, scrim: 0.30, playbackRate: 1.4 },
  { from: 506, to: 518, clip: "clips/c04_alone_phone.mp4", startFrom: 1.2, scrim: 0.34 },
  { from: 518, to: 530, clip: "clips/c05_phone_scroll.mp4", startFrom: 16.0, scrim: 0.34, playbackRate: 1.5 },
  { from: 530, to: 542, clip: "clips/c12_laptop_typing.mp4", startFrom: 0.5, scrim: 0.34 },
  { from: 542, to: 560, clip: "clips/c05_phone_scroll.mp4", startFrom: 20.0, scrim: 0.34, playbackRate: 1.5 },
  { from: 560, to: 605, clip: "clips/c14_coding_screen.mp4", startFrom: 0.2, scrim: 0.32, zoomStart: 1.0, zoomEnd: 1.04 },
  { from: 605, to: 652, clip: "clips/c15_blr_cafe_barista.mp4", startFrom: 0.5, scrim: 0.30, zoomStart: 1.0, zoomEnd: 1.03 },

  // Hard Drop Punchline (27.15s - 31.30s)
  { from: 652, to: 691 }, // BLACKOUT: Clearly it isn't.
  { from: 691, to: 722, clip: "clips/c13_blr_techie_window.mp4", startFrom: 0.2, scrim: 0.30 },
  { from: 722, to: 751, clip: "clips/c16_man_tired.mp4", startFrom: 0.5, scrim: 0.30 },

  // Step 2: Uninstall (31.30s - 37.25s)
  { from: 751, to: 774, clip: "clips/c04_alone_phone.mp4", startFrom: 2.2, scrim: 0.34 },
  { from: 774, to: 802, clip: "clips/c05_phone_scroll.mp4", startFrom: 4.0, scrim: 0.34, playbackRate: 1.4 },
  { from: 802, to: 894, clip: "clips/c17_rain_window.mp4", startFrom: 0.5, scrim: 0.30, zoomStart: 1.0, zoomEnd: 1.05 },

  // Step 3: Nayaab + Outro Song Montage (37.25s - 53.63s)
  { from: 894, to: 938 }, // BLACKOUT: STEP 3: -> NAYAAB.
  { from: 938, to: 970, clip: "clips/c18_chaayos_enter.mp4", startFrom: 0.2, scrim: 0.24, zoomStart: 1.0, zoomEnd: 1.04 },
  { from: 970, to: 998, clip: "clips/c19_chai_pour.mp4", startFrom: 0.5, scrim: 0.24, zoomStart: 1.0, zoomEnd: 1.04 },
  { from: 998, to: 1044, clip: "clips/c20_friends_table.mp4", startFrom: 0.2, scrim: 0.26, zoomStart: 1.0, zoomEnd: 1.03 },
  { from: 1044, to: 1080, clip: "clips/c21_chaayos_tray.mp4", startFrom: 0.2, scrim: 0.26 },
  { from: 1080, to: 1112, clip: "clips/c22_chaayos_polo.mp4", startFrom: 0.2, scrim: 0.26 },

  // Outro Rock Chorus Rapid Cuts (46.33s - 50.20s = frames 1112 - 1205)
  { from: 1112, to: 1125, clip: "clips/c23_chai_kulhad_tapri.mp4", startFrom: 0.2, scrim: 0.22 },
  { from: 1125, to: 1137, clip: "clips/c24_chai_steam.mp4", startFrom: 0.2, scrim: 0.22 },
  { from: 1137, to: 1150, clip: "clips/c25_chaicafe_smiles.mp4", startFrom: 0.2, scrim: 0.22 },
  { from: 1150, to: 1163, clip: "clips/c20_friends_table.mp4", startFrom: 2.5, scrim: 0.22 },
  { from: 1163, to: 1176, clip: "clips/c19_chai_pour.mp4", startFrom: 3.0, scrim: 0.22 },
  { from: 1176, to: 1190, clip: "clips/c01_church_st_night.mp4", startFrom: 4.5, scrim: 0.22 },
  { from: 1190, to: 1205, clip: "clips/c26_friends_chat.mp4", startFrom: 0.3, scrim: 0.22 },

  // Final Blackout End Card (50.20s - 53.63s)
  { from: 1205, to: TOTAL_FRAMES }, // BLACKOUT: nayaab.
];

export const TEXT_BLOCKS: TextBlock[] = [
  // 1. Hook A
  {
    id: "hook_a1",
    from: 2,
    to: 24,
    x: "50%",
    y: "50%",
    spans: [{ text: "Bangalore...", variant: "bold", size: 84 }],
  },
  {
    id: "hook_a2",
    from: 24,
    to: 40,
    x: "50%",
    y: "50%",
    pop: false,
    spans: [{ text: "Bangalore, but you want to", variant: "bold", size: 80 }],
  },
  {
    id: "hook_a3",
    from: 40,
    to: 60,
    x: "50%",
    y: "50%",
    pop: false,
    spans: [{ text: "Bangalore, but you want to meet people.", variant: "bold", size: 80 }],
  },

  // 2. Hook B
  {
    id: "hook_b1",
    from: 63,
    to: 78,
    x: "50%",
    y: "50%",
    spans: [{ text: "There are people", variant: "bold", size: 82 }],
  },
  {
    id: "hook_b2",
    from: 78,
    to: 102,
    x: "50%",
    y: "50%",
    pop: false,
    spans: [{ text: "There are people all around you,", variant: "bold", size: 80 }],
  },
  {
    id: "hook_b3",
    from: 102,
    to: 126,
    x: "50%",
    y: "50%",
    spans: [{ text: "but you still want to meet", variant: "bold", size: 80 }],
  },
  {
    id: "hook_b4",
    from: 126,
    to: 144,
    x: "50%",
    y: "50%",
    spans: [{ text: "PEOPLE", variant: "condensed", size: 320, kern: "-0.04em" }],
  },
  {
    id: "hook_b5_top",
    from: 144,
    to: 179,
    x: "50%",
    y: "31%",
    spans: [{ text: "LIKE,", variant: "bold", size: 60 }],
  },
  {
    id: "hook_b5_main",
    from: 144,
    to: 179,
    x: "50%",
    y: "56%",
    spans: [{ text: "YOUR PEOPLE.", variant: "condensed", size: 300, kern: "-0.045em" }],
  },

  // 3. Step 1 Intro
  {
    id: "step1_black",
    from: 179,
    to: 201,
    x: "50%",
    y: "50%",
    spans: [{ text: "STEP 1:", variant: "condensed", size: 280, kern: "-0.04em" }],
  },
  {
    id: "step1_saas",
    from: 201,
    to: 230,
    x: "50%",
    y: "50%",
    spans: [
      { text: "you get on ", variant: "bold", size: 86 },
      { text: "SaaS.", variant: "italic", size: 90 },
    ],
  },
  {
    id: "step1_city",
    from: 230,
    to: 282,
    x: "11%",
    y: "35%",
    anchor: "topLeft",
    align: "left",
    spans: [{ text: "Everyone does in this city,", variant: "bold", size: 74 }],
  },
  {
    id: "step1_everything",
    from: 258,
    to: 282,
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
    from: 282,
    to: 312,
    x: "50%",
    y: "50%",
    spans: [
      { text: "Everything here is ", variant: "bold", size: 78 },
      { text: "awkward", variant: "italic", size: 82 },
    ],
  },
  {
    id: "s1_software",
    from: 312,
    to: 342,
    x: "50%",
    y: "50%",
    spans: [{ text: "unless software comes in between.", variant: "bold", size: 76 }],
  },
  {
    id: "s1_auto_lbl",
    from: 342,
    to: 375,
    x: "10%",
    y: "28%",
    anchor: "topLeft",
    align: "left",
    spans: [{ text: "Step 1:", variant: "bold", size: 54 }],
  },
  {
    id: "s1_auto",
    from: 342,
    to: 375,
    x: "50%",
    y: "54%",
    spans: [{ text: "CAN'T HAIL AN AUTO,", variant: "condensed", size: 225, kern: "-0.04em" }],
  },
  {
    id: "s1_groceries",
    from: 375,
    to: 432,
    x: "8%",
    y: "42%",
    anchor: "topLeft",
    align: "left",
    spans: [{ text: "can't buy groceries,", variant: "bold", size: 76 }],
  },
  {
    id: "s1_maid",
    from: 394,
    to: 432,
    x: "92%",
    y: "62%",
    anchor: "bottomRight",
    align: "right",
    spans: [{ text: "can't get a maid,", variant: "bold", size: 76 }],
  },
  {
    id: "s1_clean",
    from: 432,
    to: 452,
    x: "50%",
    y: "50%",
    spans: [{ text: "can't clean your house", variant: "bold", size: 80 }],
  },
  {
    id: "s1_app_between",
    from: 452,
    to: 476,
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
    from: 476,
    to: 506,
    x: "50%",
    y: "50%",
    spans: [{ text: "So naturally, you get on", variant: "bold", size: 80 }],
  },
  {
    id: "app_luma",
    from: 506,
    to: 518,
    x: "50%",
    y: "50%",
    spans: [{ text: "LUMA", variant: "condensed", size: 320, kern: "-0.04em" }],
  },
  {
    id: "app_bumble",
    from: 518,
    to: 530,
    x: "50%",
    y: "50%",
    spans: [{ text: "BUMBLE", variant: "condensed", size: 320, kern: "-0.04em" }],
  },
  {
    id: "app_tinder",
    from: 530,
    to: 542,
    x: "50%",
    y: "50%",
    spans: [{ text: "TINDER", variant: "condensed", size: 320, kern: "-0.04em" }],
  },
  {
    id: "app_hinge",
    from: 542,
    to: 560,
    x: "50%",
    y: "50%",
    spans: [{ text: "HINGE", variant: "condensed", size: 320, kern: "-0.04em" }],
  },
  {
    id: "s1_guys",
    from: 560,
    to: 605,
    x: "50%",
    y: "50%",
    spans: [{ text: "built by guys who treat human connection", variant: "bold", size: 72 }],
  },
  {
    id: "s1_opt_top",
    from: 605,
    to: 652,
    x: "50%",
    y: "35%",
    spans: [{ text: "like an", variant: "bold", size: 64 }],
  },
  {
    id: "s1_opt_main",
    from: 605,
    to: 652,
    x: "50%",
    y: "55%",
    spans: [{ text: "OPTIMIZATION PROBLEM.", variant: "condensed", size: 205, kern: "-0.045em" }],
  },

  // 6. Deadpan Punchline
  {
    id: "punch_isnt",
    from: 652,
    to: 691,
    x: "50%",
    y: "50%",
    spans: [
      { text: "Clearly it ", variant: "bold", size: 88 },
      { text: "isn't.", variant: "italic", size: 92 },
    ],
  },
  {
    id: "punch_very",
    from: 691,
    to: 716,
    x: "50%",
    y: "50%",
    spans: [{ text: "And very clearly,", variant: "bold", size: 82 }],
  },
  {
    id: "punch_city",
    from: 716,
    to: 751,
    x: "50%",
    y: "50%",
    spans: [{ text: "it doesn't work in this city.", variant: "bold", size: 82 }],
  },

  // 7. Step 2: Uninstall
  {
    id: "s2_head",
    from: 751,
    to: 774,
    x: "50%",
    y: "50%",
    spans: [{ text: "STEP 2:", variant: "condensed", size: 280, kern: "-0.04em" }],
  },
  {
    id: "s2_un_lbl",
    from: 774,
    to: 802,
    x: "10%",
    y: "27%",
    anchor: "topLeft",
    align: "left",
    spans: [{ text: "Step 2:", variant: "bold", size: 54 }],
  },
  {
    id: "s2_uninstall",
    from: 774,
    to: 802,
    x: "50%",
    y: "54%",
    spans: [{ text: "UNINSTALL.", variant: "condensed", size: 300, kern: "-0.04em" }],
  },
  {
    id: "s2_everything",
    from: 802,
    to: 840,
    x: "50%",
    y: "50%",
    spans: [
      { text: "You uninstall ", variant: "bold", size: 80 },
      { text: "everything.", variant: "italic", size: 84 },
    ],
  },
  {
    id: "s2_myth",
    from: 840,
    to: 894,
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
    from: 894,
    to: 916,
    x: "50%",
    y: "50%",
    spans: [{ text: "STEP 3:", variant: "condensed", size: 280, kern: "-0.04em" }],
  },
  {
    id: "s3_nayaab",
    from: 916,
    to: 938,
    x: "50%",
    y: "50%",
    spans: [{ text: "NAYAAB.", variant: "condensed", size: 320, kern: "-0.04em" }],
  },
  {
    id: "s3_download",
    from: 938,
    to: 968,
    x: "50%",
    y: "50%",
    spans: [{ text: "You download Nayaab", variant: "bold", size: 82 }],
  },
  {
    id: "s3_watching",
    from: 968,
    to: 998,
    x: "50%",
    y: "50%",
    spans: [{ text: "watching this ad,", variant: "bold", size: 82 }],
  },
  {
    id: "s3_3folks",
    from: 998,
    to: 1055,
    x: "10%",
    y: "28%",
    anchor: "topLeft",
    align: "left",
    spans: [{ text: "and join 3 more folks", variant: "bold", size: 76 }],
  },
  {
    id: "s3_chai",
    from: 1028,
    to: 1055,
    x: "88%",
    y: "72%",
    anchor: "bottomRight",
    align: "right",
    spans: [{ text: "sipping chai", variant: "italic", size: 88 }],
  },
  {
    id: "s3_riemann",
    from: 1055,
    to: 1090,
    x: "50%",
    y: "50%",
    spans: [
      { text: "and talking ", variant: "bold", size: 76 },
      { text: "Riemann hypothesis", variant: "italic", size: 80 },
    ],
  },
  {
    id: "s3_chaayos",
    from: 1090,
    to: 1112,
    x: "50%",
    y: "50%",
    spans: [{ text: "at Chaayos.", variant: "bold", size: 96 }],
  },

  // 9. Outro Chorus Hollow Impact (EASIER-style!)
  {
    id: "outro_hollow",
    from: 1112,
    to: 1205,
    x: "50%",
    y: "52%",
    spans: [{ text: "YOUR PEOPLE", variant: "hollow", size: 325, kern: "-0.04em" }],
  },
  {
    id: "outro_step3",
    from: 1137,
    to: 1205,
    x: "25%",
    y: "44%",
    spans: [{ text: "STEP 3:", variant: "bold", size: 70 }],
  },

  // 10. Final Blackout End Card (echoing "beginning.")
  {
    id: "end_nayaab",
    from: 1205,
    to: TOTAL_FRAMES,
    x: "50%",
    y: "50%",
    spans: [{ text: "nayaab.", variant: "bold", size: 118 }],
  },
];
