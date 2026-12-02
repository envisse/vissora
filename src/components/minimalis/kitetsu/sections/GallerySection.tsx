"use client";

import { useRef, useState } from "react";
import { XMarkIcon } from "@/src/components/ui/heroicons";
import type { KitetsuData } from "../demo";

export function GallerySection({ photos }: { photos: KitetsuData["gallery"] }) {
  const lightbox = useRef<HTMLDialogElement>(null);
  const startX = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const current = photos[index];

  function step(direction: number) {
    setIndex(
      (position) => (position + direction + photos.length) % photos.length,
    );
  }

  if (!photos.length) return null;

  return (
    <section className="gallery pad" id="gallery">
      <div className="gallery-heading">
        <div>
          <p className="eyebrow">THE VISUAL DIARY</p>
          <h2>
            Beberapa bingkai.
            <br />
            Banyak <em>rasa.</em>
          </h2>
        </div>
        <p>
          Cahaya, tawa, dan hal-hal kecil.
          <br />
          Ketuk foto untuk melihat lebih dekat.
        </p>
      </div>
      <div className="photo-grid">
        {photos.map(({ src, alt, layout, label, caption }, position) => (
          <button
            type="button"
            key={src}
            className={layout ? `photo ${layout}` : "photo"}
            aria-label={label}
            aria-haspopup="dialog"
            onClick={() => {
              setIndex(position);
              lightbox.current?.showModal();
            }}
          >
            <img src={src} alt={alt} loading="lazy" />
            {caption && <span>{caption}</span>}
          </button>
        ))}
      </div>
      <div className="gallery-caption">
        <span>AN UNFINISHED STORY</span>
        <span>TO BE CONTINUED, TOGETHER.</span>
      </div>
      <dialog
        ref={lightbox}
        id="lightbox"
        aria-label="Foto diperbesar"
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          step(event.key === "ArrowLeft" ? -1 : 1);
        }}
      >
        <button
          type="button"
          id="close-photo"
          aria-label="Tutup foto"
          onClick={() => lightbox.current?.close()}
        >
          <XMarkIcon className="mx-auto size-6" />
        </button>
        {current && (
          <img
            src={current.src}
            alt={current.alt}
            loading="lazy"
            onTouchStart={(event) => {
              startX.current = event.changedTouches[0].screenX;
            }}
            onTouchEnd={(event) => {
              if (startX.current === null) return;
              const distance = event.changedTouches[0].screenX - startX.current;
              if (Math.abs(distance) > 60) step(distance < 0 ? 1 : -1);
              startX.current = null;
            }}
          />
        )}
        <div className="lightbox-controls">
          <button type="button" onClick={() => step(-1)}>
            Sebelumnya
          </button>
          <span aria-live="polite">
            {index + 1} / {photos.length}
          </span>
          <button type="button" onClick={() => step(1)}>
            Berikutnya
          </button>
        </div>
      </dialog>
    </section>
  );
}
