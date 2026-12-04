"use client";

import { useEffect, useState } from "react";

import { CalendarIcon } from "@/src/components/ui/heroicons";

import type { Visual } from "../demo";
import { GlowCanvas } from "../GlowCanvas";
import { VisualLayer } from "../Visual";

const units = ["Hari", "Jam", "Menit", "Detik"] as const;
const pad = (value: number) => String(value).padStart(2, "0");

function remaining(target: number) {
  let seconds = Math.max(0, target - Date.now()) / 1000;
  const days = Math.floor(seconds / 86400);
  seconds %= 86400;
  const hours = Math.floor(seconds / 3600);
  seconds %= 3600;
  return [days, hours, Math.floor(seconds / 60), Math.floor(seconds % 60)];
}

export function CountdownSection({
  visual,
  target,
  date,
  calendarUrl,
}: {
  visual: Visual;
  target: string;
  date: string;
  calendarUrl: string;
}) {
  const [values, setValues] = useState<number[] | null>(null);

  useEffect(() => {
    const time = Date.parse(target);
    const tick = () => setValues(remaining(time));
    const frame = requestAnimationFrame(tick);
    const timer = window.setInterval(tick, 1000);
    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(timer);
    };
  }, [target]);

  return (
    <section
      className="sec center mid"
      id="hitung"
      aria-labelledby="lirih-count-title"
    >
      <div className="bg">
        <VisualLayer visual={visual} uid="lirih-count" />
        <GlowCanvas />
      </div>
      <div className="in">
        <p className="kicker rv" id="lirih-count-title">
          Menuju Hari Bahagia
        </p>
        <p className="it rv">{date}</p>
        <div className="cd rv">
          {units.map((unit, index) => (
            <div key={unit}>
              <b>{pad(values?.[index] ?? 0)}</b>
              <small>{unit}</small>
            </div>
          ))}
        </div>
        <a
          className="btn rv"
          href={calendarUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <CalendarIcon />
          Simpan ke Kalender
        </a>
      </div>
    </section>
  );
}
