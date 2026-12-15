/** Shared class names for the admin forms (complete strings, as Tailwind v4 needs). */
export const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export const inputClass = `w-full mt-1 bg-surface-container-lowest border border-outline-variant rounded-sm px-3 py-2.5 text-base focus:border-primary ${focusRing}`;

export const smallButton = `border border-outline-variant rounded-sm px-3 py-2 text-xs hover:border-primary cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${focusRing}`;
