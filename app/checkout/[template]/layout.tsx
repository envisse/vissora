import { notFound } from "next/navigation";
import type { ReactNode } from "react";

import { CheckoutShell } from "@/src/features/checkout/checkout-shell";
import { getTemplate } from "@/src/templates/registry";

const palettes: Record<string, { name: string; color: string }> = {
  "serene-vows": { name: "Krem & emas", color: "#d4b78d" },
  "ivory-letter": { name: "Ivory Letter", color: "#a38b62" },
  kitetsu: { name: "Hinoki", color: "#ad916b" },
  midnight: { name: "Midnight", color: "#6c84b7" },
  "laras-keraton": { name: "Soga", color: "#d0a365" },
  wildflower: { name: "Hijau zaitun", color: "#354b30" },
  "under-the-sakura": { name: "Sakura", color: "#8d505e" },
};

export const metadata = {
  title: "Checkout | Vissora",
  robots: { index: false },
};

export default async function CheckoutLayout({
  params,
  children,
}: {
  params: Promise<{ template: string }>;
  children: ReactNode;
}) {
  const { template } = await params;
  const entry = getTemplate(template);
  if (!entry) notFound();

  return (
    <CheckoutShell template={{ ...entry.config, palette: palettes[template] }}>
      {children}
    </CheckoutShell>
  );
}
