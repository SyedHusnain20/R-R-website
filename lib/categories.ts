/**
 * Project categories.
 *
 * The `key` is what is stored in the database and used in code. The `name`
 * and `description` are display-only, so you can rename a category here
 * without touching any data.
 *
 * NOTE: every Tailwind class below is written out in full on purpose.
 * Tailwind v4 only generates classes it can find as complete strings in the
 * source, so never build these with template strings like `text-${accent}`.
 */
export const CATEGORY_KEYS = ["business", "ai-software"] as const;
export type CategoryKey = (typeof CATEGORY_KEYS)[number];

export interface CategoryStyle {
  /** Hover border on the card */
  border: string;
  /** Hover glow on the card */
  glow: string;
  /** Category badge on the card image */
  badge: string;
  /** Large icon shown when a project has no cover image */
  icon: string;
  /** Title colour on card hover */
  titleHover: string;
  /** Link / call-to-action text colour */
  link: string;
  /** Accent used for the section heading bar */
  bar: string;
  /** Filled call-to-action button */
  solid: string;
}

export interface Category {
  key: CategoryKey;
  name: string;
  description: string;
  style: CategoryStyle;
}

export const CATEGORIES: Record<CategoryKey, Category> = {
  business: {
    key: "business",
    name: "Business Automation & Analytics",
    description:
      "Process automation, dashboards and data tooling built with Excel, Power BI, Power Automate and similar platforms.",
    style: {
      border: "hover:border-secondary",
      glow: "hover:shadow-[0_0_30px_rgba(251,186,107,0.15)]",
      badge: "text-secondary bg-on-secondary/10 border-secondary/20",
      icon: "text-secondary",
      titleHover: "group-hover:text-secondary",
      link: "text-secondary",
      bar: "border-secondary",
      solid: "bg-secondary text-on-secondary",
    },
  },
  "ai-software": {
    key: "ai-software",
    name: "AI & Software Engineering",
    description:
      "AI integrations, RAG chatbots, web platforms, desktop applications and custom AI products.",
    style: {
      border: "hover:border-primary",
      glow: "hover:shadow-[0_0_30px_rgba(105,216,208,0.15)]",
      badge: "text-primary bg-on-primary/10 border-primary/20",
      icon: "text-primary",
      titleHover: "group-hover:text-primary",
      link: "text-primary",
      bar: "border-primary",
      solid: "bg-primary text-on-primary",
    },
  },
};

/** Categories in the order they appear on the site. */
export const CATEGORY_LIST: Category[] = CATEGORY_KEYS.map((k) => CATEGORIES[k]);

export function isCategoryKey(value: unknown): value is CategoryKey {
  return typeof value === "string" && (CATEGORY_KEYS as readonly string[]).includes(value);
}
