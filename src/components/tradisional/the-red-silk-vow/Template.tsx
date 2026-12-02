import Image from "next/image";

import { TemplateAssetGate } from "@/src/components/template/template-asset-gate";
import { getInvitationAudio } from "@/src/features/invitations/audio";
import type { TemplateProps } from "@/src/templates/types";

import { SilkCountdown } from "./Countdown";
import type { SilkData } from "./demo";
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

export function Template({ data, guestName }: TemplateProps<SilkData>) {
  const audio = getInvitationAudio(data.audio);
  const date = new Date(data.date);
  const couple = `${data.bride.name} & ${data.groom.name}`;
  return (
    <TemplateAssetGate
      assets={{
        images: [
          data.video.poster.src,
          data.closingPhoto.desktop,
          data.closingPhoto.mobile,
          data.bride.photo.src,
          data.groom.photo.src,
          ...data.gallery.flatMap(({ src, full }) => [src, full]),
        ],
        media: [data.video.src, audio?.src],
        fonts: [
          '500 16px "VissoraRedSilk"',
          'italic 500 16px "VissoraRedSilk"',
        ],
      }}
    >
      <InvitationShell
        data={data}
        displayDate={plainDate.format(date)}
        audio={audio}
        guestName={guestName}
        content={{
          kutipan: (
            <div className="wrap quote-wrap reveal">
              <div className="quote-thread" aria-hidden="true" />
              <p className="eyebrow" id="quote-title">
                Sepatah kata
              </p>
              <blockquote>“{data.quote}”</blockquote>
              <p className="signed">{couple}</p>
            </div>
          ),
          mempelai: (
            <div className="wrap reveal">
              <p className="eyebrow">Keluarga kami</p>
              <h2 id="couple-title">Kedua mempelai</h2>
              <div className="portraits">
                {(["bride", "groom"] as const).map((key) => {
                  const { fullName, family, photo } = data[key];
                  return (
                    <article
                      key={key}
                      className={`portrait ${key}`}
                      data-fade=""
                    >
                      <figure>
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          width={photo.width}
                          height={photo.height}
                          unoptimized
                        />
                      </figure>
                      <div>
                        <h3>{fullName}</h3>
                        <p>{family}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ),
          acara: (
            <div className="wrap event-wrap reveal">
              <header className="event-heading">
                <p className="eyebrow">{dayDate.format(date)}</p>
                <h2 id="event-title">Jadwal pernikahan</h2>
              </header>
              <SilkCountdown target={data.events[0].startsAt} />
              <div className="event-list">
                {data.events.map(
                  ({ title, startsAt, venue, address, mapsUrl }) => (
                    <article key={`${title}-${startsAt}`} data-fade="">
                      <time dateTime={startsAt}>
                        <b>{clockTime.format(new Date(startsAt))}</b>
                        <span>WITA</span>
                      </time>
                      <div className="event-info">
                        <h3>{title}</h3>
                        <p>
                          {venue}
                          <br />
                          {address}
                        </p>
                        <a
                          className="text-link"
                          href={mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Buka peta ${title}`}
                        >
                          Buka peta
                        </a>
                      </div>
                    </article>
                  ),
                )}
              </div>
            </div>
          ),
          rsvp: (
            <RsvpContent
              key={guestName}
              guestName={guestName}
              wishes={data.wishes}
            />
          ),
          dompet: (
            <div className="wrap gift-wrap reveal">
              <p className="eyebrow">Hadiah pernikahan</p>
              <h2 id="gift-title">Dompet digital</h2>
              <p className="gift-note">
                Doa dan kehadiran Anda sudah menjadi hadiah bagi kami.
              </p>
              <div className="gift-stack">
                {data.gifts.map((gift) => (
                  <GiftCard key={gift.provider} {...gift} />
                ))}
              </div>
              <p className="quiet">Nomor contoh untuk demo.</p>
            </div>
          ),
          kisah: (
            <div className="wrap story-wrap reveal">
              <p className="eyebrow">Benang merah kami</p>
              <h2 id="story-title">Kisah perjalanan</h2>
              <ol className="story-list">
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
            <div className="wrap closing-wrap reveal">
              <span className="seal" aria-hidden="true">
                <i className="embroidered-knot" />
              </span>
              <h2 id="closing-title">Terima kasih</h2>
              <p data-fade="">{data.closing}</p>
              <p className="signed">{couple}</p>
              <a className="button slim" href="#awal">
                Kembali ke awal
              </a>
            </div>
          ),
        }}
      />
    </TemplateAssetGate>
  );
}
