"use client";

import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

import type { AudioClip } from "@/src/features/invitations/audio";
import { playAudioClip } from "@/src/features/invitations/components/ClipAudio";
import { MusicPlayer } from "@/src/features/invitations/components/MusicPlayer";

import { palettes, type Palette } from "./config";
import type { IvoryLetterData } from "./demo";
import { CoverSection } from "./sections/CoverSection";
import styles from "./styles.module.css";

const links = [
  ["home", "Awal"],
  ["couple", "Pasangan"],
  ["events", "Acara"],
  ["gallery", "Galeri"],
  ["rsvp", "RSVP"],
] as const;

export function InvitationShell({
  data,
  audio,
  guestName,
  children,
  fontClassName,
}: {
  data: IvoryLetterData;
  audio?: AudioClip;
  guestName?: string;
  children: ReactNode;
  fontClassName: string;
}) {
  const [opened, setOpened] = useState(false);
  const [opening, setOpening] = useState(false);
  const [palette, setPalette] = useState(data.palette);
  const [themes, setThemes] = useState(false);
  const [active, setActive] = useState<string>("home");
  const main = useRef<HTMLElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const themeTrigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const coverTimer = useRef<number | undefined>(undefined);

  function openInvitation() {
    if (opening) return;
    setThemes(false);
    setOpening(true);
    if (audio && audioRef.current)
      void playAudioClip(audioRef.current, audio).catch(() => {});
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches
      ? 0
      : 650;
    coverTimer.current = window.setTimeout(() => setOpened(true), duration);
  }

  function selectPalette(value: Palette) {
    setPalette(value);
    try {
      localStorage.setItem("vissora-ivory-letter-palette", value);
    } catch {}
  }

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const saved = localStorage.getItem("vissora-ivory-letter-palette");
        const match = palettes.find(({ value }) => value === saved);
        if (match) setPalette(match.value);
      } catch {}
    });
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(coverTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!opened) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    main.current?.focus({ preventScroll: true });

    function updateProgress() {
      const distance =
        document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current)
        progress.current.style.width = `${distance > 0 ? Math.min(100, Math.max(0, (window.scrollY / distance) * 100)) : 0}%`;
    }

    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            (entries) => {
              const visible = entries.find((entry) => entry.isIntersecting);
              if (visible) setActive(visible.target.id);
            },
            { rootMargin: "-15% 0px -60% 0px" },
          );

    for (const [id] of links) {
      const section = document.getElementById(id);
      if (section) observer?.observe(section);
    }
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [opened]);

  useEffect(() => {
    if (!themes) return;

    panel.current
      ?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]')
      ?.focus({ preventScroll: true });

    function dismiss(event: PointerEvent) {
      if (!(event.target instanceof Node)) return;
      if (
        !panel.current?.contains(event.target) &&
        !themeTrigger.current?.contains(event.target)
      )
        setThemes(false);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setThemes(false);
      themeTrigger.current?.focus();
    }

    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [themes]);

  const paletteTrigger = (
    <button
      ref={themeTrigger}
      type="button"
      className="theme-trigger"
      aria-expanded={themes}
      aria-controls="theme-panel"
      onClick={() => setThemes((current) => !current)}
    >
      <span className="swatch" aria-hidden="true" /> Ganti nuansa
    </button>
  );

  return (
    <div
      lang="id"
      className={`${styles.template} ${fontClassName}`}
      data-theme={palette}
      data-locked={!opened}
    >
      {audio && (
        <div hidden={!opened}>
          <MusicPlayer clip={audio} audioRef={audioRef} className="bottom-20" />
        </div>
      )}
      {!opened && (
        <CoverSection
          data={data}
          guestName={guestName}
          opening={opening}
          onOpen={openInvitation}
        />
      )}
      {!opened && !opening && (
        <div className={styles.coverPaletteTrigger}>{paletteTrigger}</div>
      )}
      <aside
        className="theme-panel"
        id="theme-panel"
        ref={panel}
        hidden={!themes}
        aria-label="Pilihan nuansa template"
      >
        <p className="eyebrow">SATU DESAIN, TIGA NUANSA</p>
        <h2>Pilih yang terasa kamu.</h2>
        <div className="theme-options">
          {palettes.map(({ value, name, description, color }) => (
            <button
              key={value}
              type="button"
              className={`theme-option${palette === value ? " selected" : ""}`}
              aria-pressed={palette === value}
              onClick={() => selectPalette(value)}
            >
              <span style={{ "--chip": color } as CSSProperties} />
              <strong>{name}</strong>
              <small>{description}</small>
            </button>
          ))}
        </div>
        <p className="theme-hint">
          Palet berubah langsung. Semua nama, acara, dan foto adalah ilustrasi.
        </p>
        <button
          type="button"
          className="text-button"
          onClick={() => {
            setThemes(false);
            themeTrigger.current?.focus();
          }}
        >
          Tutup pilihan
        </button>
      </aside>
      {(opened || opening) && (
        <div id="invitation-content" inert={!opened}>
          <header className="preview-bar">
            <a
              className="brand"
              href="#home"
              aria-label="Vissora, kembali ke awal"
            >
              <span aria-hidden="true">♡</span> vissora
              <span className="preview-label">TEMPLATE PREVIEW</span>
            </a>
            {opened && paletteTrigger}
          </header>
          <div className="page-progress" aria-hidden="true">
            <span ref={progress} />
          </div>
          <main ref={main} id="invitation-main" tabIndex={-1}>
            {children}
          </main>
          <footer className="site-footer">
            <a className="brand" href="#home">
              <span aria-hidden="true">♡</span> vissora
            </a>
            <p>Ivory Letter · Template undangan minimalis elegan</p>
            <small>
              Pratinjau desain. Nama, cerita, acara, dan lokasi bersifat fiktif.
              <br />
              Foto ilustrasi: Unsplash · Video: Mixkit.
            </small>
          </footer>
          <nav className="bottom-nav" aria-label="Navigasi undangan">
            {links.map(([id, label]) => (
              <a
                key={id}
                href={`#${id}`}
                className={active === id ? "active" : undefined}
                aria-current={active === id ? "location" : undefined}
              >
                {label}
                {id === "rsvp" && <span aria-hidden="true"> ♡</span>}
              </a>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
