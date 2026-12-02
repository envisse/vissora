"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { formatEventDate } from "./event-format";

const units = [
  { label: "Hari", seconds: 86400 },
  { label: "Jam", seconds: 3600, limit: 24 },
  { label: "Menit", seconds: 60, limit: 60 },
  { label: "Detik", seconds: 1, limit: 60 },
] as const;

export function CountdownSection({
  target,
  decoration,
}: {
  target: string;
  decoration: string;
}) {
  const [remaining, setRemaining] = useState<number | null>(null);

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
      id="countdown"
      aria-labelledby="countdown-title"
    >
      <Image
        className="branch clock-branch"
        src={decoration}
        width={780}
        height={266}
        unoptimized
        alt=""
      />
      <div className="wrap" data-reveal="">
        <p className="eyebrow">{formatEventDate(target)}</p>
        <h2 id="countdown-title">
          Menuju <i>akad nikah</i>
        </h2>
        {remaining === 0 ? (
          <p className="clock-finished" role="status">
            Waktu akad nikah telah tiba.
          </p>
        ) : (
          <div
            className="clock"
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
