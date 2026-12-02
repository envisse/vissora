import { templatePriceClasses, type TemplatePrice } from "./pricing";
import type { TemplateCategory } from "./types";

export const templateCategories = [
  { label: "Minimalis", category: "minimalis" },
  { label: "Floral & natural", category: "floral" },
  { label: "Tradisional", category: "tradisional" },
] satisfies { label: string; category: TemplateCategory }[];

export const templatePrices = (
  Object.keys(templatePriceClasses) as `${TemplatePrice}`[]
).map((price) => Number(price) as TemplatePrice);

type CatalogFilters = {
  category?: TemplateCategory;
  price?: TemplatePrice;
};

export function templateCatalogHref({ category, price }: CatalogFilters = {}) {
  const query = new URLSearchParams();
  if (category) query.set("kategori", category);
  if (price) query.set("harga", String(price));
  const search = query.toString();
  return search ? `/templates?${search}` : "/templates";
}
