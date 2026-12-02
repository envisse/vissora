import Image from "next/image";

import { Button } from "@/src/components/ui/button";
import { Countdown } from "@/src/features/invitations/components/Countdown";
import type { InvitationEvent } from "@/src/features/invitations/types";
import { cn } from "@/lib/utils";

import styles from "../styles.module.css";
import { Reveal } from "./Reveal";

export function CountdownSection({
  event,
  decoration,
  couple,
}: {
  event: InvitationEvent;
  decoration: string;
  couple: string;
}) {
  const calendarDate = (date: string) =>
    new Date(date).toISOString().replace(/[-:]|\.\d{3}/g, "");
  const calendar = new URL("https://calendar.google.com/calendar/render");
  calendar.search = new URLSearchParams({
    action: "TEMPLATE",
    text: `${event.title} ${couple}`,
    dates: `${calendarDate(event.startsAt)}/${calendarDate(event.endsAt)}`,
    location: `${event.venue}, ${event.address}`,
  }).toString();

  return (
    <section
      aria-labelledby="countdown-title"
      className={cn(
        styles.photoSection,
        "min-h-[30rem] place-items-center py-16 text-center",
      )}
    >
      <Image
        src={decoration}
        alt=""
        fill
        sizes="100vw"
        unoptimized
        className={styles.dimPhoto}
      />
      <div className="relative w-full font-light">
        <Reveal from="top">
          <h2
            id="countdown-title"
            className={cn(
              styles.manrope,
              "mb-8 text-3xl tracking-wider uppercase sm:text-4xl",
            )}
          >
            Countdown
          </h2>
        </Reveal>
        <Reveal delay={500} className={styles.manrope}>
          <Countdown target={event.startsAt} variant="plain" />
          <Button asChild className={cn(styles.lightButton, "mt-8")}>
            <a href={calendar.href} target="_blank" rel="noreferrer">
              SAVE THE DATE
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
