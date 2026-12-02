export const templatePriceClasses = {
  199_000: "Simpel",
  349_000: "Berkesan",
  499_000: "Istimewa",
} as const;

export type TemplatePrice = keyof typeof templatePriceClasses;
