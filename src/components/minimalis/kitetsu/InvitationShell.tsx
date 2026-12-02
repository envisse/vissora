"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

import type { AudioClip } from "@/src/features/invitations/audio";
import { playAudioClip } from "@/src/features/invitations/components/ClipAudio";
import { MusicPlayer } from "@/src/features/invitations/components/MusicPlayer";

import { palettes, type Palette } from "./config";
import type { KitetsuData } from "./demo";
import { NoticeContext } from "./notice";
import { CoverSection } from "./sections/CoverSection";
import styles from "./styles.module.css";

const paletteKey = "vissora-kitetsu-palette";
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
  fontClassName,
  children,
}: {
  data: KitetsuData;
  audio?: AudioClip;
  guestName?: string;
  fontClassName: string;
  children: ReactNode;
}) {
  const [opened, setOpened] = useState(false);
  const [opening, setOpening] = useState(false);
  const [palette, setPalette] = useState(data.palette);
  const [panelOpen, setPanelOpen] = useState(false);
  const [active, setActive] = useState<string>("home");
  const [notice, setNotice] = useState("");
  const main = useRef<HTMLElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const panel = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const openingTimer = useRef<number | undefined>(undefined);
  const noticeTimer = useRef<number | undefined>(undefined);

  function changePalette(value: Palette) {
    setPalette(value);
    try {
      localStorage.setItem(paletteKey, value);
    } catch {}
  }

  function showNotice(message: string) {
    setNotice(message);
    window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setNotice(""), 4500);
  }

  function openInvitation() {
    if (opening) return;
    setOpening(true);
    if (audio && audioRef.current)
      void playAudioClip(audioRef.current, audio).catch(() => {});
    const instant = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    openingTimer.current = window.setTimeout(
      () => setOpened(true),
      instant ? 0 : 700,
    );
  }

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      try {
        const saved = localStorage.getItem(paletteKey);
        const match = palettes.find(({ value }) => value === saved);
        if (match) setPalette(match.value);
      } catch {}
    });
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(openingTimer.current);
      window.clearTimeout(noticeTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!opened) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    main.current?.focus({ preventScroll: true });

    function updateProgress() {
      const distance =
        document.documentElement.scrollHeight - window.innerHeight;
      const percentage =
        distance > 0
          ? Math.min(100, Math.max(0, (100 * window.scrollY) / distance))
          : 0;
      if (progress.current) progress.current.style.width = `${percentage}%`;
    }

    const observer =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            (entries) => {
              const current = entries.find((entry) => entry.isIntersecting);
              if (current) setActive(current.target.id);
            },
            { rootMargin: "-15% 0px -60% 0px" },
          );
    links.forEach(([id]) => {
      const section = document.getElementById(id);
      if (section) observer?.observe(section);
    });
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
    if (!panelOpen) return;
    panel.current
      ?.querySelector<HTMLButtonElement>('button[aria-pressed="true"]')
      ?.focus({ preventScroll: true });

    function outside(event: PointerEvent) {
      if (!(event.target instanceof Node)) return;
      if (
        !panel.current?.contains(event.target) &&
        !toggle.current?.contains(event.target)
      )
        setPanelOpen(false);
    }

    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setPanelOpen(false);
      toggle.current?.focus();
    }

    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [panelOpen]);

  function paletteChoices(expanded: boolean) {
    return (
      <div
        className={expanded ? "palette big-palette" : "palette"}
        role="group"
        aria-label="Pilih nuansa template"
      >
        {palettes.map(({ value, name, description }) => (
          <button
            key={value}
            type="button"
            data-palette={value}
            aria-pressed={value === palette}
            onClick={() => changePalette(value)}
          >
            <i aria-hidden="true" />
            {expanded ? (
              <>
                <strong>{name}</strong>
                <small>{description}</small>
              </>
            ) : (
              name
            )}
          </button>
        ))}
      </div>
    );
  }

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
          palette={paletteChoices(false)}
        />
      )}
      {(opened || opening) && (
        <NoticeContext.Provider value={showNotice}>
          <div id="invitation" inert={!opened}>
            <header className="site-header">
              <a href="#home" className="brand">
                vissora<span> / KITETSU</span>
              </a>
              <button
                ref={toggle}
                type="button"
                id="palette-toggle"
                aria-expanded={panelOpen}
                aria-controls="palette-panel"
                onClick={() => setPanelOpen((value) => !value)}
              >
                <i className="palette-dot" aria-hidden="true" />
                Ganti nuansa
              </button>
            </header>
            <aside
              ref={panel}
              id="palette-panel"
              className="palette-panel"
              hidden={!panelOpen}
              aria-label="Pilihan nuansa"
            >
              <p className="eyebrow">FIND YOUR KIND OF QUIET</p>
              <h2>
                Tiga rasa.
                <br />
                Satu cerita.
              </h2>
              {paletteChoices(true)}
              <p>Warna dan nuansa kayu berubah langsung.</p>
              <button
                type="button"
                id="palette-close"
                className="text-button"
                onClick={() => {
                  setPanelOpen(false);
                  toggle.current?.focus();
                }}
              >
                Selesai memilih
              </button>
            </aside>
            <div className="progress-track" aria-hidden="true">
              <span ref={progress} />
            </div>
            <main ref={main} id="main" tabIndex={-1}>
              {children}
            </main>
            <footer className="site-footer">
              <a className="brand" href="#home">
                vissora<span> / KITETSU</span>
              </a>
              <p>Wood. Light. A quiet kind of forever.</p>
              <small>
                Pratinjau desain. Nama, keluarga, cerita, dan tempat bersifat
                fiktif.
                <br />
                Foto ilustrasi: Unsplash. Bukan foto pasangan yang disebut dalam
                demo.
              </small>
            </footer>
            <nav className="bottom-nav" aria-label="Navigasi undangan">
              {links.map(([id, label]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className={id === active ? "active" : undefined}
                  aria-current={id === active ? "location" : undefined}
                >
                  {label}
                </a>
              ))}
            </nav>
            <div className="toast" role="status" hidden={!notice}>
              {notice}
            </div>
          </div>
        </NoticeContext.Provider>
      )}
    </div>
  );
}
