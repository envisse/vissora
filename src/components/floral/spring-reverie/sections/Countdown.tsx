"use client";

import { useEffect, useState } from "react";

const units = [
  { label: "Hari", seconds: 86_400, cycle: undefined },
  { label: "Jam", seconds: 3_600, cycle: 24 },
  { label: "Menit", seconds: 60, cycle: 60 },
  { label: "Detik", seconds: 1, cycle: 60 },
];

export function SpringCountdown({ target }: { target: string }) {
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

  if (remaining === 0)
    return (
      <p className="clock-ended" role="status">
        Waktu akad nikah telah tiba.
      </p>
    );

  return (
    <div className="clock" role="timer" aria-labelledby="countdown-title">
      {units.map(({ label, seconds, cycle }) => {
        const total = Math.floor((remaining ?? 0) / seconds);
        return (
          <div key={label}>
            <strong>
              {remaining === null
                ? "–"
                : String(cycle === undefined ? total : total % cycle).padStart(
                    2,
                    "0",
                  )}
            </strong>
            <span>{label}</span>
          </div>
        );
      })}
    </div>
  );
}
