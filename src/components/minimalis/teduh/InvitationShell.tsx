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

import type { AudioClip } from "@/src/features/invitations/audio";
import { playAudioClip } from "@/src/features/invitations/components/ClipAudio";
import { MusicPlayer } from "@/src/features/invitations/components/MusicPlayer";

import { type SectionId, sections } from "./config";
import type { TeduhData } from "./demo";
import { fontVariables } from "./fonts";
import styles from "./styles.module.css";
import { VisualLayer } from "./Visual";

type TeduhContext = {
  opened: boolean;
  active: SectionId | null;
  toast: (message: string) => void;
};

const Context = createContext<TeduhContext>({
  opened: false,
  active: null,
  toast: () => {},
});

export function useTeduh() {
  return useContext(Context);
}

export function InvitationShell({
  data,
  guestName,
  audio,
  children,
}: {
  data: Pick<TeduhData, "groom" | "bride" | "opening">;
  guestName?: string;
  audio?: AudioClip;
  children: ReactNode;
}) {
  const snap = useRef<HTMLElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const toastTimer = useRef(0);
  const [opened, setOpened] = useState(false);
  const [active, setActive] = useState<SectionId | null>(null);
  const [message, setMessage] = useState("");
  const index = sections.findIndex(({ id }) => id === active);
  const label = sections[Math.max(index, 0)].label;

  const toast = useCallback((text: string) => {
    setMessage(text);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setMessage(""), 1800);
  }, []);

  const open = useCallback(() => {
    setOpened(true);
    const player = audioRef.current;
    if (audio && player?.paused)
      void playAudioClip(player, audio).catch(() => {});
  }, [audio]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const id = location.hash.slice(1);
      const target = id
        ? snap.current?.querySelector<HTMLElement>(
            `:scope > .sec#${CSS.escape(id)}`,
          )
        : null;
      if (!target) return;
      setOpened(true);
      snap.current?.scrollTo({ top: target.offsetTop, behavior: "instant" });
    });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(toastTimer.current);
    };
  }, []);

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

  return (
    <Context.Provider value={{ opened, active, toast }}>
      <div className={`${styles.template} ${fontVariables}`} lang="id">
        <div className="app">
          <div
            className="opening"
            data-gone={opened || undefined}
            inert={opened}
          >
            {(["l", "r"] as const).map((side) => (
              <div key={side} className={`half ${side}`}>
                <VisualLayer
                  visual={data.opening}
                  uid={`teduh-opening-${side}`}
                  className="bg"
                />
                <div className="shade" />
              </div>
            ))}
            <section className="sec" data-on="">
              <div className="in">
                <p className="lbl rv">Undangan Pernikahan</p>
                <h1 className="name rv">
                  {data.groom.name} <span className="amp">dan</span>{" "}
                  {data.bride.name}
                </h1>
                <span className="tick rv" />
                <div className="guest rv">
                  <span className="p">Kepada Yth. Bapak/Ibu/Saudara/i</span>
                  <b>{guestName || "Tamu Undangan"}</b>
                </div>
                <button className="btn rv" type="button" onClick={open}>
                  Buka Undangan
                </button>
              </div>
            </section>
          </div>

          <div className="frame" aria-hidden="true" />
          <div
            className="bar"
            data-hide={!opened || undefined}
            aria-hidden="true"
          >
            <span>{label}</span>
            <span className="line">
              <i
                style={{
                  width: `${((Math.max(index, 0) + 1) / sections.length) * 100}%`,
                }}
              />
            </span>
          </div>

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
