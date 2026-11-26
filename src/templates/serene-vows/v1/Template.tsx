import type { InvitationData } from "@/src/features/invitations/types";

import type { TemplateProps } from "../../types";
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

  return (
    <main className={styles.template} lang="id">
      <CoverSection
        couple={[data.bride.name, data.groom.name]}
        cover={data.cover}
        guestName={guestName}
        music={data.music}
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
  );
}
