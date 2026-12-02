"use client";

import {
  type CSSProperties,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

import type { AudioClip } from "@/src/features/invitations/audio";
import { MusicPlayer } from "@/src/features/invitations/components/MusicPlayer";

import { BackgroundPhoto } from "./BackgroundPhoto";
import { isSpringTheme, themes, type SpringTheme } from "./config";
import type { SpringData } from "./demo";
import styles from "./styles.module.css";

const themeKey = "vissora-spring-reverie-theme";
const navigation = [
  ["mempelai", "Mempelai"],
  ["acara", "Acara"],
  ["kisah", "Kisah"],
  ["galeri", "Galeri"],
  ["rsvp", "RSVP"],
] as const;

export function InvitationShell({
  data,
  displayDate,
  guestName,
  audio,
  children,
}: {
  data: Pick<
    SpringData,
    "theme" | "cover" | "field" | "date" | "city" | "bride" | "groom"
  >;
  displayDate: string;
  guestName?: string;
  audio?: AudioClip;
  children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const picker = useRef<HTMLDetailsElement>(null);
  const themeButton = useRef<HTMLElement>(null);
  const [theme, setTheme] = useState(data.theme);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const page = root.current;
    if (!page) return;

    const frame = requestAnimationFrame(() => {
      const requestedTheme = new URLSearchParams(window.location.search).get(
        "nuansa",
      );
      if (isSpringTheme(requestedTheme)) setTheme(requestedTheme);
      else {
        try {
          const savedTheme = localStorage.getItem(themeKey);
          if (isSpringTheme(savedTheme)) setTheme(savedTheme);
        } catch {}
      }
      const target = Array.from(page.querySelectorAll("section[id]")).find(
        ({ id }) => window.location.hash === `#${id}`,
      );
      target?.scrollIntoView({ behavior: "instant" });
    });

    const observer =
      typeof IntersectionObserver === "undefined"
        ? undefined
        : new IntersectionObserver(
            (entries) => {
              for (const { target, isIntersecting } of entries) {
                if (!isIntersecting) continue;
                target.setAttribute("data-revealed", "");
                observer?.unobserve(target);
              }
            },
            { threshold: 0.12 },
          );

    if (observer) {
      page
        .querySelectorAll("[data-reveal]")
        .forEach((element) => observer.observe(element));
      page.setAttribute("data-reveal-ready", "");
    }

    function closeOutside(event: PointerEvent) {
      const details = picker.current;
      if (
        details?.open &&
        event.target instanceof Node &&
        !details.contains(event.target)
      )
        details.open = false;
    }
    document.addEventListener("pointerdown", closeOutside);

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      page.removeAttribute("data-reveal-ready");
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, []);

  function closeThemePicker() {
    if (picker.current) picker.current.open = false;
    themeButton.current?.focus();
  }

  function changeTheme(next: SpringTheme) {
    setTheme(next);
    const url = new URL(window.location.href);
    url.searchParams.set("nuansa", next);
    window.history.replaceState(window.history.state, "", url);
    try {
      localStorage.setItem(themeKey, next);
    } catch {}
    closeThemePicker();
  }

  return (
    <div
      ref={root}
      className={styles.template}
      lang="id"
      data-theme={theme}
      data-motion-paused={paused ? "" : undefined}
      style={{ "--spring-field": `url("${data.field}")` } as CSSProperties}
    >
      <header id="awal" className="cover">
        <BackgroundPhoto className="cover-image" {...data.cover} cover />
        <div className="cover-scrim" aria-hidden="true" />
        <div className="pollen" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="cover-bar">
          <a href="#awal" className="brand">
            vissora<span>.</span>
          </a>
          <div className="cover-controls">
            <details
              ref={picker}
              className="theme-picker"
              onKeyDown={(event) => {
                if (event.key === "Escape" && picker.current?.open) {
                  event.preventDefault();
                  closeThemePicker();
                }
              }}
            >
              <summary ref={themeButton} className="cover-control">
                <span className="theme-swatch" aria-hidden="true" />
                Nuansa
              </summary>
              <div
                className="theme-options"
                role="group"
                aria-label="Pilihan nuansa"
              >
                {themes.map(({ id, name, description }) => (
                  <button
                    key={id}
                    type="button"
                    data-theme-option={id}
                    aria-pressed={theme === id}
                    onClick={() => changeTheme(id)}
                  >
                    <span className="theme-swatch" aria-hidden="true" />
                    <span>
                      <strong>{name}</strong>
                      <small>{description}</small>
                    </span>
                  </button>
                ))}
              </div>
            </details>
            <button
              type="button"
              className="cover-control motion-toggle"
              aria-pressed={paused}
              onClick={() => setPaused((current) => !current)}
            >
              {paused ? "Lanjutkan animasi" : "Jeda animasi"}
            </button>
          </div>
        </div>
        <div className="cover-content">
          <div className="cover-intro" data-reveal="">
            <p className="eyebrow">Undangan pernikahan</p>
            <h1>
              {data.bride.name} <i>&amp;</i> {data.groom.name}
            </h1>
            <p className="date">
              <time dateTime={data.date}>{displayDate}</time> · {data.city}
            </p>
          </div>
          <div className="cover-invite" data-reveal="">
            <div className="guest">
              <p>Kepada Yth.</p>
              <strong>{guestName || "Bapak / Ibu / Saudara/i"}</strong>
            </div>
            <a className="button cover-button" href="#kutipan">
              Buka Undangan
            </a>
          </div>
        </div>
      </header>
      <nav className="index" aria-label="Navigasi undangan">
        {navigation.map(([id, label]) => (
          <a key={id} href={`#${id}`}>
            {label}
          </a>
        ))}
      </nav>
      <main>{children}</main>
      {audio && <MusicPlayer clip={audio} />}
    </div>
  );
}
