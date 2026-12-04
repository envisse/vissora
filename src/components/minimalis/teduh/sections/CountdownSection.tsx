"use client";

import { useEffect, useRef, useState } from "react";

import { CalendarIcon } from "@/src/components/ui/heroicons";

import type { TeduhData } from "../demo";
import { FallingLeaves } from "../FallingLeaves";
import { useTeduh } from "../InvitationShell";
import { VisualLayer } from "../Visual";

const circumference = 629;
const pad = (value: number, length = 2) =>
  String(Math.max(0, value)).padStart(length, "0");

export function CountdownSection({
  countdown,
  target,
  calendarUrl,
}: {
  countdown: TeduhData["countdown"];
  target: string;
  calendarUrl: string;
}) {
  const { active } = useTeduh();
  const video = useRef<HTMLVideoElement>(null);
  const [seconds, setSeconds] = useState<number | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const playing = active === "hitung";
  const hasVideo = Boolean(countdown.video) && !videoFailed;

  useEffect(() => {
    const end = Date.parse(target);
    const tick = () => setSeconds(Math.max(0, end - Date.now()) / 1000);
    const frame = requestAnimationFrame(tick);
    const timer = window.setInterval(tick, 1000);
    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(timer);
    };
  }, [target]);

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (playing && !still) void player.play().catch(() => {});
    else player.pause();
  }, [playing]);

  const total = seconds ?? 0;
  const second = Math.floor(total % 60);

  return (
    <section
      className="sec center mid"
      id="hitung"
      aria-labelledby="teduh-count-title"
    >
      <div className="bg">
        <VisualLayer
          visual={countdown.visual}
          uid="teduh-count"
          className="ly"
        />
        {hasVideo ? (
          <video
            ref={video}
            src={countdown.video}
            poster={countdown.visual.photo}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden="true"
            onError={() => setVideoFailed(true)}
          />
        ) : (
          <FallingLeaves playing={playing} />
        )}
      </div>
      <div className="in">
        <p className="lbl rv" id="teduh-count-title">
          Menuju hari bahagia
        </p>
        <div className="dial rv">
          <svg viewBox="0 0 210 210" aria-hidden="true">
            <circle className="tr" cx="105" cy="105" r="100" />
            <circle
              className="pg"
              cx="105"
              cy="105"
              r="100"
              style={{
                strokeDashoffset: ((circumference * second) / 60).toFixed(1),
              }}
            />
          </svg>
          <div>
            <b>{pad(Math.floor(total / 86400))}</b>
            <span className="lbl">hari lagi</span>
          </div>
        </div>
        <div className="hms rv" aria-live="polite">
          <div>
            <b>{pad(Math.floor((total % 86400) / 3600))}</b>
            <small>jam</small>
          </div>
          <div>
            <b>{pad(Math.floor((total % 3600) / 60))}</b>
            <small>menit</small>
          </div>
          <div>
            <b>{pad(second)}</b>
            <small>detik</small>
          </div>
        </div>
        <a
          className="link rv cal"
          href={calendarUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <CalendarIcon className="i" />
          Simpan ke kalender
        </a>
      </div>
    </section>
  );
}
