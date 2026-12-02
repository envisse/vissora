import Image from "next/image";

import { TemplateAssetGate } from "@/src/components/template/template-asset-gate";
import { getInvitationAudio } from "@/src/features/invitations/audio";
import type { TemplateProps } from "@/src/templates/types";

import { assetBase } from "./config";
import { Countdown } from "./Countdown";
import type { GapuraData } from "./demo";
import { Gallery } from "./Gallery";
import { GiftCard, RsvpContent } from "./GuestFeatures";
import { InvitationShell } from "./InvitationShell";

const timeZone = "Asia/Makassar";
const plainDate = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "long",
  timeZone,
});
const dayDate = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "full",
  timeZone,
});
const clockTime = new Intl.DateTimeFormat("id-ID", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone,
});

export function Template({ data, guestName }: TemplateProps<GapuraData>) {
  const audio = getInvitationAudio(data.audio);
  const date = new Date(data.date);
  const couple = `${data.groom.name} & ${data.bride.name}`;
  const ceremony = data.events[0];
  const displayDate = plainDate.format(date);

  return (
    <TemplateAssetGate
      assets={{
        images: [
          data.cover.src,
          data.cover.mobile,
          data.cover.desktop,
          `${assetBase}/relief-column.webp`,
          `${assetBase}/relief-medallion.webp`,
          data.closingPhoto.src,
          data.bride.photo.src,
          data.groom.photo.src,
          data.video.poster.src,
          ...data.events.map(({ photo }) => photo.src),
          ...data.gallery.flatMap(({ src, full }) => [src, full]),
        ],
        media: [data.video.src, audio?.src],
        fonts: ['16px "VissoraGapura"', 'italic 16px "VissoraGapura"'],
      }}
    >
      <InvitationShell
        data={data}
        guestName={guestName}
        audio={audio}
        displayDate={displayDate}
        fullDate={dayDate.format(date)}
        content={{
          kutipan: (
            <div className="wrap quote-layout reveal">
              <div className="quote-slab">
                <p className="eyebrow" id="quote-title">
                  Sepatah kata
                </p>
                <blockquote data-fade="">“{data.quote}”</blockquote>
                <p className="signed">{couple}</p>
              </div>
            </div>
          ),
          mempelai: (
            <div className="wrap couple-layout reveal">
              <p className="eyebrow">Bersama keluarga</p>
              <div className="portrait-panels">
                {(["groom", "bride"] as const).map((role) => {
                  const { fullName, family, photo } = data[role];
                  return (
                    <article
                      key={role}
                      className={`portrait ${role === "groom" ? "portrait-surya" : "portrait-ayu"}`}
                      aria-labelledby={`${role}-name`}
                      data-fade=""
                    >
                      <figure>
                        <Image {...photo} unoptimized />
                      </figure>
                      <div className="portrait-name">
                        <p className="portrait-label">
                          {role === "groom"
                            ? "Mempelai pria"
                            : "Mempelai wanita"}
                        </p>
                        <h3 id={`${role}-name`}>{fullName}</h3>
                        <p>{family}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ),
          countdown: (
            <div className="wrap count-layout reveal">
              <p className="eyebrow">Sampai kita bertemu</p>
              <h2 id="count-title">Menuju hari bahagia</h2>
              <div className="count-relief" aria-hidden="true" />
              <Countdown
                target={ceremony.startsAt}
                date={plainDate.format(new Date(ceremony.startsAt))}
                display={clockTime.format(new Date(ceremony.startsAt))}
              />
            </div>
          ),
          acara: (
            <div className="wrap event-layout reveal">
              <h2 id="event-title">Jadwal pernikahan</h2>
              <div className="event-timeline">
                {data.events.map(
                  (
                    { title, startsAt, venue, address, mapsUrl, photo },
                    index,
                  ) => {
                    const start = new Date(startsAt);
                    return (
                      <article
                        key={title}
                        className="event"
                        aria-labelledby={`event-${index}`}
                        data-fade=""
                      >
                        <div className="event-details">
                          <h3 id={`event-${index}`}>{title}</h3>
                          <time dateTime={startsAt}>
                            {dayDate.format(start)}{" "}
                            <span>{clockTime.format(start)} WITA</span>
                          </time>
                          <p className="event-venue">
                            <strong>{venue}</strong>
                            <br />
                            {address}
                          </p>
                          <a
                            className="event-map text-control"
                            href={mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Buka peta ${venue}`}
                          >
                            Buka peta
                          </a>
                        </div>
                        <figure className="event-photo">
                          <Image {...photo} unoptimized />
                        </figure>
                      </article>
                    );
                  },
                )}
              </div>
            </div>
          ),
          rsvp: <RsvpContent wishes={data.wishes} guestName={guestName} />,
          dompet: (
            <div className="wrap reveal">
              <h2 id="gift-title">Dompet digital</h2>
              <p className="gift-note">
                Doa dan kehadiran Anda sudah menjadi hadiah bagi kami.
              </p>
              <div className="wallets">
                {data.gifts.map((gift) => (
                  <GiftCard key={gift.provider} {...gift} />
                ))}
              </div>
              <p className="note">Nomor contoh untuk demo.</p>
            </div>
          ),
          kisah: (
            <div className="wrap story-wrap reveal">
              <h2 id="story-title">Kisah perjalanan</h2>
              <ol className="timeline">
                {data.story.map(({ year, title, description }) => (
                  <li key={year} data-fade="">
                    <time dateTime={year}>{year}</time>
                    <div>
                      <h3>{title}</h3>
                      <p>{description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ),
          galeri: <Gallery gallery={data.gallery} video={data.video} />,
          penutup: (
            <div className="wrap closing-layout reveal">
              <h2 id="closing-title">Terima kasih</h2>
              <p data-fade="">{data.closing}</p>
              <p className="signed">{couple}</p>
              <a className="text-control" href="#awal">
                Kembali ke awal
              </a>
            </div>
          ),
        }}
      />
    </TemplateAssetGate>
  );
}
