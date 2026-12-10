export type SurfaceKind = "screen" | "glass" | "paper" | "fabric" | "wood" | "concrete" | "glow";

export interface PortalRect {
  /** Normalized horizontal center inside parent photo (0..1) */
  cx: number;
  /** Normalized vertical center inside parent photo (0..1) */
  cy: number;
  /** Normalized width inside parent photo (0..1); height matches width in normalized space */
  w: number;
  /** 2D in-plane rotation in degrees */
  rotateDeg?: number;
  /** 3D perspective X tilt (pitch) in degrees when seated in portal */
  rotateXDeg?: number;
  /** 3D perspective Y tilt (yaw) in degrees when seated in portal */
  rotateYDeg?: number;
  /** Corner radius in px (at 1080x716 base scale) */
  borderRadius?: number;
  /** Real-world material type for glare / blend / bloom overlays */
  surface: SurfaceKind;
  /** Ambient surface tint color */
  surfaceTint?: string;
  /** Max opacity of surface tint when seated (0..1) */
  tintOpacity?: number;
}

export interface SceneSpec {
  id: string;
  src: string;
  label: string;
  /** Frame index where this photo is held full-screen */
  holdStart: number;
  /** Frame index where zoom-out from this photo begins */
  zoomStart: number;
  /** Frame index where next photo lands full-screen */
  zoomEnd: number;
  /** Optional context-specific foley cue on arrival */
  sfx?: "beep" | "paper";
  /** Where the PREVIOUS scene's photo sits inside THIS scene's photo */
  portalForPrev: PortalRect;
}

export const CANVAS_WIDTH = 1080;
export const CANVAS_HEIGHT = 716;
export const FPS = 30;
export const TOTAL_FRAMES = 408;

/**
 * 11-scene "One-Shift Story" Droste loop:
 * Morning mirror selfie -> parking supply haul -> store prep -> KDS glance
 * -> KDS rush -> giant receipt -> Big Day SALE climax -> cafe break
 * -> pizza celebration -> night walk home -> midnight stall -> loops to morning.
 */
