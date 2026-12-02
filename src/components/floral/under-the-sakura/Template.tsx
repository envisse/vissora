import { TemplateAssetGate } from "@/src/components/template/template-asset-gate";
import { getInvitationAudio } from "@/src/features/invitations/audio";
import type { TemplateProps } from "@/src/templates/types";

import type { SakuraData } from "./demo";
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

export function Template({ data, guestName }: TemplateProps<SakuraData>) {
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
          data.video.poster,
          ...data.gallery.map(({ src }) => src),
        ],
        media: [data.video.src, audio?.src],
      }}
    >
      <InvitationShell data={data} audio={audio} guestName={guestName}>
        <QuoteSection quote={data.quote} couple={couple} />
        <CoupleSection
          groom={data.groom}
          bride={data.bride}
          decoration={data.decoration}
        />
        <CountdownSection
          target={data.ceremony.startsAt}
          decoration={data.decoration}
        />
        <EventsSection
          ceremony={data.ceremony}
          reception={data.reception}
          date={data.date}
        />
        <RsvpSection
          key={guestName}
          wishes={data.wishes}
          guestName={guestName}
          deadline={data.rsvpDeadline}
        />
        <GiftSection gifts={data.gifts} />
        <StorySection story={data.story} />
        <GallerySection
          photos={data.gallery}
          video={data.video.src}
          poster={data.video.poster}
          couple={couple}
        />
        <ClosingSection decoration={data.decoration} couple={couple} />
      </InvitationShell>
    </TemplateAssetGate>
  );
}
