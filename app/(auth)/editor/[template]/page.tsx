import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import { TemplateAssetGate } from "@/src/components/template/template-asset-gate";
import { getAccountProfile } from "@/lib/auth/account";
import {
  demoDraft,
  editorThemes,
} from "@/src/features/invitations/editor/demo";
import { InvitationEditor } from "@/src/features/invitations/editor/invitation-editor";
import {
  coupleNameSeparator,
  isInvitationId,
} from "@/src/features/invitations/registration";
import { undanganUserService } from "@/src/services/undangan-user";
import { getTemplate } from "@/src/templates/registry";

export const metadata: Metadata = {
  title: "Editor Undangan | Vissora",
  robots: { index: false },
};

export default async function EditorPage({
  params,
}: {
  params: Promise<{ template: string }>;
}) {
  const [{ template }, profile] = await Promise.all([
    params,
    getAccountProfile(),
  ]);
  if (!profile) redirect("/login");

  const savedInvitation = isInvitationId(template)
    ? await undanganUserService.get(template)
    : null;
  const slug = savedInvitation?.id_template ?? template;
  const registered = getTemplate(slug);
  const theme =
    editorThemes.find((item) => item.slug === slug) ??
    (registered && { ...editorThemes[0], ...registered.config });
  if (!theme) notFound();

  const [bride, groom] =
    savedInvitation?.mempelai.split(coupleNameSeparator) ?? [];
  const initialDraft = savedInvitation
    ? {
        ...demoDraft,
        bride: {
          name: bride ?? "",
          nickname: "",
          father: "",
          mother: "",
        },
        groom: {
          name: groom ?? "",
          nickname: "",
          father: "",
          mother: "",
        },
        events: demoDraft.events.map(({ id, title, timezone }) => ({
          id,
          title,
          timezone,
          date: "",
          start: "",
          end: "",
          venue: "",
          address: "",
          mapsUrl: "",
        })),
        gallery: { ...demoDraft.gallery, photos: [] },
      }
    : {
        ...demoDraft,
        bride: { ...demoDraft.bride, name: "", nickname: "" },
        groom: { ...demoDraft.groom, name: "", nickname: "" },
      };

  return (
    <TemplateAssetGate
      assets={{
        images: [
          initialDraft.bride.photo,
          initialDraft.groom.photo,
          ...initialDraft.gallery.photos.map(({ src }) => src),
        ],
      }}
    >
      <InvitationEditor
        key={savedInvitation?.id ?? theme.slug}
        theme={theme}
        previewSrc={
          registered && `/templates/${registered.config.slug}?editor=1`
        }
        initialDraft={initialDraft}
      />
    </TemplateAssetGate>
  );
}
