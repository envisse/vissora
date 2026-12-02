"use client";

import Image from "next/image";
import { type ReactNode, useEffect, useRef, useState } from "react";

import type { AudioClip } from "@/src/features/invitations/audio";
import { playAudioClip } from "@/src/features/invitations/components/ClipAudio";
import { MusicPlayer } from "@/src/features/invitations/components/MusicPlayer";

import { chapters, tones, type Tone } from "./config";
import type { MidnightData } from "./demo";
import styles from "./styles.module.css";

const toneKey = "vissora-midnight-tone";
const dateFormat = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "full",
  timeZone: "Asia/Makassar",
});

export function InvitationShell({
  data,
  guestName,
  audio,
  children,
}: {
  data: Pick<
    MidnightData,
    "tone" | "date" | "cover" | "venue" | "city" | "groom" | "bride"
  >;
  guestName?: string;
  audio?: AudioClip;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [tone, setTone] = useState(data.tone);
  const [active, setActive] = useState<string>("awal");

  useEffect(() => {
    const album = root.current;
    if (!album) return;
    const frame = requestAnimationFrame(() => {
      try {
        const saved = localStorage.getItem(toneKey);
        const selected = tones.find(({ id }) => id === saved);
        if (selected) setTone(selected.id);
      } catch {}
      const chapter = chapters.find(({ id }) => location.hash === `#${id}`);
      if (chapter)
        album
          .querySelector(`#${chapter.id}`)
          ?.scrollIntoView({ behavior: "instant" });
    });

    if (typeof IntersectionObserver === "undefined")
      return () => cancelAnimationFrame(frame);

    const chapterObserver = new IntersectionObserver(
      (entries) => {
        const section = entries.find((entry) => entry.isIntersecting);
        if (section) setActive(section.target.id);
      },
      { root: album, rootMargin: "-49% 0px -49% 0px" },
    );
    album
      .querySelectorAll("main > section[id]")
      .forEach((section) => chapterObserver.observe(section));

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          target.setAttribute("data-revealed", "");
          revealObserver.unobserve(target);
        }
      },
      { root: album, rootMargin: "0px 0px -5% 0px" },
    );
    album.setAttribute("data-reveal-ready", "");
    album
      .querySelectorAll("[data-reveal]")
      .forEach((element) => revealObserver.observe(element));

    return () => {
      cancelAnimationFrame(frame);
      chapterObserver.disconnect();
      revealObserver.disconnect();
      album.removeAttribute("data-reveal-ready");
    };
  }, []);

  function changeTone(value: Tone) {
    setTone(value);
    try {
      localStorage.setItem(toneKey, value);
    } catch {}
  }

  function startMusic() {
    const player = audioRef.current;
    if (audio && player?.paused)
      void playAudioClip(player, audio).catch(() => {});
  }

  return (
    <div ref={root} className={styles.template} data-tone={tone} lang="id">
      <main>
        <section
          className="album-opening"
          id="awal"
          aria-labelledby="couple-names"
        >
          <header className="album-header">
            <a href="#awal" className="brand">
              Vissora<span>.</span>
            </a>
            <nav aria-label="Navigasi undangan">
              <a href="#acara">Acara</a>
              <a href="#galeri">Galeri</a>
              <a href="#rsvp">RSVP</a>
            </nav>
          </header>
          <div className="album-cover">
            <div className="album-letter" data-reveal="">
              <p className="kicker">Undangan pernikahan</p>
              <h1 id="couple-names">
                {data.groom.name} <em>&amp;</em> {data.bride.name}
              </h1>
              <p className="album-date">
                <time dateTime={data.date}>
                  {dateFormat.format(new Date(data.date))}
                </time>
                <span>
                  {data.venue}, {data.city}
                </span>
              </p>
              <div className="cover-guest">
                <p>
                  Kepada Yth.
                  <strong>{guestName || "Bapak / Ibu / Saudara/i"}</strong>
                </p>
                <a
                  className="button button-primary"
                  href="#mempelai"
                  onClick={startMusic}
                >
                  Buka Undangan
                </a>
              </div>
            </div>
            <figure className="album-cover-photo" data-reveal="">
              <Image
                src={data.cover.src}
                alt={data.cover.alt}
                width={1536}
                height={1024}
                unoptimized
                loading="eager"
                fetchPriority="high"
              />
            </figure>
            <div className="album-tones" data-reveal="">
              <div
                className="tone-picker"
                role="group"
                aria-label="Nuansa undangan"
              >
                {tones.map(({ id, label }) => (
                  <button
                    key={id}
                    type="button"
                    data-tone={id}
                    aria-pressed={tone === id}
                    onClick={() => changeTone(id)}
                  >
                    <i aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
        {children}
      </main>
      <nav className="chapters" aria-label="Bagian undangan">
        {chapters.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            aria-label={label}
            aria-current={active === id ? "location" : undefined}
          />
        ))}
      </nav>
      {audio && (
        <MusicPlayer clip={audio} audioRef={audioRef} className="bottom-16" />
      )}
    </div>
  );
}
