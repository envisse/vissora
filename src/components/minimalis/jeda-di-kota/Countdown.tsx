"use client";

import { useEffect, useState } from "react";

const units = [
  { label: "Hari", seconds: 86_400, limit: Infinity },
  { label: "Jam", seconds: 3600, limit: 24 },
  { label: "Menit", seconds: 60, limit: 60 },
  { label: "Detik", seconds: 1, limit: 60 },
];

export function Countdown({ target, date }: { target: string; date: string }) {
  const [remaining, setRemaining] = useState<number | null>(null);
  useEffect(() => {
    const end = Date.parse(target);
    let timer = 0;
    function tick() {
      const time = Math.max(0, end - Date.now());
      setRemaining(Math.ceil(time / 1000));
      if (time > 0) timer = window.setTimeout(tick, time % 1000 || 1000);
    }
    timer = window.setTimeout(tick, 0);
    return () => window.clearTimeout(timer);
  }, [target]);
  return (
    <div className="count-copy contained" data-fade="">
      <h2 id="count-title">
        {remaining === 0 ? "Hari pernikahan" : "Menuju hari pernikahan"}
      </h2>
      <div
        className="timer"
        id="timer"
        aria-label="Hitung mundur pernikahan"
        role="timer"
      >
        {units.map(({ label, seconds, limit }) => (
          <div key={label}>
            <span>
              {remaining === null
                ? "–"
                : String(Math.floor(remaining / seconds) % limit).padStart(
                    2,
                    "0",
                  )}
            </span>
            <small>{label}</small>
          </div>
        ))}
      </div>
      <p id="count-date">
        <time dateTime={target}>{date}</time>
      </p>
    </div>
  );
}
