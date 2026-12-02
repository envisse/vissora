import Image from "next/image";

import { TemplateAssetGate } from "@/src/components/template/template-asset-gate";
import { getInvitationAudio } from "@/src/features/invitations/audio";
import type { TemplateProps } from "@/src/templates/types";

import { BackgroundPhoto } from "./BackgroundPhoto";
import type { SpringData } from "./demo";
import { InvitationShell } from "./InvitationShell";
import { SpringCountdown } from "./sections/Countdown";
import { GallerySection } from "./sections/GallerySection";
import { RsvpSection } from "./sections/RsvpSection";
import { Wallet } from "./sections/Wallet";

const timeZone = "Asia/Makassar";
const dateFormat = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "full",
  timeZone,
});
const timeFormat = new Intl.DateTimeFormat("id-ID", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone,
});
const monthFormat = new Intl.DateTimeFormat("id-ID", {
  month: "long",
  timeZone,
});

export function Template({ data, guestName }: TemplateProps<SpringData>) {
  const {
    bride,
    groom,
    ceremony,
    reception,
    cover,
    countdownPhoto,
    closingPhoto,
    quotePhoto,
    couplePhoto,
    storyPhoto,
    video,
    gallery,
  } = data;
  const couple = `${bride.name} & ${groom.name}`;
  const audio = getInvitationAudio(data.audio);
  const date = new Date(data.date);
  const displayDate = dateFormat.format(date);

  return (
    <TemplateAssetGate
      assets={{
        images: [
          cover.src,
          cover.mobile,
          data.field,
          countdownPhoto.src,
          countdownPhoto.mobile,
          closingPhoto.src,
          closingPhoto.mobile,
          quotePhoto.src,
          couplePhoto.src,
          storyPhoto.src,
          video.poster,
          ...gallery.map(({ src }) => src),
        ],
        media: [video.src, audio?.src],
      }}
    >
      <InvitationShell
        data={{
          theme: data.theme,
          cover,
          field: data.field,
          date: data.date,
          city: data.city,
          bride,
          groom,
        }}
        displayDate={displayDate}
        guestName={guestName}
        audio={audio}
      >
        <section className="quote section" id="kutipan" aria-label="Kutipan">
          <div className="wrap quote-layout" data-reveal="">
            <figure>
              <Image {...quotePhoto} width={900} height={1350} unoptimized />
            </figure>
            <div>
              <blockquote>“{data.quote}”</blockquote>
              <p>{couple}</p>
            </div>
          </div>
        </section>
        <section
          className="couple section"
          id="mempelai"
          aria-labelledby="couple-title"
        >
          <div className="wrap">
            <h2 id="couple-title" data-reveal="">
              Kedua <i>mempelai</i>
            </h2>
            <div className="spread">
              <figure data-reveal="">
                <Image {...couplePhoto} width={800} height={1200} unoptimized />
              </figure>
              <div className="profile bride" data-reveal="">
                <p className="eyebrow">Mempelai wanita</p>
                <h3>{bride.fullName}</h3>
                <p>{bride.family}</p>
              </div>
              <div className="profile groom" data-reveal="">
                <p className="eyebrow">Mempelai pria</p>
                <h3>{groom.fullName}</h3>
                <p>{groom.family}</p>
              </div>
            </div>
          </div>
        </section>
        <section
          className="countdown section photo-section"
          id="countdown"
          aria-labelledby="countdown-title"
        >
          <BackgroundPhoto
            className="section-photo countdown-photo"
            {...countdownPhoto}
          />
          <div className="wrap countdown-layout" data-reveal="">
            <div className="date-stamp">
              <span>{monthFormat.format(date)}</span>
              <strong>{date.getUTCDate()}</strong>
              <span>{date.getUTCFullYear()}</span>
            </div>
            <div>
              <h2 id="countdown-title">
                Menuju <i>akad</i>
              </h2>
              <p>
                {displayDate} · {timeFormat.format(new Date(ceremony.startsAt))}{" "}
                WITA
              </p>
              <SpringCountdown target={ceremony.startsAt} />
            </div>
          </div>
        </section>
        <section
          className="events section"
          id="acara"
          aria-labelledby="event-title"
        >
          <div className="wrap">
            <h2 id="event-title" data-reveal="">
              Jadwal <i>pernikahan</i>
            </h2>
            <p className="lead" data-reveal="">
              {displayDate}
            </p>
            <div className="event-grid">
              {[ceremony, reception].map((event) => (
                <article key={event.startsAt} data-reveal="">
                  <p className="event-time">
                    <time dateTime={event.startsAt}>
                      {timeFormat.format(new Date(event.startsAt))} WITA
                    </time>
                  </p>
                  <h3>{event.title}</h3>
                  <p>
                    <strong>{event.venue}</strong>
                    <br />
                    {event.address}
                  </p>
                  <a
                    className="button outline"
                    href={event.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Buka peta lokasi ${event.title}`}
                  >
                    Buka Peta
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section
          className="story section"
          id="kisah"
          aria-labelledby="story-title"
        >
          <div className="wrap">
            <div className="story-heading" data-reveal="">
              <h2 id="story-title">
                Kisah <i>perjalanan</i>
              </h2>
              <Image
                src={storyPhoto.src}
                alt={storyPhoto.alt}
                width={800}
                height={1200}
                unoptimized
              />
            </div>
            <ol className="story-grid">
              {data.story.map(({ year, title, description }) => (
                <li key={year} data-reveal="">
                  <time dateTime={year}>{year}</time>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <GallerySection gallery={gallery} video={video} />
        <RsvpSection
          key={guestName}
          guestName={guestName}
          wishes={data.wishes}
          deadline={data.rsvpDeadline}
        />
        <section
          className="gift section"
          id="dompet"
          aria-labelledby="gift-title"
        >
          <div className="wrap gift-layout">
            <div data-reveal="">
              <h2 id="gift-title">
                Dompet <i>digital</i>
              </h2>
              <p className="lead">
                Kehadiran dan doa Anda sudah berarti bagi kami. Bila ingin
                mengirim hadiah, silakan pilih dompet digital yang tersedia.
              </p>
              <p className="note">Kedua nomor fiktif untuk demo.</p>
            </div>
            <div className="wallets">
              {data.gifts.map((gift) => (
                <Wallet key={gift.provider} {...gift} />
              ))}
            </div>
          </div>
        </section>
        <section
          className="closing section photo-section"
          id="penutup"
          aria-labelledby="closing-title"
        >
          <BackgroundPhoto
            className="section-photo closing-photo"
            {...closingPhoto}
          />
          <div className="wrap" data-reveal="">
            <h2 id="closing-title">
              Terima <i>kasih</i>
            </h2>
            <p>
              Kami akan sangat bahagia jika Bapak, Ibu, dan Saudara/i berkenan
              hadir serta memberikan doa restu. Sampai bertemu di hari bahagia
              kami.
            </p>
            <p className="signature">{couple}</p>
            <a href="#awal" className="button outline">
              Kembali ke awal
            </a>
            <small>Spring Reverie · Demo Vissora</small>
          </div>
        </section>
      </InvitationShell>
    </TemplateAssetGate>
  );
}
