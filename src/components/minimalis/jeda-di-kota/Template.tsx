import Image from "next/image";

import { TemplateAssetGate } from "@/src/components/template/template-asset-gate";
import { MapPinIcon } from "@/src/components/ui/heroicons";
import { getInvitationAudio } from "@/src/features/invitations/audio";
import type { TemplateProps } from "@/src/templates/types";

import { ChapterEyebrow } from "./ChapterEyebrow";
import { Countdown } from "./Countdown";
import type { JedaData } from "./demo";
import { invitationFonts } from "./fonts";
import { Gallery, MediaCredits } from "./Gallery";
import { Account, Rsvp, VenueMap } from "./GuestSections";
import { InvitationShell, WidePicture } from "./InvitationShell";

const timeZone = "Asia/Makassar";
const dateFormat = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "long",
  timeZone,
});
const weekdayFormat = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "full",
  timeZone,
});
const clockFormat = new Intl.DateTimeFormat("id-ID", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone,
});

function Portrait({
  person,
  bride = false,
}: {
  person: JedaData["bride"];
  bride?: boolean;
}) {
  return (
    <>
      <Image className="media" {...person.photo} unoptimized />
      <div className="shade portrait-shade" />
      <div className="photo-copy" data-fade="">
        <p className="eyebrow">{bride ? "Mempelai Wanita" : "Mempelai Pria"}</p>
        <h2 id={bride ? "bride-title" : "groom-title"}>{person.fullName}</h2>
        <p>
          {bride ? "Putri" : "Putra"} dari {person.family[0]}
          <br />
          dan {person.family[1]}
        </p>
      </div>
    </>
  );
}

export function Template({ data, guestName }: TemplateProps<JedaData>) {
  const audio = getInvitationAudio(data.audio);
  const date = new Date(data.date);
  const videos = [data.intro, data.countdown, data.film];
  return (
    <TemplateAssetGate
      assets={{
        images: [
          ...videos.map(({ poster }) => poster),
          ...data.hero.flatMap(({ src, wide }) => [src, wide]),
          data.storyPhoto.src,
          data.groom.photo.src,
          data.bride.photo.src,
          ...data.events.map(({ photo }) => photo.src),
          ...data.gallery.flatMap(({ src, full }) => [src, full]),
          data.closing.src,
          data.closing.wide,
        ],
        media: [...videos.map(({ src }) => src), audio?.src],
        fonts: [
          '16px "VissoraJeda"',
          'italic 16px "VissoraJeda"',
          ...invitationFonts,
        ],
      }}
    >
      <InvitationShell
        data={data}
        date={dateFormat.format(date)}
        audio={audio}
        guestName={guestName}
        content={{
          kisah: (
            <div className="contained story-layout">
              <figure className="story-photo" data-fade="">
                <Image {...data.storyPhoto} unoptimized />
              </figure>
              <div className="story-text">
                <div data-fade="">
                  <ChapterEyebrow id="kisah" label="Kisah" />
                  <h2 id="story-title">Kisah perjalanan</h2>
                </div>
                <ol className="story-list">
                  {data.story.map(({ year, title, description }) => (
                    <li key={year} data-fade="">
                      <time dateTime={year}>{year}</time>
                      <div>
                        <h3>{title}</h3>
                        <p>
                          {description.replace(
                            /\{(groom|bride)\}/g,
                            (_, person: "groom" | "bride") => data[person].name,
                          )}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          ),
          pria: <Portrait person={data.groom} />,
          wanita: <Portrait person={data.bride} bride />,
          "hitung-mundur": (
            <Countdown
              target={data.events[0].startsAt}
              date={weekdayFormat.format(new Date(data.events[0].startsAt))}
            />
          ),
          acara: (
            <div className="contained schedule-layout">
              <div className="schedule-main">
                <div className="section-heading" data-fade="">
                  <ChapterEyebrow id="acara" label="Acara" />
                  <h2 id="schedule-title">Jadwal pernikahan</h2>
                  <p>
                    <time dateTime={data.date}>
                      {weekdayFormat.format(date)}
                    </time>
                  </p>
                </div>
                <div className="event-list">
                  {data.events.map(({ title, startsAt, photo }) => (
                    <article className="event" key={startsAt} data-fade="">
                      <div>
                        <h3>{title}</h3>
                        <p>
                          <time dateTime={startsAt}>
                            {clockFormat.format(new Date(startsAt))} WITA
                          </time>
                        </p>
                      </div>
                      <Image {...photo} unoptimized />
                    </article>
                  ))}
                </div>
              </div>
              <div className="schedule-place">
                <div className="venue" data-fade="">
                  <p className="eyebrow">Lokasi</p>
                  <p className="venue-name">{data.venue.name}</p>
                  <p className="venue-address">{data.venue.address}</p>
                  <a
                    className="btn ink-button venue-link"
                    href={data.venue.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MapPinIcon className="size-4" />
                    Buka Peta
                  </a>
                </div>
                <VenueMap
                  title={`Google Maps lokasi ${data.venue.name}`}
                  src={data.venue.embed}
                />
              </div>
            </div>
          ),
          rsvp: <Rsvp date={data.rsvpBy} guestName={guestName} />,
          hadiah: (
            <div className="contained gift-wrap">
              <div className="section-heading" data-fade="">
                <ChapterEyebrow id="hadiah" label="Tanda kasih" />
                <h2 id="gift-title">Dompet digital</h2>
                <p>Terima kasih atas doa dan perhatian Anda.</p>
              </div>
              <div className="accounts">
                {data.gifts.map(({ bank, owner, number }) => (
                  <Account
                    key={bank}
                    bank={bank}
                    name={data[owner].fullName}
                    number={number}
                  />
                ))}
              </div>
              <p className="demo-note gift-note" data-fade="">
                Nomor di atas adalah contoh rekening untuk demo undangan.
              </p>
            </div>
          ),
          galeri: <Gallery gallery={data.gallery} film={data.film} />,
          penutup: (
            <>
              <WidePicture photo={data.closing} imageClassName="media" />
              <div className="shade portrait-shade" />
              <div className="photo-copy closing-copy" data-fade="">
                <h2 id="closing-title">Terima kasih</h2>
                <p>{data.closingMessage}</p>
                <p className="signature">
                  {data.groom.name} <i>&amp;</i> {data.bride.name}
                </p>
                <MediaCredits />
              </div>
            </>
          ),
        }}
      />
    </TemplateAssetGate>
  );
}
