import type { ComponentType } from "react";

export type TemplateConfig = {
  slug: string;
  version: `v${number}`;
  name: string;
  description: string;
  thumbnail: string;
};

export type TemplateProps<Data> = {
  data: Data;
  guestName?: string;
};

export type TemplateDefinition<Data> = {
  config: TemplateConfig;
  schema: { parse: (input: unknown) => Data };
  demo: Data;
  Template: ComponentType<TemplateProps<Data>>;
};
