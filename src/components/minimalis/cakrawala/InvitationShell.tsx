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

import { ArrowUpIcon } from "@/src/components/ui/heroicons";
import type { AudioClip } from "@/src/features/invitations/audio";
import { playAudioClip } from "@/src/features/invitations/components/ClipAudio";
import { MusicPlayer } from "@/src/features/invitations/components/MusicPlayer";

import { type SectionId, sections } from "./config";
import type { CakrawalaData } from "./demo";
import { fontVariables } from "./fonts";
import styles from "./styles.module.css";
import { CloudBand, VisualLayer } from "./Visual";

type CakrawalaContext = {
  opened: boolean;
  active: SectionId | null;
  toast: (message: string) => void;
};

const Context = createContext<CakrawalaContext>({
  opened: false,
  active: null,
  toast: () => {},
});

export function useCakrawala() {
  return useContext(Context);
}

/** Tinggi satu tombol altimeter (px), sama dengan CSS `.alt button`. */
const tickHeight = 20;

export function InvitationShell({
  data,
  guestName,
  audio,
  children,
}: {
  data: Pick<CakrawalaData, "groom" | "bride" | "opening">;
  guestName?: string;
  audio?: AudioClip;
  children: ReactNode;
}) {
  const snap = useRef<HTMLElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const toastTimer = useRef(0);
  const openedRef = useRef(false);
  const [opened, setOpened] = useState(false);
  const [active, setActive] = useState<SectionId | null>(null);
  const [message, setMessage] = useState("");
  const index = Math.max(
    sections.findIndex(({ id }) => id === active),
    0,
  );

  const toast = useCallback((text: string) => {
    setMessage(text);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setMessage(""), 1800);
  }, []);

  const markOpen = useCallback(() => {
    openedRef.current = true;
    setOpened(true);
  }, []);

  const open = useCallback(() => {
    markOpen();
    const first = snap.current?.querySelector(":scope > .sec");
    first?.setAttribute("data-on", "");
    setActive("beranda");
    const player = audioRef.current;
    if (audio && player?.paused)
      void playAudioClip(player, audio).catch(() => {});
  }, [audio, markOpen]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const id = location.hash.slice(1);
      const target = id
        ? snap.current?.querySelector<HTMLElement>(
            `:scope > .sec#${CSS.escape(id)}`,
          )
        : null;
      if (!target) return;
      markOpen();
      target.setAttribute("data-on", "");
      setActive(target.id as SectionId);
      snap.current?.scrollTo({ top: target.offsetTop, behavior: "instant" });
    });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(toastTimer.current);
    };
  }, [markOpen]);

  useEffect(() => {
    if (opened) return;
    function key(event: KeyboardEvent) {
      if (event.key === "Enter" && event.target === document.body) open();
    }
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [open, opened]);

  useEffect(() => {
    const root = snap.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!openedRef.current) return;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-on", "");
          setActive(entry.target.id as SectionId);
        }
      },
      { root, threshold: 0.55 },
    );
    root
      .querySelectorAll(":scope > .sec")
      .forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  function scrollToSection(id: SectionId) {
    const target = snap.current?.querySelector<HTMLElement>(`#${id}`);
    if (target)
      snap.current?.scrollTo({ top: target.offsetTop, behavior: "smooth" });
  }

  return (
    <Context.Provider value={{ opened, active, toast }}>
      <div className={`${styles.template} ${fontVariables}`} lang="id">
        <div className="app">
          <div
            className="opening"
            data-gone={opened || undefined}
            inert={opened}
          >
            <section className="sec" data-on="">
              <VisualLayer
                visual={data.opening}
                uid="cakrawala-opening"
                className="bg"
              />
              <CloudBand seed={5} layer="b" />
              <CloudBand seed={9} layer="a" />
              <div className="in">
                <p className="lbl rv">The wedding of</p>
                <h1 className="name row rv">
                  {data.groom.name} <span className="amp">&amp;</span>{" "}
                  {data.bride.name}
                </h1>
                <span className="hz rv" aria-hidden="true" />
                <div className="guest rv">
                  <span className="p">Kepada Yth. Bapak/Ibu/Saudara/i</span>
                  <b>{guestName || "Tamu Undangan"}</b>
                </div>
                <button className="open-ring rv" type="button" onClick={open}>
                  <span>
                    <ArrowUpIcon className="i" />
                    Buka
                  </span>
                </button>
              </div>
            </section>
          </div>

          <div
            className="mono"
            data-hide={!opened || undefined}
            aria-hidden="true"
          >
            {data.groom.name.slice(0, 1)}&amp;{data.bride.name.slice(0, 1)}
          </div>
          <nav
            className="alt"
            data-hide={!opened || undefined}
            aria-label="Navigasi halaman"
          >
            <div className="tks">
              <span
                className="sun"
                style={{
                  transform: `translateY(${index * tickHeight + tickHeight / 2}px)`,
                }}
              />
              {sections.map(({ id, label }) => (
                <button
                  key={id}
                  type="button"
                  aria-label={label}
                  aria-current={active === id || undefined}
                  onClick={() => scrollToSection(id)}
                >
                  <i />
                </button>
              ))}
            </div>
            <span key={index} className="lab" aria-hidden="true">
              {sections[index].label}
            </span>
          </nav>

          <main ref={snap} className="snap" inert={!opened}>
            {children}
          </main>

          <div
            className="toast"
            data-show={message ? "" : undefined}
            role="status"
          >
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
