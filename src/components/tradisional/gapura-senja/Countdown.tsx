"use client";

import { useEffect, useState } from "react";

const units = [
  { name: "Hari", seconds: 86_400, limit: 0 },
  { name: "Jam", seconds: 3_600, limit: 24 },
  { name: "Menit", seconds: 60, limit: 60 },
  { name: "Detik", seconds: 1, limit: 60 },
];

export function Countdown({
  target,
  date,
  display,
}: {
  target: string;
  date: string;
  display: string;
}) {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const end = Date.parse(target);
    let timer: number | undefined;
    function update() {
      const delay = Math.max(0, end - Date.now());
      setRemaining(Math.ceil(delay / 1000));
      if (delay > 1000) timer = window.setTimeout(update, (delay % 1000) + 1);
    }
    timer = window.setTimeout(update, 0);
    return () => window.clearTimeout(timer);
  }, [target]);

  return (
    <>
      {remaining !== 0 && (
        <div id="clock" role="timer" aria-label="Waktu menuju pernikahan">
          {units.map(({ name, seconds, limit }) => {
            const value = Math.floor((remaining ?? 0) / seconds);
            const digit =
              remaining === null
                ? "–"
                : String(limit ? value % limit : value).padStart(2, "0");
            return (
              <div key={name}>
                <strong
                  key={digit}
                  className="clock-digit"
                  data-changed={remaining === null ? undefined : ""}
                >
                  {digit}
                </strong>
                <span>{name}</span>
              </div>
            );
          })}
        </div>
      )}
      <p id="count-note">
        {remaining === 0 ? (
          "Hari pernikahan telah tiba."
        ) : (
          <>
            <time dateTime={target}>{date}</time> · {display} WITA
          </>
        )}
      </p>
    </>
  );
}
