"use client";

import {
  type MouseEvent,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

import type { AudioClip } from "@/src/features/invitations/audio";
import { playAudioClip } from "@/src/features/invitations/components/ClipAudio";
import { MusicPlayer } from "@/src/features/invitations/components/MusicPlayer";

import { chapters, tones, type Tone } from "./config";
import styles from "./styles.module.css";

const toneKey = "vissora-laras-tone";
type Chapter = (typeof chapters)[number]["id"];

export function InvitationShell({
  initialTone,
  audio,
  cover,
  children,
}: {
  initialTone: Tone;
  audio?: AudioClip;
  cover: ReactNode;
  children: ReactNode;
}) {
  const [tone, setTone] = useState(initialTone);
  const [active, setActive] = useState<Chapter>("sampul");
  const root = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const container = root.current;
    if (!container) return;
    const frame = window.requestAnimationFrame(() => {
      try {
        const saved = localStorage.getItem(toneKey);
        const selected = tones.find(({ id }) => id === saved);
        if (selected) setTone(selected.id);
      } catch {}

      const initialChapter = chapters.find(
        ({ id }) => location.hash === "#" + id,
      );
      if (initialChapter)
        container
          .querySelector("#" + initialChapter.id)
          ?.scrollIntoView({ behavior: "instant" });
    });

    if (typeof IntersectionObserver === "undefined")
      return () => window.cancelAnimationFrame(frame);

    const scenes = Array.from(
      container.querySelectorAll<HTMLElement>(".scene"),
    );
    const sceneObserver = new IntersectionObserver(
      () => {
        const viewport = container.getBoundingClientRect();
        let largest = 0;
        let current: Chapter | undefined;
        for (const scene of scenes) {
          const box = scene.getBoundingClientRect();
          const visible =
            Math.min(box.bottom, viewport.bottom) -
            Math.max(box.top, viewport.top);
          if (visible <= largest) continue;
          largest = visible;
          current = chapters.find(({ id }) => id === scene.id)?.id;
        }
        if (current) setActive(current);
      },
      { root: container, threshold: [0, 0.2, 0.4, 0.5, 0.6, 0.8, 1] },
    );
    scenes.forEach((scene) => sceneObserver.observe(scene));

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-revealed", "");
          revealObserver.unobserve(entry.target);
        }
      },
      { root: container, rootMargin: "0px 0px -6% 0px" },
    );
    container.setAttribute("data-reveal-ready", "");
    container
      .querySelectorAll("[data-reveal]")
      .forEach((target) => revealObserver.observe(target));

    return () => {
      window.cancelAnimationFrame(frame);
      sceneObserver.disconnect();
      revealObserver.disconnect();
      container.removeAttribute("data-reveal-ready");
    };
  }, []);

  function changeTone(value: Tone) {
    setTone(value);
    try {
      localStorage.setItem(toneKey, value);
    } catch {}
  }

  function openInvitation(event: MouseEvent<HTMLElement>) {
    if (
      !(event.target instanceof Element) ||
      !event.target.closest("[data-open-invitation]")
    )
      return;
    const player = audioRef.current;
    if (audio && player?.paused)
      void playAudioClip(player, audio).catch(() => {});
  }

  return (
    <div ref={root} className={styles.template} data-tone={tone} lang="id">
      <main>
        <section
          className="scene cover"
          id="sampul"
          aria-labelledby="names"
          onClick={openInvitation}
        >
          <header className="masthead">
            <a className="wordmark" href="#sampul">
              Vissora
            </a>
            <div className="tones" role="group" aria-label="Pilihan nuansa">
              {tones.map(({ id, name }) => (
                <button
                  key={id}
                  type="button"
                  data-tone={id}
                  aria-pressed={tone === id}
                  onClick={() => changeTone(id)}
                >
                  <span aria-hidden="true" />
                  {name}
                </button>
              ))}
            </div>
          </header>
          {cover}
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
