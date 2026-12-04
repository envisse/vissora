"use client";

import Image from "next/image";
import {
  type MouseEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { useTemplateMediaSource } from "@/src/components/template/template-asset-gate";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  PauseIcon,
  PlayIcon,
  XMarkIcon,
} from "@/src/components/ui/heroicons";
import type { AudioClip } from "@/src/features/invitations/audio";
import { playAudioClip } from "@/src/features/invitations/components/ClipAudio";
import { MusicPlayer } from "@/src/features/invitations/components/MusicPlayer";

import { chapters } from "./config";
import type { JedaData } from "./demo";
import { fontVariables } from "./fonts";
import styles from "./styles.module.css";
import { useChapters } from "./use-chapters";

type ChapterId = (typeof chapters)[number]["id"];
type Props = {
  data: JedaData;
  date: string;
  guestName?: string;
  audio?: AudioClip;
  content: Record<Exclude<ChapterId, "undangan">, ReactNode>;
};

export function WidePicture({
  photo,
  className,
  imageClassName,
}: {
  photo: JedaData["closing"];
  className?: string;
  imageClassName?: string;
}) {
  const { wide, ...image } = photo;
  return (
    <picture className={className}>
      <source media="(min-aspect-ratio: 1/1)" srcSet={wide} />
      <Image {...image} className={imageClassName} unoptimized />
    </picture>
  );
}

export function CloseDialog({ label }: { label: string }) {
  return (
    <form method="dialog">
      <button className="close-button" aria-label={label}>
        <XMarkIcon className="size-5" />
      </button>
    </form>
  );
}

export function closeBackdrop(event: MouseEvent<HTMLDialogElement>) {
  if (event.target !== event.currentTarget) return;
  const bounds = event.currentTarget.getBoundingClientRect();
  if (
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom
  )
    event.currentTarget.close();
}

