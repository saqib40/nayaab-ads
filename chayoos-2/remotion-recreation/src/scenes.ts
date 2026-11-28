export interface PortalRect {
  /** Normalized horizontal center inside parent photo (0..1) */
  cx: number;
  /** Normalized vertical center inside parent photo (0..1) */
  cy: number;
  /** Normalized width inside parent photo (0..1); height matches width in normalized space */
  w: number;
  /** Optional subtle rotation in degrees to match real-world surface angle */
  rotateDeg?: number;
  /** Optional border radius in px (at 1080x716 base scale) */
  borderRadius?: number;
  /** Subtle ambient tint overlay when shrunk inside portal (CSS color) */
  surfaceTint?: string;
  /** Max opacity of surface tint when fully shrunk (0..1) */
  tintOpacity?: number;
}

export interface SceneSpec {
  id: string;
  src: string;
  label: string;
  /** Frame index where this photo is held full-screen (start of hold) */
  holdStart: number;
  /** Frame index where zoom-out from this photo begins */
  zoomStart: number;
  /** Frame index where next photo lands full-screen (end of zoom-out) */
  zoomEnd: number;
  /**
   * Where the PREVIOUS scene's photo sits inside THIS scene's photo.
   * For scene 0 (p01), this holds scene 10 (p11) to close the infinite loop.
   */
  portalForPrev: PortalRect;
}

export const CANVAS_WIDTH = 1080;
export const CANVAS_HEIGHT = 716;
export const FPS = 30;
export const TOTAL_FRAMES = 408;

/**
 * 11-scene infinite Droste zoom-out loop matching the exact frame cadence
 * analyzed from the reference video (408 frames @ 30fps, ~15fps stepped motion).
 */
export const SCENES: SceneSpec[] = [
  {
    id: "p01",
    src: "photos/p01.jpg",
    label: "Store floor snack bags smile",
    holdStart: 0,
    zoomStart: 4,
    zoomEnd: 33,
    portalForPrev: {
      cx: 0.112,
      cy: 0.088,
      w: 0.076,
      rotateDeg: 1.5,
      borderRadius: 2,
      surfaceTint: "rgba(30, 80, 140, 1)",
      tintOpacity: 0.22,
    },
  },
  {
    id: "p02",
    src: "photos/p02.jpg",
    label: "Kitchen KDS monitor glance",
    holdStart: 33,
    zoomStart: 41,
    zoomEnd: 70,
    portalForPrev: {
      cx: 0.502,
      cy: 0.462,
      w: 0.118,
      rotateDeg: 2.2,
      borderRadius: 3,
      surfaceTint: "rgba(15, 35, 65, 1)",
      tintOpacity: 0.2,
    },
  },
  {
    id: "p03",
    src: "photos/p03.jpg",
    label: "KDS order tile Token 6",
    holdStart: 70,
    zoomStart: 77,
    zoomEnd: 110,
    portalForPrev: {
      cx: 0.542,
      cy: 0.315,
      w: 0.185,
      rotateDeg: 0.8,
      borderRadius: 3,
      surfaceTint: "rgba(60, 175, 220, 1)",
      tintOpacity: 0.18,
    },
  },
  {
    id: "p04",
    src: "photos/p04.jpg",
    label: "White Chaayos t-shirt mirror selfie",
    holdStart: 110,
    zoomStart: 118,
    zoomEnd: 150,
    portalForPrev: {
      cx: 0.5,
      cy: 0.815,
      w: 0.195,
      rotateDeg: 0,
      borderRadius: 2,
      surfaceTint: "rgba(225, 220, 210, 1)",
      tintOpacity: 0.15,
    },
  },
  {
    id: "p05",
    src: "photos/p05.jpg",
    label: "Cafe table snack break",
    holdStart: 150,
    zoomStart: 157,
    zoomEnd: 185,
    portalForPrev: {
      cx: 0.475,
      cy: 0.295,
      w: 0.155,
      rotateDeg: -3.0,
      borderRadius: 3,
      surfaceTint: "rgba(180, 130, 80, 1)",
      tintOpacity: 0.18,
    },
  },
  {
    id: "p06",
    src: "photos/p06.jpg",
    label: "Giant receipt & Chaayos trainee apron",
    holdStart: 185,
    zoomStart: 193,
    zoomEnd: 222,
    portalForPrev: {
      cx: 0.812,
      cy: 0.675,
      w: 0.145,
      rotateDeg: 0,
      borderRadius: 3,
      surfaceTint: "rgba(15, 25, 35, 1)",
      tintOpacity: 0.28,
    },
  },
  {
    id: "p07",
    src: "photos/p07.jpg",
    label: "Way To Church night street banner",
    holdStart: 222,
    zoomStart: 229,
    zoomEnd: 256,
    portalForPrev: {
      cx: 0.455,
      cy: 0.232,
      w: 0.165,
      rotateDeg: 1.5,
      borderRadius: 2,
      surfaceTint: "rgba(215, 165, 95, 1)",
      tintOpacity: 0.25,
    },
  },
  {
    id: "p08",
    src: "photos/p08.jpg",
    label: "Sadi Kabab illuminated signboard",
    holdStart: 256,
    zoomStart: 264,
    zoomEnd: 308,
    portalForPrev: {
      cx: 0.5,
      cy: 0.195,
      w: 0.19,
      rotateDeg: -0.5,
      borderRadius: 3,
      surfaceTint: "rgba(190, 210, 240, 1)",
      tintOpacity: 0.2,
    },
  },
  {
    id: "p09",
    src: "photos/p09.jpg",
    label: "Supply cart parking pillar T-6B",
    holdStart: 308,
    zoomStart: 315,
    zoomEnd: 346,
    portalForPrev: {
      cx: 0.53,
      cy: 0.31,
      w: 0.112,
      rotateDeg: 0,
      borderRadius: 2,
      surfaceTint: "rgba(220, 220, 210, 1)",
      tintOpacity: 0.16,
    },
  },
  {
    id: "p10",
    src: "photos/p10.jpg",
    label: "Big Day Sale whiteboard",
    holdStart: 346,
    zoomStart: 354,
    zoomEnd: 376,
    portalForPrev: {
      cx: 0.39,
      cy: 0.77,
      w: 0.225,
      rotateDeg: -4.5,
      borderRadius: 4,
      surfaceTint: "rgba(235, 228, 215, 1)",
      tintOpacity: 0.16,
    },
  },
  {
    id: "p11",
    src: "photos/p11.jpg",
    label: "Experiments with Chai table",
    holdStart: 376,
    zoomStart: 384,
    zoomEnd: 404,
    portalForPrev: {
      cx: 0.415,
      cy: 0.775,
      w: 0.135,
      rotateDeg: -2.0,
      borderRadius: 3,
      surfaceTint: "rgba(240, 232, 220, 1)",
      tintOpacity: 0.15,
    },
  },
];
