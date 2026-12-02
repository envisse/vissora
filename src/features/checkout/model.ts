import type { TemplateConfig } from "@/src/templates/types";

export type CheckoutTemplate = Pick<
  TemplateConfig,
  "slug" | "name" | "thumbnail" | "price"
> & {
  palette?: { name: string; color: string };
};

export type CheckoutOrder = {
  id: string;
  invitationId?: string;
  names: [string, string];
  expiresAt: number;
  status: "pending" | "paid";
};

export const previewDuration = 15 * 60_000;
