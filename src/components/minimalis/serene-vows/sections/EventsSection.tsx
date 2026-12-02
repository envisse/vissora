import { Fragment } from "react";

import { Button } from "@/src/components/ui/button";
import type { InvitationEvent } from "@/src/features/invitations/types";
import { cn } from "@/lib/utils";

import styles from "../styles.module.css";
import { Reveal } from "./Reveal";
import { SectionDivider } from "./SectionDivider";

const timeZone = "Asia/Makassar";
const day = new Intl.DateTimeFormat("id-ID", { weekday: "long", timeZone });
const date = new Intl.DateTimeFormat("id-ID", { dateStyle: "long", timeZone });
const time = new Intl.DateTimeFormat("id-ID", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone,
});

export function EventsSection({
  events,
}: {
  events: readonly InvitationEvent[];
}) {
  return (
    <section aria-label="Waktu dan tempat" className="p-4">
      <div className="space-y-10 rounded-3xl border border-yellow-900 py-10 text-center md:space-y-4">
        {events.map((event, index) => {
          const start = new Date(event.startsAt);
          const end = new Date(event.endsAt);

          return (
            <Fragment key={event.title + event.startsAt}>
              {index > 0 && (
                <Reveal>
                  <SectionDivider />
                </Reveal>
              )}
              <Reveal>
                <article className="my-4 flex flex-col items-center px-4 font-light">
                  <div className="space-y-2">
                    <h2 className={cn(styles.script, "text-4xl sm:text-5xl")}>
                      {event.title}
                    </h2>
                    <div className={cn(styles.serif, "text-lg sm:text-xl")}>
                      <p>{day.format(start)}</p>
                      <p>
                        <time dateTime={event.startsAt}>
                          {date.format(start)}
                        </time>
                      </p>
                    </div>
                    <p className={cn(styles.serif, "text-lg sm:text-xl")}>
                      {time.format(start)}–{time.format(end)} WITA
                    </p>
                    <div className="mx-auto max-w-64 text-xs sm:text-sm">
                      <p>{event.venue}</p>
                      <p>{event.address}</p>
                    </div>
                  </div>
                  {event.mapsUrl && (
                    <Button asChild className={cn(styles.darkButton, "mt-8")}>
                      <a href={event.mapsUrl} target="_blank" rel="noreferrer">
                        GOOGLE MAPS
                      </a>
                    </Button>
                  )}
                </article>
              </Reveal>
            </Fragment>
          );
        })}
      </div>
    </section>
  );
}
