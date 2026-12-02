"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import {
  ArrowLeftIcon,
  ArrowRightIcon,
  XMarkIcon,
} from "@/src/components/ui/heroicons";

import type { LarasKeratonData } from "../demo";

export function GallerySection({
  photos,
}: {
  photos: LarasKeratonData["gallery"];
}) {
  const [index, setIndex] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const photo = photos[index];

  function move(step: number) {
    setIndex((current) => (current + step + photos.length) % photos.length);
  }

  return (
    <section
      className="scene gallery"
      id="galeri"
      aria-labelledby="gallery-title"
    >
      <div className="content">
        <header className="section-head" data-reveal="">
          <h2 id="gallery-title">Galeri foto</h2>
          <p>Ketuk foto untuk memperbesarnya.</p>
        </header>
        <div className="gallery-grid">
          {photos.map(({ alt, src }, position) => (
            <button
              type="button"
              className={position === 0 ? "photo main-photo" : "photo"}
              data-reveal=""
              key={src}
              aria-label={`Perbesar foto: ${alt}`}
              onClick={() => {
                setIndex(position);
                dialog.current?.showModal();
              }}
            >
              <Image src={src} width={600} height={600} unoptimized alt={alt} />
            </button>
          ))}
        </div>
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-labelledby="photo-caption"
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }}
      >
        <div className="lightbox-top">
          <span aria-live="polite">
            {index + 1} / {photos.length}
          </span>
          <form method="dialog">
            <button type="submit" aria-label="Tutup galeri">
              <XMarkIcon className="mx-auto size-5" />
            </button>
          </form>
        </div>
        <figure>
          <Image
            src={photo.src}
            alt={photo.alt}
            width={600}
            height={600}
            unoptimized
            draggable={false}
            onPointerDown={(event) => {
              if (event.pointerType !== "touch") return;
              touch.current = { x: event.clientX, y: event.clientY };
              event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerUp={(event) => {
              const origin = touch.current;
              touch.current = null;
              if (!origin) return;
              const distance = event.clientX - origin.x;
              if (
                Math.abs(distance) > 45 &&
                Math.abs(distance) > Math.abs(event.clientY - origin.y)
              )
                move(distance < 0 ? 1 : -1);
            }}
            onPointerCancel={() => {
              touch.current = null;
            }}
          />
          <figcaption id="photo-caption">{photo.caption}</figcaption>
        </figure>
        <div className="lightbox-nav">
          <button
            type="button"
            aria-label="Foto sebelumnya"
            onClick={() => move(-1)}
          >
            <ArrowLeftIcon className="mx-auto size-5" />
          </button>
          <button
            type="button"
            aria-label="Foto berikutnya"
            onClick={() => move(1)}
          >
            <ArrowRightIcon className="mx-auto size-5" />
          </button>
        </div>
      </dialog>
    </section>
  );
}
