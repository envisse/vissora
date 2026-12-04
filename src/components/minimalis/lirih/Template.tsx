import { TemplateAssetGate } from "@/src/components/template/template-asset-gate";
import { getInvitationAudio } from "@/src/features/invitations/audio";
import type { TemplateProps } from "@/src/templates/types";

import type { LirihData, Visual } from "./demo";
import { fontVariables, invitationFonts } from "./fonts";
import { InvitationShell } from "./InvitationShell";
import { ClosingSection } from "./sections/ClosingSection";
import { CountdownSection } from "./sections/CountdownSection";
import { PersonSection } from "./sections/CoupleSection";
import { EventsSection } from "./sections/EventsSection";
import { GallerySection } from "./sections/GallerySection";
import { GiftSection } from "./sections/GiftSection";
import { HeroSection } from "./sections/HeroSection";
import { RsvpSection } from "./sections/RsvpSection";
import { StorySection } from "./sections/StorySection";

function calendarUrl(data: LirihData) {
  const stamp = (value: string) =>
    new Date(value).toISOString().replace(/[-:]|\.\d{3}/g, "");
  const start = data.events[0].startsAt;
  const end = data.events[data.events.length - 1].endsAt;
  const query = new URLSearchParams({
    action: "TEMPLATE",
    text: `Pernikahan ${data.groom.name} & ${data.bride.name}`,
    dates: `${stamp(start)}/${stamp(end)}`,
    location: `${data.venue.name}, ${data.city}`,
  });
  return `https://calendar.google.com/calendar/render?${query}`;
}

function photos(visuals: Visual[]) {
  return visuals.filter((visual) => visual.startsWith("/"));
}

export function Template({ data, guestName }: TemplateProps<LirihData>) {
  const audio = getInvitationAudio(data.audio);
  const date = new Intl.DateTimeFormat("id-ID", {
    dateStyle: "full",
    timeZone: data.timeZone,
  }).format(new Date(data.events[0].startsAt));
  const names = `${data.groom.name} & ${data.bride.name}`;

  return (
    <TemplateAssetGate
      assets={{
        images: [
          ...photos([
            data.opening,
            ...data.hero,
            ...data.story.map(({ visual }) => visual),
            data.groom.visual,
            data.bride.visual,
            data.countdown,
            data.venue.visual,
            data.rsvp.visual,
            data.gifts.visual,
            ...data.gallery,
            data.film.visual,
            data.closing.visual,
          ]),
          data.film.poster,
        ],
        media: [data.film.src, audio?.src],
        fonts: invitationFonts,
      }}
    >
      <InvitationShell
        data={data}
        audio={audio}
        guestName={guestName}
        fontClassName={fontVariables}
      >
        <HeroSection data={data} date={date} />
        <StorySection
          story={data.story}
          names={{ groom: data.groom.name, bride: data.bride.name }}
        />
        <PersonSection id="pria" label="Mempelai Pria" person={data.groom} />
        <PersonSection
          id="wanita"
          label="Mempelai Wanita"
          person={data.bride}
        />
        <CountdownSection
          visual={data.countdown}
          target={data.events[0].startsAt}
          date={date}
          calendarUrl={calendarUrl(data)}
        />
        <EventsSection
          events={data.events}
          venue={data.venue}
          date={date}
          zoneLabel={data.zoneLabel}
          timeZone={data.timeZone}
        />
        <RsvpSection key={guestName} rsvp={data.rsvp} guestName={guestName} />
        <GiftSection gifts={data.gifts} />
        <GallerySection gallery={data.gallery} film={data.film} />
        <ClosingSection closing={data.closing} names={names} />
      </InvitationShell>
    </TemplateAssetGate>
  );
}
