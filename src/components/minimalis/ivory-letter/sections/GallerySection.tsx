"use client";

import { useRef, useState } from "react";
import { XMarkIcon } from "@/src/components/ui/heroicons";
import type { IvoryLetterData } from "../demo";

export function GallerySection({
  photos,
}: {
  photos: IvoryLetterData["gallery"];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touchStart = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const photo = photos[index];

  function step(direction: number) {
    setIndex(
      (current) => (current + direction + photos.length) % photos.length,
    );
  }

  if (!photos.length) return null;

  return (
    <section className="gallery section-pad" id="gallery">
      <div className="gallery-heading">
        <div>
          <p className="eyebrow">LITTLE MOMENTS, BIG FEELINGS</p>
          <h2>
            Yang singkat di waktu.
            <br />
            Yang tinggal di <em>hati.</em>
          </h2>
        </div>
        <p>
          Potongan tawa, pelukan, dan hal-hal kecil
          <br />
          yang ingin kami ingat selamanya.
          <span>Ketuk foto untuk melihat lebih dekat.</span>
        </p>
      </div>
      <div className="gallery-grid gallery-editorial">
        {photos.map(({ src, alt, caption }, position) => (
          <button
            key={src}
            type="button"
            className="gallery-item"
            aria-haspopup="dialog"
            aria-label={`Perbesar foto: ${caption}`}
            onClick={() => {
              setIndex(position);
              dialog.current?.showModal();
            }}
          >
            <img src={src} alt={alt} loading="lazy" />
            <span className="gallery-caption">{caption}</span>
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        id="photo-dialog"
        aria-label="Foto undangan diperbesar"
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
          id="photo-close"
          aria-label="Tutup foto"
          onClick={() => dialog.current?.close()}
        >
          <XMarkIcon className="mx-auto size-6" />
        </button>
        <img
          src={photo.src}
          alt={photo.alt}
          loading="lazy"
          onTouchStart={(event) => {
            touchStart.current = event.changedTouches[0].screenX;
          }}
          onTouchEnd={(event) => {
            if (touchStart.current === null) return;
            const delta = event.changedTouches[0].screenX - touchStart.current;
            if (Math.abs(delta) > 60) step(delta < 0 ? 1 : -1);
            touchStart.current = null;
          }}
        />
        <div className="lightbox-navigation">
          <button type="button" onClick={() => step(-1)}>
            Sebelumnya
          </button>
          <span id="photo-position" aria-live="polite">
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
