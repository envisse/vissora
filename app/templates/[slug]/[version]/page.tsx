import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { RSVP_MAX_NAME } from "@/src/features/invitations/validation";
import { getTemplate } from "@/src/templates/registry";

type PreviewProps = {
  params: Promise<{ slug: string; version: string }>;
  searchParams: Promise<{ to?: string | string[] }>;
};

export async function generateMetadata({
  params,
}: PreviewProps): Promise<Metadata> {
  const { slug, version } = await params;
  const entry = getTemplate(slug, version);
  if (!entry) return {};

  return {
    title: `${entry.config.name} | Vissora`,
    description: entry.config.description,
    robots: { index: false },
  };
}

export default async function TemplatePreview({
  params,
  searchParams,
}: PreviewProps) {
  const [{ slug, version }, { to }] = await Promise.all([params, searchParams]);
  const entry = getTemplate(slug, version);
  if (!entry) notFound();

  const { Template, schema, demo } = entry;
  const guestName =
    typeof to === "string" ? to.trim().slice(0, RSVP_MAX_NAME) : undefined;

  return <Template data={schema.parse(demo)} guestName={guestName} />;
}
