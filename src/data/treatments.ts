/**
 * Treatments and prices.
 *
 * To change a price, edit the `price` value (in pounds). To add a duration,
 * add another entry to `options`. Every option is shown on the site — there
 * are no hidden or "from" prices.
 */

import type { ImageKey } from "./images";

export type PriceOption = {
  /** e.g. "60 minutes", "Single session", "Package of 10 sessions" */
  label: string;
  /** Price in whole pounds sterling. */
  price: number;
};

export type Treatment = {
  id: string;
  name: string;
  description: string;
  options: PriceOption[];
};

export type TreatmentGroup = {
  id: string;
  title: string;
  treatments: Treatment[];
  /**
   * Optional photo shown alongside the group (a key from src/data/images.ts).
   * Only use images that genuinely fit — never imply a photo shows a treatment it doesn't.
   */
  image?: ImageKey;
};

export const treatmentGroups: TreatmentGroup[] = [
  {
    id: "massage",
    title: "Massage",
    image: "cupping",
    treatments: [
      {
        id: "swedish",
        name: "Relaxing / Swedish Massage",
        description:
          "A calming full-body massage using gentle to medium pressure to ease tension and help you switch off.",
        options: [
          { label: "60 minutes", price: 60 },
          { label: "90 minutes", price: 75 },
          { label: "120 minutes", price: 100 },
        ],
      },
      {
        id: "deep-tissue",
        name: "Deep Tissue Massage",
        description:
          "A firmer massage that works into the deeper layers of muscle, focusing on areas of tension and tightness.",
        options: [
          { label: "60 minutes", price: 60 },
          { label: "90 minutes", price: 75 },
          { label: "120 minutes", price: 100 },
        ],
      },
      {
        id: "back-neck-shoulder",
        name: "Back, Neck & Shoulder Massage",
        description:
          "A focused massage for the back, neck and shoulders, where stiffness from posture and everyday activities tends to build up.",
        options: [{ label: "30 minutes", price: 30 }],
      },
      {
        id: "hot-stone",
        name: "Hot Stone Massage",
        description:
          "Smooth heated stones are used alongside massage techniques to help the muscles relax and ease tension.",
        options: [
          { label: "60 minutes", price: 70 },
          { label: "90 minutes", price: 85 },
        ],
      },
      {
        id: "cupping",
        name: "Cupping Therapy",
        description:
          "Suction cups are used on areas of muscular tension, as a complement to massage.",
        options: [
          { label: "60 minutes", price: 70 },
          { label: "90 minutes", price: 85 },
        ],
      },
    ],
  },
  {
    id: "lymphatic",
    title: "Lymphatic drainage & aftercare",
    image: "readingInStudio",
    treatments: [
      {
        id: "manual-lymphatic-drainage",
        name: "Manual Lymphatic Drainage",
        description:
          "A gentle, rhythmic technique that works with the lymphatic system, aiming to leave you feeling light and refreshed.",
        options: [
          { label: "60 minutes", price: 65 },
          { label: "90 minutes", price: 80 },
        ],
      },
      {
        id: "brazilian-lymphatic-drainage",
        name: "Brazilian Lymphatic Drainage",
        description:
          "A more dynamic style of lymphatic drainage, combining a sequence of specific, rhythmic movements.",
        options: [
          { label: "60 minutes", price: 70 },
          { label: "90 minutes", price: 85 },
        ],
      },
      {
        id: "post-operative",
        name: "Post-Operative Massage",
        description:
          "Specialised massage and lymphatic drainage for clients recovering from cosmetic or plastic surgery.",
        // No session length was supplied, so none is shown.
        options: [
          { label: "Per session", price: 75 },
          { label: "Package of 10 sessions", price: 650 },
        ],
      },
    ],
  },
];

export const allTreatments: Treatment[] = treatmentGroups.flatMap((g) => g.treatments);

export function formatPrice(pounds: number): string {
  return `£${pounds}`;
}
