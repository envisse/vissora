import { TemplateAssetGate } from "@/src/components/template/template-asset-gate";
import { getInvitationAudio } from "@/src/features/invitations/audio";
import type { TemplateProps } from "@/src/templates/types";

import type { WildflowerData } from "./demo";
import { InvitationShell } from "./InvitationShell";
import { CountdownSection } from "./sections/CountdownSection";
import { GallerySection } from "./sections/GallerySection";
import { GiftSection } from "./sections/GiftSection";
import {
  ClosingSection,
  CoupleSection,
  EventsSection,
  QuoteSection,
  StorySection,
} from "./sections/InvitationSections";
import { RsvpSection } from "./sections/RsvpSection";

export function Template({ data, guestName }: TemplateProps<WildflowerData>) {
  const audio = getInvitationAudio(data.audio);
  const couple = `${data.groom.name} & ${data.bride.name}`;

  return (
    <TemplateAssetGate
      assets={{
        images: [
          data.cover.src,
          data.decoration,
          data.groom.photo.src,
          data.bride.photo.src,
          data.closingPhoto.src,
          ...data.gallery.map(({ src }) => src),
        ],
        media: [data.video, audio?.src],
      }}
    >
      <InvitationShell data={data} audio={audio} guestName={guestName}>
        <QuoteSection quote={data.quote} couple={couple} />
        <CoupleSection groom={data.groom} bride={data.bride} />
        <GallerySection
          photos={data.gallery}
          video={data.video}
          poster={data.cover.src}
          couple={couple}
        />
        <CountdownSection
          target={data.ceremony.startsAt}
          photos={[data.cover, ...data.gallery]}
        />
        <EventsSection
          ceremony={data.ceremony}
          reception={data.reception}
          date={data.date}
          decoration={data.decoration}
        />
        <RsvpSection
          key={guestName}
          wishes={data.wishes}
          guestName={guestName}
          deadline={data.rsvpDeadline}
        />
        <GiftSection gifts={data.gifts} decoration={data.decoration} />
        <StorySection story={data.story} closingPhoto={data.closingPhoto} />
        <ClosingSection
          closingPhoto={data.closingPhoto}
          decoration={data.decoration}
          couple={couple}
        />
      </InvitationShell>
    </TemplateAssetGate>
  );
}
