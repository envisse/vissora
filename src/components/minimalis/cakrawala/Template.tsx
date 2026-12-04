import { TemplateAssetGate } from "@/src/components/template/template-asset-gate";
import { getInvitationAudio } from "@/src/features/invitations/audio";
import type { TemplateProps } from "@/src/templates/types";

import type { CakrawalaData, Visual } from "./demo";
import { invitationFonts } from "./fonts";
import { InvitationShell } from "./InvitationShell";
import { ClosingSection } from "./sections/ClosingSection";
import { CountdownSection } from "./sections/CountdownSection";
import { EventsSection } from "./sections/EventsSection";
import { GallerySection } from "./sections/GallerySection";
import { GiftSection } from "./sections/GiftSection";
import { HeroSection } from "./sections/HeroSection";
import { PersonSection } from "./sections/PersonSection";
import { RsvpSection } from "./sections/RsvpSection";
import { StorySection } from "./sections/StorySection";

function calendarUrl(data: CakrawalaData) {
  const stamp = (value: string) =>
    new Date(value).toISOString().replace(/[-:]|\.\d{3}/g, "");
  const query = new URLSearchParams({
    action: "TEMPLATE",
    text: `Pernikahan ${data.groom.name} & ${data.bride.name}`,
    dates: `${stamp(data.events[0].startsAt)}/${stamp(data.events[data.events.length - 1].endsAt)}`,
    location: `${data.venue.name}, ${data.venue.address}`,
  });
  return `https://calendar.google.com/calendar/render?${query}`;
}

const photos = (visuals: Visual[]) =>
  visuals.flatMap(({ photo, photoWide }) => [photo, photoWide]);

export function Template({ data, guestName }: TemplateProps<CakrawalaData>) {
  const audio = getInvitationAudio(data.audio);
  const date = new Intl.DateTimeFormat("id-ID", {
    dateStyle: "full",
    timeZone: data.timeZone,
  }).format(new Date(data.events[0].startsAt));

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
            data.countdown.visual,
            data.venue.visual,
            data.rsvp.visual,
            data.gifts.visual,
            ...data.gallery,
            data.closing.visual,
          ]),
          ...data.gallery.map(({ thumb }) => thumb),
        ],
        media: [audio?.src],
        fonts: invitationFonts,
      }}
    >
      <InvitationShell data={data} audio={audio} guestName={guestName}>
        <HeroSection data={data} />
        <StorySection
          story={data.story}
          names={{ groom: data.groom.name, bride: data.bride.name }}
        />
        <PersonSection id="pria" label="Mempelai pria" person={data.groom} />
        <PersonSection id="wanita" label="Mempelai wanita" person={data.bride} />
        <CountdownSection
          countdown={data.countdown}
          target={data.events[0].startsAt}
          date={date}
          calendarUrl={calendarUrl(data)}
        />
        <EventsSection
          events={data.events}
          venue={data.venue}
          zoneLabel={data.zoneLabel}
          timeZone={data.timeZone}
        />
        <RsvpSection key={guestName} rsvp={data.rsvp} guestName={guestName} />
        <GiftSection gifts={data.gifts} />
        <GallerySection gallery={data.gallery} />
        <ClosingSection
          closing={data.closing}
          groom={data.groom.name}
          bride={data.bride.name}
        />
      </InvitationShell>
    </TemplateAssetGate>
  );
}
