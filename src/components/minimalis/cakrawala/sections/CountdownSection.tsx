"use client";

import { useEffect, useRef, useState } from "react";

import { CalendarIcon } from "@/src/components/ui/heroicons";

import type { CakrawalaData } from "../demo";
import { DriftingClouds } from "../DriftingClouds";
import { useCakrawala } from "../InvitationShell";
import { VisualLayer } from "../Visual";

const circumference = 283;
const units = [
  { label: "hari", max: 365 },
  { label: "jam", max: 24 },
  { label: "menit", max: 60 },
  { label: "detik", max: 60 },
] as const;

function split(seconds: number) {
  return [
    Math.floor(seconds / 86400),
    Math.floor((seconds % 86400) / 3600),
    Math.floor((seconds % 3600) / 60),
    Math.floor(seconds % 60),
  ];
}

export function CountdownSection({
  countdown,
  target,
  date,
  calendarUrl,
}: {
  countdown: CakrawalaData["countdown"];
  target: string;
  date: string;
  calendarUrl: string;
}) {
  const { active } = useCakrawala();
  const video = useRef<HTMLVideoElement>(null);
  const [values, setValues] = useState<number[] | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const playing = active === "hitung";
  const hasVideo = Boolean(countdown.video) && !videoFailed;

  useEffect(() => {
    const end = Date.parse(target);
    const tick = () => setValues(split(Math.max(0, end - Date.now()) / 1000));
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

  return (
    <section
      className="sec center mid"
      id="hitung"
      aria-labelledby="cakrawala-count-title"
    >
      <div className="bg">
        <VisualLayer
          visual={countdown.visual}
          uid="cakrawala-count"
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
          <DriftingClouds playing={playing} />
        )}
      </div>
      <div className="in">
        <p className="lbl rv" id="cakrawala-count-title">
          Menuju hari bahagia
        </p>
        <div className="cd rv" aria-live="polite">
          {units.map(({ label, max }, index) => {
            const value = values?.[index] ?? 0;
            return (
              <div className="cdu" key={label}>
                <svg viewBox="0 0 100 100" aria-hidden="true">
                  <circle className="tr" cx="50" cy="50" r="45" />
                  <circle
                    className="pr"
                    cx="50"
                    cy="50"
                    r="45"
                    style={{
                      strokeDashoffset:
                        circumference * (1 - Math.min(value, max) / max),
                    }}
                  />
                </svg>
                <div>
                  <b>{String(value).padStart(2, "0")}</b>
                  <small>{label}</small>
                </div>
              </div>
            );
          })}
        </div>
        <p className="date rv">{date}</p>
        <a
          className="link rv"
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