export function InvitationShell({
  data,
  date,
  guestName,
  audio,
  content,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDialogElement>(null);
  const openLink = useRef<HTMLAnchorElement>(null);
  const introVideo = useRef<HTMLVideoElement>(null);
  const countVideo = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const transition = useRef<Animation | null>(null);
  const nextFocus = useRef(false);
  const pendingScroll = useRef(0);
  const veil = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);
  const [paused, setPaused] = useState(false);
  const [slide, setSlide] = useState(0);
  const [slideCycle, setSlideCycle] = useState(0);
  const [canPlayMotion, setCanPlayMotion] = useState(false);
  const intro = useTemplateMediaSource(data.intro.src);
  const countdown = useTemplateMediaSource(data.countdown.src);
  const activeChapter = chapters[active]?.id;
  const open = active >= 0;
  const go = useCallback(
    (position: number, focus = false) => {
      const surface = viewport.current;
      if (!chapters[position] || position === active || !surface) return;
      nextFocus.current =
        focus ||
        Boolean(
          track.current?.children[active]?.contains(document.activeElement),
        );
      const smooth =
        Math.abs(position - active) === 1 &&
        !paused &&
        !matchMedia("(prefers-reduced-motion: reduce)").matches;
      surface.scrollTo({
        left: position * surface.clientWidth,
        behavior: smooth ? "smooth" : "instant",
      });
    },
    [active, paused],
  );

  useChapters(viewport, track, active, chapters.length, go, setActive);

  useEffect(() => {
    if (!open) return;
    const surface = viewport.current;
    surface?.scrollTo({
      left: pendingScroll.current * surface.clientWidth,
      behavior: "instant",
    });
  }, [open]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const chapter = chapters.findIndex(
        ({ id }) => location.hash === `#${id}`,
      );
      if (chapter < 0) return;
      pendingScroll.current = chapter;
      setActive(chapter);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const page = root.current;
    if (!page) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    function syncPreference() {
      setPaused(preference.matches);
    }
    function syncMotion() {
      setCanPlayMotion(
        !document.hidden && !page?.querySelector("dialog[open]"),
      );
    }
    const dialogObserver = new MutationObserver(syncMotion);
    dialogObserver.observe(page, {
      subtree: true,
      attributes: true,
      attributeFilter: ["open"],
    });
    const frame = requestAnimationFrame(() => {
      syncPreference();
      syncMotion();
    });
    preference.addEventListener("change", syncPreference);
    document.addEventListener("visibilitychange", syncMotion);
    return () => {
      cancelAnimationFrame(frame);
      preference.removeEventListener("change", syncPreference);
      document.removeEventListener("visibilitychange", syncMotion);
      dialogObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    for (const [video, shouldPlay] of [
      [introVideo.current, !open],
      [countVideo.current, activeChapter === "hitung-mundur"],
    ] as const) {
      if (!video) continue;
      if (shouldPlay && canPlayMotion && !paused)
        void video.play().catch(() => {});
      else video.pause();
    }
  }, [activeChapter, canPlayMotion, open, paused]);

  useEffect(() => {
    if (active !== 0 || paused || !canPlayMotion) return;
    const timer = window.setInterval(
      () => setSlide((current) => (current + 1) % data.hero.length),
      3640,
    );
    return () => window.clearInterval(timer);
  }, [active, canPlayMotion, data.hero.length, paused, slideCycle]);

  useEffect(() => {
    const page = root.current;
    if (!page || typeof IntersectionObserver === "undefined") return;
    const chapter = open
      ? track.current?.children.item(active)
      : page.firstElementChild;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting) continue;
          target.setAttribute("data-visible", "");
          observer.unobserve(target);
        }
      },
      { threshold: 0.08 },
    );
    chapter
      ?.querySelectorAll("[data-fade]:not([data-visible])")
      .forEach((element) => observer.observe(element));
    page.setAttribute("data-reveal", "");
    if (nextFocus.current) {
      nextFocus.current = false;
      chapter?.querySelector<HTMLElement>("h2")?.focus({ preventScroll: true });
    }
    return () => observer.disconnect();
  }, [active, open]);

  async function openInvitation(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    if (transition.current) return;
    if (audio && audioRef.current)
      void playAudioClip(audioRef.current, audio).catch(() => {});
    const overlay = veil.current;
    nextFocus.current = true;
    if (
      paused ||
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !overlay
    ) {
      pendingScroll.current = 0;
      setActive(0);
      return;
    }
    try {
      transition.current = overlay.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 165,
        easing: "ease-in",
        fill: "forwards",
      });
      await transition.current.finished;
      pendingScroll.current = 0;
      setActive(0);
      const previous = transition.current;
      transition.current = overlay.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 385,
        easing: "ease-out",
        fill: "forwards",
      });
      previous.cancel();
      await transition.current.finished;
    } finally {
      transition.current?.cancel();
      transition.current = null;
    }
  }

  const names = (
    <>
      {data.groom.name} <i>&amp;</i> {data.bride.name}
    </>
  );
  const motionButton = (light = false) => (
    <button
      className={light ? "motion light" : "motion"}
      type="button"
      aria-pressed={paused}
      aria-label={paused ? "Lanjutkan animasi" : "Jeda animasi"}
      onClick={() => setPaused((value) => !value)}
    >
      {paused ? (
        <PlayIcon className="size-4" />
      ) : (
        <PauseIcon className="size-4" />
      )}
    </button>
  );

  return (
    <div
      ref={root}
      className={`${styles.template} ${fontVariables}`}
      lang="id"
      data-open={open || undefined}
      data-paused={paused || undefined}
    >
      <section
        className="chapter opening on-photo"
        id="pembuka"
        aria-label="Sampul undangan"
      >
        <video
          className="media ambient"
          ref={introVideo}
          src={intro}
          poster={data.intro.poster}
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
        <div className="shade opening-shade" />
        <div className="opening-frame" aria-hidden="true" />
        <div className="opening-top">
          <span className="monogram" aria-hidden="true">
            {data.groom.name[0]}
            <span> / </span>
            {data.bride.name[0]}
          </span>
          {motionButton(true)}
        </div>
        <div className="opening-copy photo-copy" data-fade="">
          <p className="eyebrow">Undangan Pernikahan</p>
          <h1>{names}</h1>
          <p className="opening-date">
            <time dateTime={data.date}>{date}</time>
            <span />
            {data.city}
          </p>
          <p className="invitee">
            Kepada <strong>{guestName || "Bapak/Ibu/Saudara/i"}</strong>
          </p>
          <a
            ref={openLink}
            className="btn paper-button"
            href="#undangan"
            onClick={openInvitation}
          >
            Buka Undangan
          </a>
        </div>
      </section>

      <nav
        className="chapter-bar"
        aria-label="Navigasi undangan"
        hidden={!open}
      >
        <div className="progress" aria-hidden="true">
          <span
            style={{ width: `${((active + 1) / chapters.length) * 100}%` }}
          />
        </div>
        <button
          className="step-button"
          type="button"
          aria-label="Bagian sebelumnya"
          disabled={active <= 0}
          onClick={() => go(active - 1, true)}
        >
          <ArrowLeftIcon className="size-4" />
        </button>
        <button
          className="menu-button"
          type="button"
          aria-haspopup="dialog"
          aria-label="Buka daftar bagian"
          onClick={() => menu.current?.showModal()}
        >
          <span>Menu</span>
          <small>
            {String(active + 1).padStart(2, "0")} / {chapters.length}
          </small>
        </button>
        <button
          className="step-button"
          type="button"
          aria-label="Bagian berikutnya"
          disabled={active === chapters.length - 1}
          onClick={() => go(active + 1, true)}
        >
          <ArrowRightIcon className="size-4" />
        </button>
        {motionButton()}
      </nav>

      <main
        ref={viewport}
        className="chapter-viewport"
        aria-label="Isi undangan"
        id="invitation"
        inert={!open}
      >
        <div
          ref={track}
          className="chapter-track"
        >
          {chapters.map(({ id, title, className }, position) => (
            <section
              key={id}
              id={id}
              className={`chapter ${className}`}
              aria-labelledby={title}
              inert={active !== position}
            >
              {id === "undangan" ? (
                <>
                  <div className="hero-slides" aria-hidden="true">
                    {data.hero.map((photo, number) => (
                      <WidePicture
                        key={photo.src}
                        photo={photo}
                        className={`hero-slide ${number === slide ? "current" : ""}`}
                      />
                    ))}
                  </div>
                  <div className="shade hero-shade" />
                  <div className="photo-copy hero-copy" data-fade="">
                    <p className="eyebrow">Pernikahan</p>
                    <h2 id={title} tabIndex={-1}>
                      {names}
                    </h2>
                    <blockquote>
                      <p>{data.quote.text}</p>
                      <cite>{data.quote.source}</cite>
                    </blockquote>
                    <div
                      className="slide-pickers"
                      aria-label="Pilih foto sampul"
                    >
                      {data.hero.map(({ src }, number) => (
                        <button
                          key={src}
                          type="button"
                          aria-label={`Foto ${number + 1}`}
                          aria-current={number === slide}
                          onClick={() => {
                            setSlide(number);
                            setSlideCycle((value) => value + 1);
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {id === "hitung-mundur" && (
                    <>
                      <video
                        className="media ambient"
                        ref={countVideo}
                        src={countdown}
                        poster={data.countdown.poster}
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        aria-hidden="true"
                      />
                      <div className="shade count-shade" />
                    </>
                  )}
                  {content[id]}
                </>
              )}
            </section>
          ))}
        </div>
      </main>

      <dialog
        ref={menu}
        className="menu-dialog"
        aria-labelledby="jeda-menu-title"
        onClick={closeBackdrop}
      >
        <div className="dialog-top">
          <h2 id="jeda-menu-title">Isi undangan</h2>
          <CloseDialog label="Tutup daftar bagian" />
        </div>
        <nav aria-label="Daftar bagian">
          <ul>
            {chapters.map(({ id, label }, position) => (
              <li key={id}>
                <button
                  type="button"
                  aria-current={active === position}
                  onClick={() => {
                    menu.current?.close();
                    go(position, true);
                  }}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className="text-link"
          id="back-cover"
          onClick={() => {
            menu.current?.close();
            setActive(-1);
            requestAnimationFrame(() =>
              openLink.current?.focus({ preventScroll: true }),
            );
          }}
        >
          Kembali ke sampul
        </button>
      </dialog>

      <div ref={veil} className="opening-veil" aria-hidden="true" />
      {audio && (
        <MusicPlayer
          clip={audio}
          audioRef={audioRef}
          className={open ? undefined : "hidden"}
        />
      )}
    </div>
  );
}
