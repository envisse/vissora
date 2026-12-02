import { getInvitationAudio } from "@/src/features/invitations/audio";
import { TemplateAssetGate } from "@/src/components/template/template-asset-gate";
import type { TemplateProps } from "@/src/templates/types";

import { fontVariables, invitationFonts } from "../ivory-letter/fonts";
import type { KitetsuData } from "./demo";
import { InvitationShell } from "./InvitationShell";
import { ClosingSection } from "./sections/ClosingSection";
import { CoupleSection } from "./sections/CoupleSection";
import { EventsSection } from "./sections/EventsSection";
import { GallerySection } from "./sections/GallerySection";
import { HeroSection } from "./sections/HeroSection";
import { LetterSection } from "./sections/LetterSection";
import { QuoteSection } from "./sections/QuoteSection";
import { RsvpSection } from "./sections/RsvpSection";
import { StorySection } from "./sections/StorySection";

export function Template({ data, guestName }: TemplateProps<KitetsuData>) {
  const audio = getInvitationAudio(data.audio);
  return (
    <TemplateAssetGate
      assets={{
        images: [
          ...Object.values(data.photos),
          ...data.gallery.map(({ src }) => src),
        ],
        media: [audio?.src],
        fonts: invitationFonts,
      }}
    >
      <InvitationShell
        data={data}
        audio={audio}
        guestName={guestName}
        fontClassName={fontVariables}
      >
        <HeroSection data={data} />
        <LetterSection data={data} guestName={guestName} />
        <CoupleSection data={data} />
        <QuoteSection image={data.photos.scenery} />
        <EventsSection data={data} />
        <StorySection data={data} />
        <GallerySection photos={data.gallery} />
        <RsvpSection data={data} guestName={guestName} />
        <ClosingSection data={data} />
      </InvitationShell>
    </TemplateAssetGate>
  );
}
