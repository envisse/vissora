import { getInvitationAudio } from "@/src/features/invitations/audio";
import { TemplateAssetGate } from "@/src/components/template/template-asset-gate";
import type { InvitationData } from "@/src/features/invitations/types";

import type { TemplateProps } from "@/src/templates/types";
import { ClosingSection } from "./sections/ClosingSection";
import { CountdownSection } from "./sections/CountdownSection";
import { CoupleSection } from "./sections/CoupleSection";
import { CoverSection } from "./sections/CoverSection";
import { EventsSection } from "./sections/EventsSection";
import { GallerySection } from "./sections/GallerySection";
import { HostsSection } from "./sections/HostsSection";
import { QuoteSection } from "./sections/QuoteSection";
import { RsvpSection } from "./sections/RsvpSection";
import styles from "./styles.module.css";

const weddingDate = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "long",
  timeZone: "Asia/Makassar",
});

export function Template({ data, guestName }: TemplateProps<InvitationData>) {
  const couple = `${data.bride.name} & ${data.groom.name}`;
  const event = data.events[0];
  const audio = getInvitationAudio(data.audio, data.music);

  return (
    <TemplateAssetGate
      assets={{
        images: [
          data.cover.portrait,
          data.cover.landscape,
          data.closing.portrait,
          data.closing.landscape,
          data.bride.photo,
          data.groom.photo,
          data.decoration,
          ...data.gallery.map(({ src }) => src),
        ],
        media: [audio?.src],
        fonts: [
          '16px "Inter"',
          '16px "Manrope"',
          '16px "Gowun Batang"',
          '16px "Italianno"',
        ],
      }}
    >
      <main className={styles.template} lang="id">
        <CoverSection
          couple={[data.bride.name, data.groom.name]}
          cover={data.cover}
          guestName={guestName}
          audio={audio}
        >
          <QuoteSection
            couple={couple}
            cover={data.cover}
            date={weddingDate.format(new Date(event.startsAt))}
            quote={data.quote}
          />
          <CoupleSection bride={data.bride} groom={data.groom} />
          <CountdownSection
            event={event}
            decoration={data.decoration}
            couple={couple}
          />
          <EventsSection events={data.events} />
          <RsvpSection initialWishes={data.wishes} guestName={guestName} />
          <GallerySection photos={data.gallery} />
          <HostsSection hosts={data.hosts} />
          <ClosingSection closing={data.closing} couple={couple} />
        </CoverSection>
      </main>
    </TemplateAssetGate>
  );
}
