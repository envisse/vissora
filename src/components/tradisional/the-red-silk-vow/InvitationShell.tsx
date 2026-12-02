"use client";

import {
  type CSSProperties,
  type MouseEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

import { useChapterNavigation } from "@/src/components/template/use-chapter-navigation";
import { useTemplateMediaSource } from "@/src/components/template/template-asset-gate";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  XMarkIcon,
} from "@/src/components/ui/heroicons";
import type { AudioClip } from "@/src/features/invitations/audio";
import { playAudioClip } from "@/src/features/invitations/components/ClipAudio";
import { MusicPlayer } from "@/src/features/invitations/components/MusicPlayer";

import { chapters } from "./config";
import type { SilkData } from "./demo";
import { Frame, Ornaments } from "./ornaments";
import styles from "./styles.module.css";

type Props = {
  data: Pick<
    SilkData,
    "bride" | "groom" | "date" | "city" | "region" | "video" | "closingPhoto"
  >;
  displayDate: string;
  guestName?: string;
  audio?: AudioClip;
  content: Record<Exclude<(typeof chapters)[number]["id"], "awal">, ReactNode>;
};

export function InvitationShell({
  data,
  displayDate,
  guestName,
  audio,
  content,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const book = useRef<HTMLElement>(null);
  const index = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const gateVideo = useRef<HTMLVideoElement>(null);
  const heroVideo = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const videoPosition = useRef(0);
  const [open, setOpen] = useState(false);
  const [gateHidden, setGateHidden] = useState(false);
  const { active, go } = useChapterNavigation(book, open);
  const video = useTemplateMediaSource(data.video.src);

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    function syncVideo() {
      for (const [element, play] of [
        [gateVideo.current, !open],
        [heroVideo.current, open && active === 0],
      ] as const) {
        if (!element) continue;
        if (!motion.matches && play) void element.play().catch(() => {});
        else element.pause();
      }
    }
    syncVideo();
    motion.addEventListener("change", syncVideo);
    return () => motion.removeEventListener("change", syncVideo);
  }, [active, open]);

  useEffect(() => {
    if (!open) return;
    const hash = window.location.hash;
    const initial = chapters.findIndex(({ id }) => hash === `#${id}`);
    const frame = requestAnimationFrame(() => {
      if (initial > 0) go(initial, false);
      else title.current?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [go, open]);

  useEffect(() => {
    const page = root.current;
    if (!page || typeof IntersectionObserver === "undefined") return;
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
    page
      .querySelectorAll("[data-fade]")
      .forEach((node) => observer.observe(node));
    page.setAttribute("data-reveal-ready", "");
    return () => {
      observer.disconnect();
      page.removeAttribute("data-reveal-ready");
    };
  }, []);

  function openInvitation(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    const player = audioRef.current;
    if (audio && player) void playAudioClip(player, audio).catch(() => {});
    videoPosition.current = gateVideo.current?.currentTime ?? 0;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches)
      setGateHidden(true);
    setOpen(true);
  }

  function followChapter(
    event: MouseEvent<HTMLElement>,
    link: HTMLAnchorElement,
  ) {
    const position = chapters.findIndex(({ id }) => link.hash === `#${id}`);
    if (position < 0) return;
    event.preventDefault();
    index.current?.close();
    go(position);
  }

  const { bride, groom } = data;
  const couple = `${bride.name} & ${groom.name}`;

  return (
    <div
      ref={root}
      className={styles.template}
      lang="id"
      style={
        {
          "--silk-poster": `url("${data.video.poster.src}")`,
          "--silk-closing-desktop": `url("${data.closingPhoto.desktop}")`,
          "--silk-closing-mobile": `url("${data.closingPhoto.mobile}")`,
        } as CSSProperties
      }
    >
      {!gateHidden && (
        <section
          id="sampul"
          className={`gate dark ${open ? "opening" : ""}`}
          aria-label="Sampul undangan"
          inert={open}
          onAnimationEnd={(event) => {
            if (open && event.target === event.currentTarget)
              setGateHidden(true);
          }}
        >
          <Ornaments chapter="sampul" />
          <div className="cover-photo" aria-hidden="true">
            <video
              ref={gateVideo}
              className="cover-video"
              src={video}
              poster={data.video.poster.src}
              muted
              loop
              playsInline
              disablePictureInPicture
              disableRemotePlayback
              preload="metadata"
              tabIndex={-1}
            />
          </div>
          <div className="gate-shade" />
          <span className="vissora">vissora</span>
          <Frame cover />
          <header className="gate-title">
            <p className="eyebrow">Undangan pernikahan</p>
            <h1>
              The Red
              <br />
              <em>Silk Vow</em>
            </h1>
          </header>
          <div className="gate-invite">
            <p className="gate-names">{couple}</p>
            <p className="gate-date">
              <time dateTime={data.date}>{displayDate}</time> · {data.city}
            </p>
            <p className="guest-label">Kepada Yth.</p>
            <p id="guest">{guestName || "Bapak, Ibu, dan Saudara/i"}</p>
            <a className="button gold" href="#awal" onClick={openInvitation}>
              Buka undangan
            </a>
          </div>
        </section>
      )}
      <main
        id="undangan"
        className="book"
        aria-label="Isi undangan"
        tabIndex={-1}
        inert={!open}
        ref={book}
        onClick={(event) => {
          const target = event.target;
          if (!(target instanceof Element)) return;
          const link = target.closest<HTMLAnchorElement>('a[href^="#"]');
          if (link) followChapter(event, link);
        }}
      >
        {chapters.map(({ id, title: labelledBy, className }, position) => (
          <section
            key={id}
            id={id}
            aria-labelledby={labelledBy}
            className={`chapter ${className} ${position === active ? "active" : ""}`}
          >
            <Ornaments chapter={id} />
            <Frame />
            {id === "awal" && (
              <>
                <div className="cover-photo" aria-hidden="true">
                  {open && (
                    <video
                      ref={heroVideo}
                      className="cover-video"
                      src={video}
                      poster={data.video.poster.src}
                      muted
                      loop
                      playsInline
                      disablePictureInPicture
                      disableRemotePlayback
                      preload="metadata"
                      tabIndex={-1}
                      onLoadedMetadata={(event) => {
                        event.currentTarget.currentTime = videoPosition.current;
                      }}
                    />
                  )}
                </div>
                <div className="silk-glow" />
              </>
            )}
            {id === "penutup" && (
              <div className="closing-photo" aria-hidden="true" />
            )}
            <div
              className={
                id === "awal" ? "scroll-content hero-content" : "scroll-content"
              }
            >
              {id === "awal" ? (
                <div className="hero-card reveal">
                  <span className="seal" aria-hidden="true">
                    <i className="embroidered-knot" />
                  </span>
                  <p className="eyebrow">Pernikahan</p>
                  <h2 id="main-title" tabIndex={-1} ref={title}>
                    {bride.name} <em>&amp;</em>
                    <br />
                    {groom.name}
                  </h2>
                  <p className="hairline" />
                  <p>{displayDate}</p>
                  <p className="quiet">{data.region}</p>
                  <a className="button slim" href="#kutipan">
                    Lanjutkan
                  </a>
                </div>
              ) : (
                content[id]
              )}
            </div>
          </section>
        ))}
      </main>
      <nav
        id="chapter-nav"
        className="chapter-nav"
        aria-label="Navigasi undangan"
        hidden={!open}
      >
        <button
          type="button"
          data-move="-1"
          aria-label="Ke bagian sebelumnya"
          disabled={active === 0}
          onClick={() => go(active - 1)}
        >
          <ArrowLeftIcon className="size-4" />
        </button>
        <button
          type="button"
          id="open-index"
          aria-label="Buka daftar bagian"
          aria-haspopup="dialog"
          onClick={() => index.current?.showModal()}
        >
          <span>{chapters[active].label}</span>
          <span className="nav-count">
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(chapters.length).padStart(2, "0")}
          </span>
        </button>
        <button
          type="button"
          data-move="1"
          aria-label="Ke bagian berikutnya"
          disabled={active === chapters.length - 1}
          onClick={() => go(active + 1)}
        >
          <ArrowRightIcon className="size-4" />
        </button>
      </nav>
      <dialog ref={index} id="chapter-index" aria-labelledby="index-title">
        <div className="dialog-head">
          <h2 id="index-title">Daftar bagian</h2>
          <form method="dialog">
            <button className="dialog-close" aria-label="Tutup daftar bagian">
              <XMarkIcon className="size-5" />
            </button>
          </form>
        </div>
        <ol id="chapter-list">
          {chapters.map(({ id, label }, position) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={position === active ? "location" : undefined}
                onClick={(event) => followChapter(event, event.currentTarget)}
              >
                {label}
              </a>
            </li>
          ))}
        </ol>
      </dialog>
      {audio && (
        <MusicPlayer
          className={open ? undefined : "hidden"}
          clip={audio}
          audioRef={audioRef}
        />
      )}
    </div>
  );
}
