"use client";

import Image from "next/image";
import { type ReactNode, useEffect, useRef, useState } from "react";

import { Button } from "@/src/components/ui/button";
import type { AudioClip } from "@/src/features/invitations/audio";
import { playAudioClip } from "@/src/features/invitations/components/ClipAudio";
import { MusicPlayer } from "@/src/features/invitations/components/MusicPlayer";
import type { InvitationData } from "@/src/features/invitations/types";
import { cn } from "@/lib/utils";

import styles from "../styles.module.css";
import { Reveal } from "./Reveal";

export function CoverSection({
  couple,
  cover,
  guestName,
  audio,
  children,
}: {
  couple: [string, string];
  cover: InvitationData["cover"];
  guestName?: string;
  audio?: AudioClip;
  children: ReactNode;
}) {
  const [opened, setOpened] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const content = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!opened) return;
    window.scrollTo(0, 0);
    content.current?.focus({ preventScroll: true });
  }, [opened]);

  function open() {
    setOpened(true);
    if (audio && audioRef.current)
      void playAudioClip(audioRef.current, audio).catch(() => {});
  }

  return (
    <>
      {!opened && (
        <section
          className={cn(styles.photoSection, "min-h-svh text-center")}
          aria-labelledby="cover-title"
        >
          <picture className="absolute inset-0">
            <source media="(min-width: 1024px)" srcSet={cover.landscape} />
            <Image
              src={cover.portrait}
              alt=""
              fill
              unoptimized
              loading="eager"
              fetchPriority="high"
              sizes="100vw"
              className={styles.photo}
            />
          </picture>
          <div className="relative col-start-1 row-start-1 flex min-h-svh flex-col items-center justify-between gap-10 px-6 pt-16 pb-20">
            <div>
              <Reveal delay={75}>
                <h1
                  id="cover-title"
                  className={cn(
                    styles.manrope,
                    "mb-6 text-sm tracking-wider lg:text-2xl",
                  )}
                >
                  Wedding Invitation
                </h1>
              </Reveal>
              <Reveal delay={200}>
                <p
                  className={cn(
                    styles.script,
                    "grid justify-items-center text-4xl lg:text-6xl",
                  )}
                >
                  <span>{couple[0]}</span>
                  <span>&amp;</span>
                  <span>{couple[1]}</span>
                </p>
              </Reveal>
            </div>
            <div className={styles.manrope}>
              {guestName && (
                <Reveal delay={300}>
                  <p className="text-sm lg:text-xl">
                    Kepada{" "}
                    <strong className="block font-normal wrap-anywhere">
                      {guestName}
                    </strong>
                  </p>
                </Reveal>
              )}
              <Reveal delay={500}>
                <Button
                  type="button"
                  onClick={open}
                  className={cn(styles.lightButton, "mt-8")}
                >
                  Open Invitation
                </Button>
              </Reveal>
            </div>
          </div>
        </section>
      )}
      <div
        ref={content}
        hidden={!opened}
        tabIndex={-1}
        aria-label="Isi undangan"
        className="outline-none"
      >
        {audio && <MusicPlayer clip={audio} audioRef={audioRef} />}
        {opened && children}
      </div>
    </>
  );
}
