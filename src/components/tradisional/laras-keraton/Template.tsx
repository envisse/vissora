import { TemplateAssetGate } from "@/src/components/template/template-asset-gate";
import { getInvitationAudio } from "@/src/features/invitations/audio";
import type { TemplateProps } from "@/src/templates/types";

import type { LarasKeratonData } from "./demo";
import { InvitationShell } from "./InvitationShell";
import { ClosingSection } from "./sections/ClosingSection";
import { CoupleSection } from "./sections/CoupleSection";
import { CoverSection } from "./sections/CoverSection";
import { EventsSection } from "./sections/EventsSection";
import { GallerySection } from "./sections/GallerySection";
import { GiftSection } from "./sections/GiftSection";
import { RsvpSection } from "./sections/RsvpSection";
import { VideoSection } from "./sections/VideoSection";

export function Template({ data, guestName }: TemplateProps<LarasKeratonData>) {
  const audio = getInvitationAudio(data.audio);
  const couple = `${data.groom.name} & ${data.bride.name}`;
  const coupleNames = `${data.groom.name} dan ${data.bride.name}`;

  return (
    <TemplateAssetGate
      assets={{
        images: [
          ...Object.values(data.cover),
          data.groom.photo.src,
          data.bride.photo.src,
          data.eventBackdrop,
          data.closing.src,
          data.video.poster,
          ...data.gallery.map(({ src }) => src),
        ],
        media: [data.video.src, audio?.src],
        fonts: ['1rem "Laras"', 'italic 1rem "Laras"'],
      }}
    >
      <InvitationShell
        initialTone={data.tone}
        audio={audio}
        cover={<CoverSection data={data} guestName={guestName} />}
      >
        <CoupleSection groom={data.groom} bride={data.bride} />
        <EventsSection
          events={data.events}
          eventBackdrop={data.eventBackdrop}
        />
        <GallerySection photos={data.gallery} />
        <VideoSection video={data.video} couple={coupleNames} />
        <RsvpSection
          wishes={data.wishes}
          guestName={guestName}
          couple={coupleNames}
        />
        <GiftSection gifts={data.gifts} />
        <ClosingSection photo={data.closing} couple={couple} />
      </InvitationShell>
    </TemplateAssetGate>
  );
}
