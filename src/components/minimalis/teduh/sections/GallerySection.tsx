"use client";

import { useEffect, useRef, useState } from "react";

import {
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@/src/components/ui/heroicons";

import type { TeduhData } from "../demo";
import { useTeduh } from "../InvitationShell";
import { VisualLayer } from "../Visual";

export function GallerySection({ gallery }: Pick<TeduhData, "gallery">) {
  const { active } = useTeduh();
  const [current, setCurrent] = useState(0);
  const start = useRef<number | null>(null);
  const count = gallery.length;
  const go = (index: number) => setCurrent((index + count) % count);

  useEffect(() => {
    if (active !== "galeri") return;
    function key(event: KeyboardEvent) {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      setCurrent(
        (value) => (value + (event.key === "ArrowRight" ? 1 : -1) + count) % count,
      );
    }
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  }, [active, count]);

  return (
    <section
      className="sec"
      id="galeri"
      aria-labelledby="teduh-gallery-title"
      onTouchStart={(event) => {
        start.current = event.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(event) => {
        if (start.current === null) return;
        const dx = (event.changedTouches[0]?.clientX ?? 0) - start.current;
        start.current = null;
        if (Math.abs(dx) > 50) go(current + (dx < 0 ? 1 : -1));
      }}
    >
      <div className="bg gal">
        {gallery.map((item, index) => (
          <VisualLayer
            key={index}
            visual={item}
            uid={`teduh-gallery-${index}`}
            className={index === current ? "ly show" : "ly"}
          />
        ))}
      </div>
      <div className="in">
        <h2 className="h2 rv" id="teduh-gallery-title">
          Galeri
        </h2>
        <div className="gnav rv">
          <button
            type="button"
            aria-label="Foto sebelumnya"
            onClick={() => go(current - 1)}
          >
            <ChevronLeftIcon className="i" />
          </button>
          <span aria-live="polite">
            {current + 1} / {count}
          </span>
          <button
            type="button"
            aria-label="Foto berikutnya"
            onClick={() => go(current + 1)}
          >
            <ChevronRightIcon className="i" />
          </button>
        </div>
        <div className="thumbs rv">
          {gallery.map((item, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Foto ${index + 1}`}
              aria-current={index === current || undefined}
              onClick={() => go(index)}
            >
              <VisualLayer
                visual={item}
                photo={item.thumb ?? item.photo}
                uid={`teduh-thumb-${index}`}
                narrow
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