export const SCENES: SceneSpec[] = [
  {
    id: "p01",
    src: "photos/p01.jpg",
    label: "Morning shift mirror selfie",
    holdStart: 0,
    zoomStart: 5,
    zoomEnd: 34,
    portalForPrev: {
      cx: 0.5,
      cy: 0.815,
      w: 0.195,
      rotateDeg: 0,
      rotateXDeg: 4,
      surface: "fabric",
      surfaceTint: "rgba(225, 220, 210, 1)",
      tintOpacity: 0.14,
      borderRadius: 2,
    },
  },
  {
    id: "p02",
    src: "photos/p02.jpg",
    label: "Parking supply haul T-6B",
    holdStart: 34,
    zoomStart: 42,
    zoomEnd: 71,
    portalForPrev: {
      cx: 0.53,
      cy: 0.31,
      w: 0.112,
      rotateDeg: 0,
      surface: "concrete",
      surfaceTint: "rgba(215, 215, 205, 1)",
      tintOpacity: 0.15,
      borderRadius: 2,
    },
  },
  {
    id: "p03",
    src: "photos/p03.jpg",
    label: "Store floor snack prep & ESYPOS",
    holdStart: 71,
    zoomStart: 79,
    zoomEnd: 112,
    sfx: "beep",
    portalForPrev: {
      cx: 0.112,
      cy: 0.088,
      w: 0.076,
      rotateDeg: 1.5,
      rotateXDeg: -6,
      rotateYDeg: 8,
      surface: "screen",
      surfaceTint: "rgba(35, 95, 165, 1)",
      tintOpacity: 0.22,
      borderRadius: 2,
    },
  },
  {
    id: "p04",
    src: "photos/p04.jpg",
    label: "Kitchen KDS monitor glance",
    holdStart: 112,
    zoomStart: 120,
    zoomEnd: 152,
    sfx: "beep",
    portalForPrev: {
      cx: 0.502,
      cy: 0.462,
      w: 0.118,
      rotateDeg: 2.2,
      rotateYDeg: -7,
      surface: "screen",
      surfaceTint: "rgba(15, 35, 65, 1)",
      tintOpacity: 0.2,
      borderRadius: 3,
    },
  },
  {
    id: "p05",
    src: "photos/p05.jpg",
    label: "KDS rush orders Token 6",
    holdStart: 152,
    zoomStart: 160,
    zoomEnd: 189,
    sfx: "beep",
    portalForPrev: {
      cx: 0.542,
      cy: 0.315,
      w: 0.185,
      rotateDeg: 0.8,
      rotateYDeg: 4,
      surface: "screen",
      surfaceTint: "rgba(60, 175, 220, 1)",
      tintOpacity: 0.18,
      borderRadius: 3,
    },
  },
  {
    id: "p06",
    src: "photos/p06.jpg",
    label: "Giant thermal receipt & trainee apron",
    holdStart: 189,
    zoomStart: 194,
    zoomEnd: 220,
    sfx: "paper",
    portalForPrev: {
      cx: 0.812,
      cy: 0.675,
      w: 0.145,
      rotateDeg: 0,
      rotateYDeg: -6,
      surface: "glass",
      surfaceTint: "rgba(15, 25, 35, 1)",
      tintOpacity: 0.26,
      borderRadius: 3,
    },
  },
  {
    id: "p07",
    src: "photos/p07.jpg",
    label: "Big Day SALE whiteboard climax",
    holdStart: 220,
    zoomStart: 232,
    zoomEnd: 262,
    sfx: "paper",
    portalForPrev: {
      cx: 0.39,
      cy: 0.77,
      w: 0.225,
      rotateDeg: -4.5,
      rotateXDeg: 4,
      surface: "paper",
      surfaceTint: "rgba(235, 228, 215, 1)",
      tintOpacity: 0.15,
      borderRadius: 4,
    },
  },
  {
    id: "p08",
    src: "photos/p08.jpg",
    label: "Post-shift chai & snacks break",
    holdStart: 262,
    zoomStart: 270,
    zoomEnd: 306,
    portalForPrev: {
      cx: 0.475,
      cy: 0.295,
      w: 0.155,
      rotateDeg: -3.0,
      rotateXDeg: 14,
      surface: "wood",
      surfaceTint: "rgba(180, 130, 80, 1)",
      tintOpacity: 0.16,
      borderRadius: 3,
    },
  },
  {
    id: "p09",
    src: "photos/p09.jpg",
    label: "Post-shift Domino's pizza party",
    holdStart: 306,
    zoomStart: 314,
    zoomEnd: 346,
    portalForPrev: {
      cx: 0.362,
      cy: 0.625,
      w: 0.13,
      rotateDeg: -6.0,
      rotateXDeg: 10,
      surface: "paper",
      surfaceTint: "rgba(235, 225, 210, 1)",
      tintOpacity: 0.16,
      borderRadius: 3,
    },
  },
  {
    id: "p10",
    src: "photos/p10.jpg",
    label: "Late-night walk home Way To Church",
    holdStart: 346,
    zoomStart: 354,
    zoomEnd: 377,
    portalForPrev: {
      cx: 0.455,
      cy: 0.232,
      w: 0.165,
      rotateDeg: 1.5,
      surface: "glow",
      surfaceTint: "rgba(215, 165, 95, 1)",
      tintOpacity: 0.24,
      borderRadius: 2,
    },
  },
  {
    id: "p11",
    src: "photos/p11.jpg",
    label: "Midnight Sadi Kabab street stall",
    holdStart: 377,
    zoomStart: 384,
    zoomEnd: 404,
    portalForPrev: {
      cx: 0.5,
      cy: 0.195,
      w: 0.19,
      rotateDeg: -0.5,
      surface: "glow",
      surfaceTint: "rgba(190, 210, 240, 1)",
      tintOpacity: 0.18,
      borderRadius: 3,
    },
  },
];
