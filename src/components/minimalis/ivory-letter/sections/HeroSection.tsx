"use client";

import { useEffect, useRef, useState } from "react";
import { useTemplateMediaSource } from "@/src/components/template/template-asset-gate";
import type { IvoryLetterData } from "../demo";

const date = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "full",
  timeZone: "UTC",
});

export function HeroSection({ data }: { data: IvoryLetterData }) {
  const videoSrc = useTemplateMediaSource(data.video);
  const video = useRef<HTMLVideoElement>(null);
  const hero = useRef<HTMLElement>(null);
  const manuallyPaused = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const player = video.current;
    const section = hero.current;
    if (!player || !section) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function syncVideo() {
      if (!player || !section) return;
      const { top, bottom } = section.getBoundingClientRect();
      if (document.hidden || bottom < 0 || top > window.innerHeight) {
        player.pause();
      } else if (!manuallyPaused.current && !motion.matches) {
        void player.play().catch(() => {});
      }
    }

    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(syncVideo);
    observer?.observe(section);
    document.addEventListener("visibilitychange", syncVideo);
    syncVideo();
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", syncVideo);
    };
  }, []);

  function toggleVideo() {
    const player = video.current;
    if (!player) return;
    manuallyPaused.current = !player.paused;
    if (player.paused) void player.play().catch(() => {});
    else player.pause();
  }

  return (
    <section
      className="hero hero-video-section"
      id="home"
      ref={hero}
      aria-labelledby="couple-title"
    >
      <div className="hero-media">
        <video
          ref={video}
          src={videoSrc}
          poster={data.photos.poster}
          muted
          loop
          playsInline
          preload="none"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          aria-label="Video ilustrasi pasangan pengantin berjalan bersama"
        />
        <div className="hero-shade" aria-hidden="true" />
      </div>
      <div className="hero-copy">
        <div className="hero-topline">
          <span>THE WEDDING OF</span>
          <span>
            {data.city.toUpperCase()} · {data.date.slice(0, 4)}
          </span>
        </div>
        <div className="hero-title">
          <p className="eyebrow">A LITTLE LETTER ABOUT FOREVER</p>
          <h1 id="couple-title">
            {data.bride.name} <em>&amp;</em> {data.groom.name}
          </h1>
          <p className="hero-intro">
            Dua cerita, satu rumah.
            <br />
            Dan kamu, bagian dari hari bahagia kami.
          </p>
          <a className="outline-button" href="#letter">
            Jelajahi cerita kami <span aria-hidden="true">♡</span>
          </a>
        </div>
        <div className="hero-bottom">
          <p>{date.format(new Date(data.date)).toUpperCase()}</p>
          <span>Gulir, cerita kami baru dimulai.</span>
        </div>
      </div>
      <button
        type="button"
        className="video-toggle"
        onClick={toggleVideo}
        aria-label={playing ? "Jeda video latar" : "Putar video latar"}
      >
        <span aria-hidden="true">{playing ? "Ⅱ" : "▷"}</span>{" "}
        {playing ? "Jeda video" : "Putar video"}
      </button>
    </section>
  );
}
