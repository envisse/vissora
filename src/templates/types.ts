import type { ComponentType } from "react";

import type { TemplatePrice } from "./pricing";

export type TemplateCategory = "minimalis" | "floral" | "tradisional";

export type TemplateConfig = {
  slug: string;
  category: TemplateCategory;
  name: string;
  description: string;
  thumbnail: string;
  price: TemplatePrice;
};

export type TemplateProps<Data> = {
  data: Data;
  guestName?: string;
};

type TemplateFormField = {
  path: string;
  label: string;
  defaultValue: string;
  required?: boolean;
} & (
  | { type: "text" | "textarea" }
  | { type: "select"; options: readonly string[] }
);

export type TemplateFormSchema = {
  groups: readonly {
    id: string;
    label: string;
    fields: readonly TemplateFormField[];
  }[];
};

export type TemplateDefinition<Data> = {
  config: TemplateConfig;
  schema: { parse: (input: unknown) => Data };
  formSchema: TemplateFormSchema;
  demo: Data;
  Template: ComponentType<TemplateProps<Data>>;
  PreviewCard: ComponentType;
};
