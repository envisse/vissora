"use client";

import Image from "next/image";
import { type ReactNode, useEffect, useRef } from "react";

import type { AudioClip } from "@/src/features/invitations/audio";
import { playAudioClip } from "@/src/features/invitations/components/ClipAudio";
import { MusicPlayer } from "@/src/features/invitations/components/MusicPlayer";

import type { WildflowerData } from "./demo";
import styles from "./styles.module.css";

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
    WildflowerData,
    "cover" | "decoration" | "groom" | "bride" | "date" | "city"
  >;
  guestName?: string;
  audio?: AudioClip;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const page = root.current;
    if (!page) return;

    const initialSection = Array.from(
      page.querySelectorAll("main > section[id]"),
    ).find(({ id }) => location.hash === `#${id}`);
    initialSection?.scrollIntoView({ behavior: "instant" });

    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          target.setAttribute("data-revealed", "");
          observer.unobserve(target);
        }
      },
      { root: page, threshold: 0.15 },
    );
    page.setAttribute("data-reveal-ready", "");
    page
      .querySelectorAll("[data-reveal]")
      .forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      page.removeAttribute("data-reveal-ready");
    };
  }, []);

  function openInvitation() {
    const player = audioRef.current;
    if (audio && player?.paused)
      void playAudioClip(player, audio).catch(() => {});
  }

  return (
    <div ref={root} className={styles.template} lang="id">
      <main>
        <section className="opening" id="awal" aria-labelledby="couple-title">
          <header className="site-header">
            <a className="brand" href="#awal">
              <span aria-hidden="true">✿</span> vissora
            </a>
            <nav aria-label="Navigasi undangan">
              <a href="#galeri">Galeri</a>
              <a href="#acara">Acara</a>
              <a href="#rsvp">RSVP</a>
            </nav>
          </header>
          <div className="hero">
            <div className="hero-stems" aria-hidden="true">
              <Image
                className="sprig sprig-left"
                src={data.decoration}
                width={400}
                height={600}
                unoptimized
                alt=""
              />
              <Image
                className="sprig sprig-right"
                src={data.decoration}
                width={400}
                height={600}
                unoptimized
                alt=""
              />
              <span className="petals">
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
            </div>
            <div className="hero-wrap wrap">
              <div className="hero-copy">
                <p className="eyebrow">Undangan pernikahan</p>
                <h1 id="couple-title">
                  {data.groom.name} <em>&amp;</em> {data.bride.name}
                </h1>
                <p className="hero-date">
                  <time dateTime={data.date}>
                    {dateFormat.format(new Date(data.date))}
                  </time>{" "}
                  <span>·</span> {data.city}
                </p>
                <div className="recipient">
                  Kepada Yth.
                  <strong>{guestName || "Bapak / Ibu / Saudara/i"}</strong>
                </div>
                <a className="button" href="#quote" onClick={openInvitation}>
                  Buka Undangan
                </a>
              </div>
              <figure className="hero-photo" data-reveal="">
                <Image
                  {...data.cover}
                  alt={data.cover.alt}
                  unoptimized
                  fetchPriority="high"
                  loading="eager"
                />
              </figure>
            </div>
          </div>
        </section>
        {children}
      </main>
      {audio && <MusicPlayer clip={audio} audioRef={audioRef} />}
    </div>
  );
}
