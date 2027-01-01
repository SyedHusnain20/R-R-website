export type GlobeScene = {
  steps: { label: string; detail: string }[];
  /** Screen position on the globe's face, -1 to 1, when the scene starts. */
  from: [number, number];
  to: [number, number];
};

export const GLOBE_SCENES: GlobeScene[] = [
  {
    steps: [
      { label: "Order received", detail: "by email" },
      { label: "Stock checked", detail: "in Excel" },
      { label: "Customer updated", detail: "on WhatsApp" },
    ],
    from: [-0.3, 0.62],
    to: [0.34, -0.52],
  },
  {
    steps: [
      { label: "Question asked", detail: "at 11 at night" },
      { label: "Answer found", detail: "in your documents" },
      { label: "Reply sent", detail: "in seconds" },
    ],
    from: [0.42, 0.6],
    to: [-0.12, -0.6],
  },
  {
    steps: [
      { label: "Monday, 08:00", detail: "report is due" },
      { label: "Three files matched", detail: "sales, stock, returns" },
      { label: "Report emailed", detail: "to the whole team" },
    ],
    from: [-0.36, 0.45],
    to: [0.2, -0.62],
  },
  {
    steps: [
      { label: "Stock is low", detail: "door seals, 120 left" },
      { label: "Plan compared", detail: "400 needed" },
      { label: "Buyer alerted", detail: "order 280 more" },
    ],
    from: [0.5, 0.5],
    to: [-0.05, -0.6],
  },
];

/** Seconds into a scene at which each label appears. */
export const SCENE_LABEL_TIMES = [0.1, 1.6, 3.4];
export const SCENE_SECONDS = 7.4;
export const INTRO_SECONDS = 2.9;

/** The two R shapes of the logo, in a 708 x 724 drawing space. */
export const LOGO_PATHS = [
  "M118 204H283A95 95 0 0 1 290 394L412 522H330L148 338H278A37 37 0 0 0 278 264H164Z",
  "M330 201H470A97 97 0 0 1 468 394L590 522H505L368 379Q385 362 391 338H466A38 38 0 0 0 466 262H388Q370 222 330 201Z",
];
