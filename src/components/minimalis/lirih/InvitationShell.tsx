"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

import { EnvelopeIcon } from "@/src/components/ui/heroicons";
import type { AudioClip } from "@/src/features/invitations/audio";
import { playAudioClip } from "@/src/features/invitations/components/ClipAudio";
import { MusicPlayer } from "@/src/features/invitations/components/MusicPlayer";

import { sections } from "./config";
import type { LirihData } from "./demo";
import { GlowCanvas } from "./GlowCanvas";
import styles from "./styles.module.css";
import { VisualLayer } from "./Visual";

type LirihContext = { opened: boolean; toast: (message: string) => void };

const Context = createContext<LirihContext>({
  opened: false,
  toast: () => {},
});

export function useLirih() {
  return useContext(Context);
}

export function InvitationShell({
  data,
  guestName,
  audio,
  fontClassName,
  children,
}: {
  data: Pick<LirihData, "groom" | "bride" | "opening">;
  guestName?: string;
  audio?: AudioClip;
  fontClassName: string;
  children: ReactNode;
}) {
  const snap = useRef<HTMLElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const toastTimer = useRef(0);
  const [opened, setOpened] = useState(false);
  const [instant, setInstant] = useState(false);
  const [active, setActive] = useState(0);
  const [message, setMessage] = useState("");

  const toast = useCallback((text: string) => {
    setMessage(text);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setMessage(""), 1800);
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const target = location.hash
        ? snap.current?.querySelector<HTMLElement>(
            `:scope > .sec#${CSS.escape(location.hash.slice(1))}`,
          )
        : null;
      if (!target) return;
      setInstant(true);
      setOpened(true);
      snap.current?.scrollTo({ top: target.offsetTop, behavior: "instant" });
    });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(toastTimer.current);
    };
  }, []);

  useEffect(() => {
    const root = snap.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    const items = Array.from(root.querySelectorAll<HTMLElement>(":scope > .sec"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const height = entry.rootBounds?.height ?? 0;
          const visible =
            entry.isIntersecting &&
            (entry.intersectionRatio >= 0.55 ||
              entry.intersectionRect.height >= height * 0.5);
          if (!visible) continue;
          entry.target.setAttribute("data-on", "");
          setActive(items.indexOf(entry.target as HTMLElement));
        }
      },
      { root, threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.55, 0.6, 0.8, 1] },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  function open() {
    setOpened(true);
    const player = audioRef.current;
    if (audio && player?.paused)
      void playAudioClip(player, audio).catch(() => {});
  }

  return (
    <Context.Provider value={{ opened, toast }}>
      <div className={`${styles.template} ${fontClassName}`} lang="id">
        <div className="app">
          <div
            className="opening"
            data-gone={opened || undefined}
            data-instant={instant || undefined}
            inert={opened}
          >
            <section className="sec" data-on="">
              <div className="bg">
                <VisualLayer
                  visual={data.opening}
                  uid="lirih-opening"
                  className="ly"
                />
                <GlowCanvas />
              </div>
              <div className="in">
                <p className="kicker rv">Undangan Pernikahan</p>
                <h1 className="name rv">
                  {data.groom.name} &amp; {data.bride.name}
                </h1>
                <div className="guest rv">
                  <span className="p">Kepada Yth. Bapak/Ibu/Saudara/i</span>
                  <b>{guestName || "Tamu Undangan"}</b>
                </div>
                <button className="btn solid rv" type="button" onClick={open}>
                  <EnvelopeIcon />
                  Buka Undangan
                </button>
              </div>
            </section>
          </div>

          <nav className="nav" aria-label="Navigasi section">
            {sections.map(({ id, label }, index) => (
              <button
                key={id}
                type="button"
                aria-label={label}
                aria-current={active === index || undefined}
                onClick={() => {
                  const target =
                    snap.current?.querySelector<HTMLElement>(`#${id}`);
                  if (target)
                    snap.current?.scrollTo({
                      top: target.offsetTop,
                      behavior: "smooth",
                    });
                }}
              />
            ))}
          </nav>

          <main ref={snap} className="snap" inert={!opened}>
            {children}
          </main>

          <div className="toast" data-show={message ? "" : undefined} role="status">
            {message}
          </div>
          {audio && (
            <MusicPlayer
              clip={audio}
              audioRef={audioRef}
              className={opened ? undefined : "hidden"}
            />
          )}
        </div>
      </div>
    </Context.Provider>
  );
}
