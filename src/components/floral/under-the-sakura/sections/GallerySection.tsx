"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { useTemplateMediaSource } from "@/src/components/template/template-asset-gate";
import { XMarkIcon } from "@/src/components/ui/heroicons";

import type { SakuraData } from "../demo";

export function GallerySection({
  photos,
  video,
  poster,
  couple,
}: {
  photos: SakuraData["gallery"];
  video: string;
  poster: string;
  couple: string;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const src = useTemplateMediaSource(video);
  const photo = photos[index];

  function move(step: number) {
    setIndex((current) => (current + step + photos.length) % photos.length);
  }

  return (
    <section
      className="gallery section"
      id="galeri"
      aria-labelledby="gallery-title"
    >
      <div className="wrap">
        <h2 id="gallery-title" data-reveal="">
          Galeri <i>kami</i>
        </h2>
        <div className="film" data-reveal="">
          <video
            src={src}
            controls
            playsInline
            preload="none"
            width={768}
            height={432}
            poster={poster}
            aria-label={`Video prewedding demo ${couple}`}
          >
            <a href={video}>Buka video prewedding</a>
          </video>
        </div>
        <div className="photo-strip">
          {photos.map(({ src, width, height, alt }, position) => (
            <button
              className="photo"
              type="button"
              key={src}
              data-reveal=""
              onClick={() => {
                setIndex(position);
                dialog.current?.showModal();
              }}
            >
              <Image
                src={src}
                width={width}
                height={height}
                unoptimized
                alt={`Perbesar foto: ${alt}`}
              />
            </button>
          ))}
        </div>
      </div>
      <dialog
        className="lightbox"
        ref={dialog}
        aria-labelledby="photo-caption"
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }}
      >
        <form method="dialog">
          <button
            type="submit"
            className="button primary"
            aria-label="Tutup galeri"
          >
            <XMarkIcon className="size-5" />
          </button>
        </form>
        <figure>
          <Image
            src={photo.src}
            width={photo.width}
            height={photo.height}
            alt={photo.alt}
            unoptimized
          />
          <figcaption id="photo-caption" aria-live="polite">
            {photo.caption} · {index + 1}/{photos.length}
          </figcaption>
        </figure>
        <nav aria-label="Navigasi foto">
          <button
            type="button"
            className="button outline"
            onClick={() => move(-1)}
          >
            Sebelumnya
          </button>
          <button
            type="button"
            className="button outline"
            onClick={() => move(1)}
          >
            Berikutnya
          </button>
        </nav>
      </dialog>
    </section>
  );
}
