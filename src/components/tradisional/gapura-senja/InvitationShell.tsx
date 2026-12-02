"use client";

import Image from "next/image";
import {
  type ChangeEvent,
  type MouseEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import { useChapterNavigation } from "@/src/components/template/use-chapter-navigation";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  XMarkIcon,
} from "@/src/components/ui/heroicons";
import type { AudioClip } from "@/src/features/invitations/audio";
import { playAudioClip } from "@/src/features/invitations/components/ClipAudio";
import { MusicPlayer } from "@/src/features/invitations/components/MusicPlayer";
import { chapters, isGapuraTone, tones } from "./config";
import type { GapuraData } from "./demo";
import styles from "./styles.module.css";

type Props = {
  data: Pick<
    GapuraData,
    | "bride"
    | "groom"
    | "cover"
    | "closingPhoto"
    | "tone"
    | "date"
    | "city"
    | "region"
  >;
  displayDate: string;
  fullDate: string;
  guestName?: string;
  audio?: AudioClip;
  content: Record<Exclude<(typeof chapters)[number]["id"], "awal">, ReactNode>;
};

const toneKey = "vissora-gapura-senja-tone";

export function InvitationShell({
  data,
  displayDate,
  fullDate,
  guestName,
  audio,
  content,
}: Props) {
  const root = useRef<HTMLDivElement>(null);
  const book = useRef<HTMLElement>(null);
  const index = useRef<HTMLDialogElement>(null);
  const toneDialog = useRef<HTMLDialogElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const coverUrl = useRef<string | null>(null);
  const coverRequest = useRef(0);
  const [open, setOpen] = useState(false);
  const [gateHidden, setGateHidden] = useState(false);
  const [tone, setTone] = useState(data.tone);
  const [preview, setPreview] = useState<string | null>(null);
  const [photoStatus, setPhotoStatus] = useState(
    "Foto dipratinjau di perangkat ini.",
  );
  const { active, go } = useChapterNavigation(book, open);

  useEffect(() => {
    const parameter = new URL(location.href).searchParams.get("nuansa");
    let saved: string | null = null;
    try {
      saved = localStorage.getItem(toneKey);
    } catch {}
    const selected = isGapuraTone(parameter) ? parameter : saved;
    const frame = requestAnimationFrame(() => {
      if (isGapuraTone(selected)) setTone(selected);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    return () => {
      coverRequest.current += 1;
      if (coverUrl.current) URL.revokeObjectURL(coverUrl.current);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const destination = chapters.findIndex(
      ({ id }) => location.hash === `#${id}`,
    );
    const frame = requestAnimationFrame(() => {
      if (destination > 0) go(destination, false);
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
    if (audio && audioRef.current)
      void playAudioClip(audioRef.current, audio).catch(() => {});
    if (matchMedia("(prefers-reduced-motion: reduce)").matches)
      setGateHidden(true);
    setOpen(true);
  }

  function selectTone(value: GapuraData["tone"]) {
    setTone(value);
    const url = new URL(location.href);
    url.searchParams.set("nuansa", value);
    try {
      history.replaceState(history.state, "", url);
    } catch {}
    try {
      localStorage.setItem(toneKey, value);
    } catch {}
    toneDialog.current?.close();
  }

  async function changeCover(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;
    const request = ++coverRequest.current;
    const url = URL.createObjectURL(file);
    const image = new window.Image();
    image.src = url;
    try {
      await image.decode();
      if (request !== coverRequest.current) {
        URL.revokeObjectURL(url);
        return;
      }
      if (coverUrl.current) URL.revokeObjectURL(coverUrl.current);
      coverUrl.current = url;
      setPreview(url);
      setPhotoStatus("Foto diterapkan pada kedua sampul selama sesi ini.");
    } catch {
      URL.revokeObjectURL(url);
      if (request === coverRequest.current)
        setPhotoStatus("Foto tidak dapat dibuka. Coba pilih gambar lain.");
    }
  }

  const couple = `${data.groom.name} & ${data.bride.name}`;
  const cover = (alt: string, eager = false) => (
    <picture className="contents">
      {!preview && (
        <source
          srcSet={`${data.cover.mobile} 680w, ${data.cover.src} 1060w, ${data.cover.desktop} 2100w`}
          sizes="(max-width: 759px) 85vw, 42vw"
        />
      )}
      <Image
        className="cover-image"
        src={preview ?? data.cover.src}
        width={data.cover.width}
        height={data.cover.height}
        alt={preview ? "Foto sampul pilihan Anda" : alt}
        loading={eager ? "eager" : undefined}
        unoptimized
      />
    </picture>
  );

  return (
    <div ref={root} className={styles.template} data-tone={tone} lang="id">
      {!gateHidden && (
        <header
          id="sampul"
          className={`gate night ${open ? "opening" : ""}`}
          aria-labelledby="gate-title"
          inert={open}
          onAnimationEnd={(event) => {
            if (open && event.target === event.currentTarget)
              setGateHidden(true);
          }}
        >
          <div className="ambient" aria-hidden="true" />
          <div className="gate-relief gate-relief-left" aria-hidden="true" />
          <div className="gate-relief gate-relief-right" aria-hidden="true" />
          <div className="gate-center">
            <span className="signature">vissora</span>
            <h1 id="gate-title">
              Gapura <em>Senja</em>
            </h1>
            <figure className="gate-photo">
              {cover(data.cover.alt, true)}
            </figure>
            <div className="gate-copy">
              <p className="gate-names">{couple}</p>
              <p className="gate-date">
                <time dateTime={data.date}>{displayDate}</time> · {data.city}
              </p>
              <p className="invite-label">Kepada Yth.</p>
              <p id="guest">{guestName || "Bapak, Ibu, dan Saudara/i"}</p>
              <a
                className="button primary"
                id="open"
                href="#awal"
                onClick={openInvitation}
              >
                Buka Undangan
              </a>
            </div>
          </div>
        </header>
      )}
      <main
        id="pages"
        aria-label="Isi undangan"
        inert={!open}
        ref={book}
        onClick={(event) => {
          if (!(event.target instanceof Element)) return;
          const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
          if (!link) return;
          const destination = chapters.findIndex(
            ({ id }) => link.hash === `#${id}`,
          );
          if (destination < 0) return;
          event.preventDefault();
          go(destination);
        }}
      >
        {chapters.map(({ id, className, title: labelledBy }, position) => (
          <section
            key={id}
            id={id}
            aria-labelledby={labelledBy ?? undefined}
            aria-label={id === "mempelai" ? "Profil mempelai" : undefined}
            className={`chapter ${className} ${position === active ? "active" : ""}`}
          >
            {(id === "awal" || id === "countdown") && (
              <div className="ambient" aria-hidden="true" />
            )}
            {id === "penutup" && (
              <Image
                className="closing-photo"
                {...data.closingPhoto}
                unoptimized
              />
            )}
            <div className="chapter-content">
              {id === "awal" ? (
                <div className="wrap hero-layout reveal">
                  <div className="hero-copy">
                    <p className="eyebrow">Undangan pernikahan</p>
                    <h2 id="main-title" tabIndex={-1} ref={title}>
                      {data.groom.name} <em>&amp;</em>
                      <br /> {data.bride.name}
                    </h2>
                    <p className="event-date">
                      <time dateTime={data.date}>{fullDate}</time>
                      <br />
                      {data.region}
                    </p>
                    <a className="button outline" href="#kutipan">
                      Lanjutkan
                    </a>
                  </div>
                  <figure className="hero-photo">
                    {cover(couple + " dalam busana adat Bali")}
                  </figure>
                </div>
              ) : (
                content[id]
              )}
            </div>
          </section>
        ))}
      </main>
      <button
        id="tone-button"
        className="tone-button"
        type="button"
        aria-haspopup="dialog"
        onClick={() => toneDialog.current?.showModal()}
      >
        <i aria-hidden="true" /> Nuansa
      </button>
      <nav
        className="navigation"
        id="navigation"
        aria-label="Navigasi bagian undangan"
        hidden={!open}
      >
        <button
          type="button"
          data-step="-1"
          aria-label="Bagian sebelumnya"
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
          <span id="nav-label">{chapters[active].label}</span>
          <span id="nav-count">
            {String(active + 1).padStart(2, "0")} / {chapters.length}
          </span>
        </button>
        <button
          type="button"
          data-step="1"
          aria-label="Bagian berikutnya"
          disabled={active === chapters.length - 1}
          onClick={() => go(active + 1)}
        >
          <ArrowRightIcon className="size-4" />
        </button>
      </nav>
      <dialog id="tone-dialog" ref={toneDialog} aria-labelledby="tone-title">
        <div className="dialog-head">
          <h2 id="tone-title">Nuansa</h2>
          <Close label="Tutup pilihan nuansa" />
        </div>
        <div className="tones">
          {tones.map(({ id, name, description }) => (
            <button
              key={id}
              type="button"
              data-tone-option={id}
              aria-pressed={tone === id}
              onClick={() => selectTone(id)}
            >
              <i aria-hidden="true" />
              <span>
                <strong>{name}</strong>
                <small>{description}</small>
              </span>
            </button>
          ))}
        </div>
        <div className="cover-demo">
          <label htmlFor="cover-input">Coba foto sampul sendiri</label>
          <input
            type="file"
            id="cover-input"
            accept="image/*"
            onChange={changeCover}
          />
          <button
            className="text-control"
            type="button"
            id="reset-cover"
            hidden={!preview}
            onClick={() => {
              coverRequest.current += 1;
              if (coverUrl.current) URL.revokeObjectURL(coverUrl.current);
              coverUrl.current = null;
              setPreview(null);
              setPhotoStatus("Foto demo dipulihkan.");
            }}
          >
            Pakai foto demo
          </button>
          <p className="note" id="cover-status" role="status">
            {photoStatus}
          </p>
        </div>
      </dialog>
      <dialog id="index-dialog" ref={index} aria-labelledby="index-title">
        <div className="dialog-head">
          <h2 id="index-title">Bagian undangan</h2>
          <Close label="Tutup daftar bagian" />
        </div>
        <ol id="index-list">
          {chapters.map(({ id, label }, position) => (
            <li key={id}>
              <button
                type="button"
                aria-current={position === active ? "location" : undefined}
                onClick={() => {
                  index.current?.close();
                  go(position);
                }}
              >
                {label}
              </button>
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

export function Close({ label }: { label: string }) {
  return (
    <form method="dialog">
      <button type="submit" aria-label={label}>
        <XMarkIcon className="size-5" />
      </button>
    </form>
  );
}
