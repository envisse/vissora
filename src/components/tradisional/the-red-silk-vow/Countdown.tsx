"use client";

import { useEffect, useState } from "react";

const units = [
  { name: "Hari", seconds: 86_400, limit: 0 },
  { name: "Jam", seconds: 3_600, limit: 24 },
  { name: "Menit", seconds: 60, limit: 60 },
  { name: "Detik", seconds: 1, limit: 60 },
];

export function SilkCountdown({ target }: { target: string }) {
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const end = Date.parse(target);
    let timer: number | undefined;
    function update() {
      const seconds = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setRemaining(seconds);
      if (seconds > 0) timer = window.setTimeout(update, 1000);
    }
    update();
    return () => window.clearTimeout(timer);
  }, [target]);

  return (
    <div
      className="countdown-band"
      id="countdown"
      aria-label="Hitung mundur ke upacara teh"
      data-fade=""
    >
      <p id="count-note" className="quiet">
        {remaining === 0 ? "Hari pernikahan telah tiba." : "Menuju upacara teh"}
      </p>
      {remaining !== 0 && (
        <div
          className="clock"
          role="timer"
          aria-label="Waktu menuju upacara teh"
        >
          {units.map(({ name, seconds, limit }) => {
            const value = Math.floor((remaining ?? 0) / seconds);
            return (
              <div key={name}>
                <strong>
                  {remaining === null
                    ? "–"
                    : String(limit ? value % limit : value).padStart(2, "0")}
                </strong>
                <span>{name}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
