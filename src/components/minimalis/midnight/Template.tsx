import { TemplateAssetGate } from "@/src/components/template/template-asset-gate";
import { getInvitationAudio } from "@/src/features/invitations/audio";
import type { TemplateProps } from "@/src/templates/types";

import type { MidnightData } from "./demo";
import { InvitationShell } from "./InvitationShell";
import {
  ClosingSection,
  CoupleSection,
  EventsSection,
  StorySection,
} from "./sections/AlbumSections";
import { GallerySection } from "./sections/GallerySection";
import { GiftSection } from "./sections/GiftSection";
import { RsvpSection } from "./sections/RsvpSection";

export function Template({ data, guestName }: TemplateProps<MidnightData>) {
  const audio = getInvitationAudio(data.audio);
  const couple = `${data.groom.name} & ${data.bride.name}`;

  return (
    <TemplateAssetGate
      assets={{
        images: [
          data.cover.src,
          data.groom.photo.src,
          data.bride.photo.src,
          data.storyPhoto.src,
          data.closing.src,
          ...data.gallery.map(({ src }) => src),
        ],
        media: [data.video, audio?.src],
        fonts: ['1rem "Tide"', 'italic 1rem "Tide"'],
      }}
    >
      <InvitationShell data={data} audio={audio} guestName={guestName}>
        <CoupleSection groom={data.groom} bride={data.bride} />
        <StorySection story={data.story} storyPhoto={data.storyPhoto} />
        <EventsSection
          ceremony={data.ceremony}
          reception={data.reception}
          calendar={data.calendar}
          guestInfo={data.guestInfo}
        />
        <GallerySection
          photos={data.gallery}
          video={data.video}
          poster={data.cover.src}
          couple={couple}
        />
        <RsvpSection
          key={guestName}
          wishes={data.wishes}
          deadline={data.rsvpDeadline}
          guestName={guestName}
        />
        <GiftSection gifts={data.gifts} />
        <ClosingSection
          closing={data.closing}
          city={data.city}
          couple={couple}
        />
      </InvitationShell>
    </TemplateAssetGate>
  );
}
