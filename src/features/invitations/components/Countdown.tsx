"use client";

import { useEffect, useState } from "react";

const units = [
  { label: "Hari", labelPlain: "Days", seconds: 86400 },
  { label: "Jam", labelPlain: "Hours", seconds: 3600, limit: 24 },
  { label: "Menit", labelPlain: "Minutes", seconds: 60, limit: 60 },
  { label: "Detik", labelPlain: "Seconds", seconds: 1, limit: 60 },
] as const;

export function Countdown({
  target,
  variant = "cards",
}: {
  target: string;
  variant?: "cards" | "plain";
}) {
  const plain = variant === "plain";
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    const deadline = Date.parse(target);
    let timer: number | undefined;

    function update() {
      const seconds = Number.isFinite(deadline)
        ? Math.max(0, Math.ceil((deadline - Date.now()) / 1000))
        : 0;
      setRemaining(seconds);
      if (seconds > 0) timer = window.setTimeout(update, 1000);
    }

    update();
    return () => window.clearTimeout(timer);
  }, [target]);

  return (
    <dl
      className={
        plain
          ? "flex w-full justify-evenly"
          : "mx-auto grid w-full max-w-sm grid-cols-4 gap-2"
      }
      aria-label="Hitung mundur acara"
    >
      {units.map((unit) => {
        const total = Math.floor((remaining ?? 0) / unit.seconds);
        const value = "limit" in unit ? total % unit.limit : total;
        const displayedValue = plain
          ? value
          : remaining === null
            ? "--"
            : String(value).padStart(2, "0");
        return (
          <div
            className={
              plain
                ? "flex flex-col-reverse items-center text-base sm:text-lg"
                : "flex flex-col-reverse gap-1 rounded-xl border border-white/40 bg-black/20 px-1 py-3"
            }
            key={unit.label}
          >
            <dt className={plain ? undefined : "text-xs"}>
              {plain ? unit.labelPlain : unit.label}
            </dt>
            <dd
              className={
                plain ? "tabular-nums" : "text-xl tabular-nums sm:text-3xl"
              }
            >
              {displayedValue}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
