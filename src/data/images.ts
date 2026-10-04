/**
 * Photography used on the site. Files live in /public/images.
 *
 * `position` is the CSS object-position used when an image is cropped to
 * fit its frame — adjust it to keep faces and key details in view.
 *
 * Before-and-after photographs from the brief are intentionally NOT included.
 */

export type SiteImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  position?: string;
};

export const images = {
  logo: {
    src: "/images/logo.jpg",
    width: 1231,
    height: 896,
    alt: "BR Massage Therapy by Bruna Nowasck",
  },
  hero: {
    src: "/images/bruna-seated-in-studio.jpg",
    width: 1035,
    height: 1552,
    alt: "Bruna smiling, seated on a cream sofa in her treatment space and holding a wooden massage tool",
    position: "60% 35%",
  },
  portrait: {
    src: "/images/bruna-portrait.jpg",
    width: 1036,
    height: 1554,
    alt: "Portrait of Bruna Nowasck in a white top, seated on a cream armchair",
    position: "50% 30%",
  },
  oilInHand: {
    src: "/images/massage-oil-in-hand.jpg",
    width: 946,
    height: 1052,
    alt: "Massage oil being poured from a glass bottle into an open palm",
    position: "60% 50%",
  },
  oilPump: {
    src: "/images/bruna-with-massage-oil.jpg",
    width: 1023,
    height: 1483,
    alt: "Bruna seated on a sofa, dispensing massage oil from a pump bottle into her hand",
    position: "50% 0%",
  },
  treatmentRoom: {
    src: "/images/treatment-room.jpg",
    width: 899,
    height: 719,
    alt: "The treatment room: a massage couch with a cream cover, an oval mirror and soft curtains",
    position: "55% 60%",
  },
  readingInStudio: {
    src: "/images/bruna-reading-in-studio.jpg",
    width: 956,
    height: 1433,
    alt: "Bruna reading an article about the lymphatic system, with massage stones and cups on a wooden stool beside her",
    position: "35% 50%",
  },
  hotStones: {
    src: "/images/hot-stones-detail.jpg",
    width: 560,
    height: 620,
    alt: "Smooth black massage stones arranged on a wooden stool",
    position: "50% 50%",
  },
  woodenTool: {
    src: "/images/wooden-massage-tool.jpg",
    width: 976,
    height: 1464,
    alt: "Close-up of hands holding a smooth wooden massage tool",
    position: "50% 45%",
  },
  cupping: {
    src: "/images/cupping-equipment.jpg",
    width: 1213,
    height: 1346,
    alt: "Bruna holding a cupping pump and a clear suction cup",
    position: "50% 35%",
  },
  entrance: {
    src: "/images/building-entrance.jpg",
    width: 1099,
    height: 1464,
    alt: "The glass entrance doors of K T Summit House at 100 Hanger Lane, with steps and handrails in front",
    position: "45% 70%",
  },
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;
