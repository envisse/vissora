"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import type { FlowerPhoto } from "../demo";
import { formatEventDate, formatEventTime } from "./event-format";

const units = [
  { label: "Hari", seconds: 86400 },
  { label: "Jam", seconds: 3600, limit: 24 },
  { label: "Menit", seconds: 60, limit: 60 },
  { label: "Detik", seconds: 1, limit: 60 },
] as const;

export function CountdownSection({
  target,
  photos,
}: {
  target: string;
  photos: FlowerPhoto[];
}) {
  const [remaining, setRemaining] = useState<number | null>(null);
  const [backdrop, setBackdrop] = useState(photos);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const shuffled = [...photos];
      for (let index = shuffled.length - 1; index > 0; index--) {
        const swap = Math.floor(Math.random() * (index + 1));
        [shuffled[index], shuffled[swap]] = [shuffled[swap], shuffled[index]];
      }
      setBackdrop(shuffled);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [photos]);

  useEffect(() => {
    const deadline = Date.parse(target);
    let timer: number | undefined;
    function update() {
      const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
      setRemaining(seconds);
      if (seconds > 0) timer = window.setTimeout(update, 1000);
    }
    timer = window.setTimeout(update, 0);
    return () => window.clearTimeout(timer);
  }, [target]);

  return (
    <section
      className="section countdown"
      id="hitung-mundur"
      aria-labelledby="countdown-title"
    >
      <div className="countdown-photos" aria-hidden="true">
        {backdrop.map((photo) => (
          <Image key={photo.src} {...photo} unoptimized alt="" />
        ))}
      </div>
      <div className="wrap countdown-copy" data-reveal="">
        <h2 id="countdown-title">
          Menuju <em>hari bahagia</em>
        </h2>
        <p>
          {formatEventDate(target)} · {formatEventTime(target)} WITA
        </p>
        {remaining === 0 ? (
          <p id="countdown-ended" role="status">
            Hari yang kami nantikan telah tiba.
          </p>
        ) : (
          <div
            className="countdown-clock"
            role="timer"
            aria-live="off"
            aria-labelledby="countdown-title"
          >
            {units.map((unit) => {
              const total = Math.floor((remaining ?? 0) / unit.seconds);
              const value = "limit" in unit ? total % unit.limit : total;
              return (
                <div key={unit.label}>
                  <strong>
                    {remaining === null ? "—" : String(value).padStart(2, "0")}
                  </strong>
                  <span>{unit.label}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
