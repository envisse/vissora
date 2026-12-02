"use client";

import Image from "next/image";
import { type ReactNode, useEffect, useRef, useState } from "react";

import type { AudioClip } from "@/src/features/invitations/audio";
import { playAudioClip } from "@/src/features/invitations/components/ClipAudio";
import { MusicPlayer } from "@/src/features/invitations/components/MusicPlayer";

import type { SakuraData } from "./demo";
import { formatEventDate } from "./sections/event-format";
import styles from "./styles.module.css";

export function InvitationShell({
  data,
  guestName,
  audio,
  children,
}: {
  data: Pick<
    SakuraData,
    "cover" | "decoration" | "groom" | "bride" | "date" | "city"
  >;
  guestName?: string;
  audio?: AudioClip;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const page = root.current;
    if (!page) return;
    const chapter = Array.from(
      page.querySelectorAll("main > section[id]"),
    ).find(({ id }) => location.hash === `#${id}`);
    chapter?.scrollIntoView({ behavior: "instant" });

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
    <div
      ref={root}
      className={styles.template}
      lang="id"
      data-motion-paused={paused ? "" : undefined}
    >
      <aside
        className="garden"
        aria-label={`Foto pernikahan ${data.groom.name} dan ${data.bride.name}`}
      >
        <Image
          className="garden-photo"
          {...data.cover}
          alt={data.cover.alt}
          unoptimized
          fetchPriority="high"
          loading="eager"
        />
        <div className="garden-shade" aria-hidden="true" />
        <a href="#awal" className="garden-brand">
          vissora<span>.</span>
        </a>
        <p className="garden-name">
          Under the <i>Sakura</i>
        </p>
      </aside>
      <div className="petal-sky" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </div>
      <button
        type="button"
        className="motion-toggle"
        aria-pressed={paused}
        onClick={() => setPaused((current) => !current)}
      >
        {paused ? "Lanjutkan animasi" : "Jeda animasi"}
      </button>
      <main>
        <section className="opening" id="awal" aria-labelledby="couple">
          <Image
            className="branch opening-branch"
            src={data.decoration}
            width={780}
            height={266}
            unoptimized
            alt=""
            aria-hidden="true"
          />
          <div className="opening-content" data-reveal="">
            <p className="eyebrow">Undangan pernikahan</p>
            <h1 id="couple">
              {data.groom.name} <i>&amp;</i> {data.bride.name}
            </h1>
            <p className="wedding-date">
              <time dateTime={data.date}>{formatEventDate(data.date)}</time>
              <span aria-hidden="true" />
              {data.city}
            </p>
            <div className="recipient">
              <p>Kepada Yth.</p>
              <strong>{guestName || "Bapak / Ibu / Saudara/i"}</strong>
            </div>
            <a
              className="button primary"
              href="#quote"
              onClick={openInvitation}
            >
              Buka Undangan
            </a>
            <nav className="jump" aria-label="Bagian undangan">
              <a href="#acara">Acara</a>
              <a href="#galeri">Galeri</a>
              <a href="#rsvp">RSVP</a>
            </nav>
          </div>
        </section>
        {children}
      </main>
      {audio && <MusicPlayer clip={audio} audioRef={audioRef} />}
    </div>
  );
}
