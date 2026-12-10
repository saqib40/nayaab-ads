export const AD_CONFIG = {
  fps: 24,
  width: 1920,
  height: 1080,
  durationInFrames: 816, // 34.0 seconds @ 24fps
} as const;

export const COLORS = {
  paperLight: '#EAE9E4',
  paperEdge: '#BFBEB8',
  nayaabCream: '#FDF8F5',
  nayaabBlack: '#111111',
  nayaabOrange: '#FF4E1A',
  outroOrange: '#DF4416',
  outroPattern: '#B8320B',
  matCrimson: '#C8232C',
  gradientCenter: '#DAE7E5',
  gradientEdge: '#9AC0C2',
  cobaltBlue: '#001AFF',
  white: '#FFFFFF',
  creamCaption: '#F7F3EB',
} as const;

export const MEDIA = {
  // Videos (H.264, rotation baked)
  clipFriendsHug: 'media/clip_friends_hug.mp4',
  clipBambooCafe: 'media/clip_bamboo_cafe.mp4',
  clipNightRide: 'media/clip_night_ride.mp4',
  clipAcoustic: 'media/clip_acoustic.mp4',
  clipCandidSmile: 'media/clip_candid_smile.mp4',

  // Photos (curated Google Photos + Nayaab community)
  nayaabAppUi: 'media/nayaab_app_ui.jpg',
  grassSunlight: 'media/grass_sunlight.jpg',
  coffeeCupOutdoor: 'media/coffee_cup_outdoor.jpg',
  housePartyPizza: 'media/house_party_pizza.jpg',
  bwCoffeeCake: 'media/bw_coffee_cake.jpg',
  fairylightCafe: 'media/fairylight_cafe.jpg',
  rameshwaramCafe: 'media/rameshwaram_cafe.jpg',
  bengaluruStreetTrees: 'media/bengaluru_street_trees.jpg',
  lavonneNight: 'media/lavonne_night.jpg',
  chaiStoriesCafe: 'media/chai_stories_cafe.jpg',
  nightChaiCrowd: 'media/night_chai_crowd.jpg',
  laptopPitchdeckCafe: 'media/laptop_pitchdeck_cafe.jpg',
  povChaiGlass: 'media/pov_chai_glass.jpg',
  siteCafeDuo: 'media/site_cafe_duo.jpg',
  siteTurfSquad: 'media/site_turf_squad.jpg',
  siteBiryaniFloor: 'media/site_biryani_floor.jpg',
  siteOpenMic: 'media/site_open_mic.jpg',
  siteNightSmile: 'media/site_night_smile.jpg',
  siteParkLaugh: 'media/site_park_laugh.jpg',
  siteNeonCafe: 'media/site_neon_cafe.jpg',
  siteStreetSquad: 'media/site_street_squad.jpg',
} as const;

export interface BeatTiming {
  id: string;
  label: string;
  from: number;
  durationInFrames: number;
}

export const BEATS: Record<string, BeatTiming> = {
  introCollage: {
    id: 'introCollage',
    label: '01 Paper Collage Hook',
    from: 0,
    durationInFrames: 96, // 0.0s - 4.0s
  },
  framedBroll: {
    id: 'framedBroll',
    label: '02 Framed Mat B-Roll',
    from: 96,
    durationInFrames: 67, // 4.0s - 6.8s
  },
  gradientStatement: {
    id: 'gradientStatement',
    label: '03 Gradient Card + Cutout',
    from: 163,
    durationInFrames: 58, // 6.8s - 9.2s
  },
  spatialPolaroids: {
    id: 'spatialPolaroids',
    label: '04 Spatial Words + Polaroids',
    from: 221,
    durationInFrames: 86, // 9.2s - 12.8s
  },
  italicSerifCard: {
    id: 'italicSerifCard',
    label: '05 Italic Serif Reveal',
    from: 307,
    durationInFrames: 24, // 12.8s - 13.8s
  },
  stripAndSplit: {
    id: 'stripAndSplit',
    label: '06 Strip Wipe + 3-Tier Split',
    from: 331,
    durationInFrames: 89, // 13.8s - 17.5s
  },
  blackoutReset: {
    id: 'blackoutReset',
    label: '07 Pure Black Reset',
    from: 420,
    durationInFrames: 31, // 17.5s - 18.8s
  },
  depthImpact: {
    id: 'depthImpact',
    label: '08 Tall Impact Typography',
    from: 451,
    durationInFrames: 96, // 18.8s - 22.8s
  },
  rapidMontage: {
    id: 'rapidMontage',
    label: '09 Rapid-Fire Montage',
    from: 547,
    durationInFrames: 77, // 22.8s - 26.0s
  },
  tactileAnchor: {
    id: 'tactileAnchor',
    label: '10 Tactile Detail + Wide Anchor',
    from: 624,
    durationInFrames: 91, // 26.0s - 29.8s
  },
  outroCard: {
    id: 'outroCard',
    label: '11 Branded Orange Outro',
    from: 715,
    durationInFrames: 101, // 29.8s - 34.0s
  },
};
