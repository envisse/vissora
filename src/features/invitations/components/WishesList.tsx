import { cn } from "@/lib/utils";
import type { Wish } from "../types";

export function WishesList({
  wishes,
  className,
}: {
  wishes: readonly Wish[];
  className?: string;
}) {
  return (
    <div className={cn("text-left", className)}>
      <h3 className="mb-4 text-lg font-semibold">Ucapan &amp; doa</h3>
      {wishes.length ? (
        <ul className="grid gap-3">
          {wishes.map((wish) => (
            <li
              key={wish.id}
              className="rounded-xl border border-yellow-900/20 bg-white/70 p-4 wrap-break-word"
            >
              <p className="font-semibold">{wish.name}</p>
              <p className="text-xs text-yellow-900">
                {wish.attendance === "attending" ? "Hadir" : "Tidak hadir"}
              </p>
              <p className="mt-2 text-sm">{wish.message}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm">Belum ada ucapan.</p>
      )}
    </div>
  );
}
