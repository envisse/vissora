"use client";

import { useEffect, useState } from "react";

const units = [
  { label: "Hari", seconds: 86400 },
  { label: "Jam", seconds: 3600, limit: 24 },
  { label: "Menit", seconds: 60, limit: 60 },
  { label: "Detik", seconds: 1, limit: 60 },
] as const;

const timeZone = "Asia/Makassar";
const dateFormat = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "long",
  timeZone,
});
const timeFormat = new Intl.DateTimeFormat("id-ID", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone,
});

export function ReceptionCountdown({ target }: { target: string }) {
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

  const date = new Date(target);

  return (
    <section
      className="countdown"
      aria-labelledby="countdown-title"
      data-reveal=""
    >
      <h3 id="countdown-title">Menuju resepsi</h3>
      <p className="countdown-date">
        {dateFormat.format(date)} · {timeFormat.format(date)} WITA
      </p>
      {remaining === 0 ? (
        <p className="countdown-status" role="status">
          Waktu mulai resepsi telah tiba.
        </p>
      ) : (
        <div
          className="countdown-grid"
          role="timer"
          aria-live="off"
          aria-labelledby="countdown-title"
        >
          {units.map((unit) => {
            const total = Math.floor((remaining ?? 0) / unit.seconds);
            const value = "limit" in unit ? total % unit.limit : total;
            return (
              <div className="countdown-unit" key={unit.label}>
                <strong>
                  {remaining === null ? "—" : String(value).padStart(2, "0")}
                </strong>
                <span>{unit.label}</span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
