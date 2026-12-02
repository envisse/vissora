import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { EditorTemplatePreview } from "@/src/features/invitations/editor/editor-template-preview";
import { RSVP_MAX_NAME } from "@/src/features/invitations/validation";
import { getTemplate } from "@/src/templates/registry";

type PreviewProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ to?: string | string[]; editor?: string | string[] }>;
};

export async function generateMetadata({
  params,
}: PreviewProps): Promise<Metadata> {
  const { slug } = await params;
  const entry = getTemplate(slug);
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
  const [{ slug }, { to, editor }] = await Promise.all([params, searchParams]);
  const entry = getTemplate(slug);
  if (!entry) notFound();

  if (editor === "1") return <EditorTemplatePreview slug={slug} />;

  const guestName =
    typeof to === "string" ? to.trim().slice(0, RSVP_MAX_NAME) : undefined;

  return entry.renderDemo(guestName);
}
