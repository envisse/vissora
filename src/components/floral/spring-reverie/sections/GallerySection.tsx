"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { useTemplateMediaSource } from "@/src/components/template/template-asset-gate";
import { XMarkIcon } from "@/src/components/ui/heroicons";

import type { SpringData } from "../demo";

export function GallerySection({
  gallery,
  video,
}: Pick<SpringData, "gallery" | "video">) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<number | null>(null);
  const film = useTemplateMediaSource(video.src);
  const photo = current === null ? undefined : gallery[current];

  function move(step: number) {
    setCurrent((index) =>
      index === null ? null : (index + step + gallery.length) % gallery.length,
    );
  }

  return (
    <section
      className="gallery section"
      id="galeri"
      aria-labelledby="gallery-title"
    >
      <div className="wrap">
        <h2 id="gallery-title" data-reveal="">
          Galeri <i>musim semi</i>
        </h2>
        <div className="media-spread">
          <figure className="film" data-reveal="">
            <video
              src={film}
              poster={video.poster}
              controls
              playsInline
              preload="none"
              aria-label="Video pengantin berjalan di taman"
            >
              <a href={video.src}>Buka video pernikahan</a>
            </video>
            <figcaption>Pengantin berjalan di taman</figcaption>
          </figure>
          <div className="photos">
            {gallery.map(({ alt, src, caption }, index) => (
              <button
                key={src}
                className="photo"
                data-reveal=""
                type="button"
                aria-label={`Perbesar foto ${caption}`}
                aria-haspopup="dialog"
                onClick={() => {
                  setCurrent(index);
                  dialog.current?.showModal();
                }}
              >
                <Image
                  src={src}
                  alt={alt}
                  width={800}
                  height={1200}
                  unoptimized
                />
              </button>
            ))}
          </div>
        </div>
        <details className="credits" data-reveal="">
          <summary>Kredit foto &amp; video</summary>
          <ul>
            <li>
              Seri pasangan pengantin karya Alexander Mass di Pexels.{" "}
              <a
                href="https://www.pexels.com/photo/romantic-outdoor-wedding-in-lush-garden-setting-36723082/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Lihat seri foto
              </a>
            </li>
            <li>
              <a
                href="https://www.pexels.com/photo/white-daisies-in-bloom-on-a-spring-meadow-34210761/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Daisy putih
              </a>{" "}
              dan{" "}
              <a
                href="https://www.pexels.com/photo/field-of-daisies-in-blooming-springtime-37027156/"
                target="_blank"
                rel="noopener noreferrer"
              >
                padang bunga
              </a>
            </li>
            <li>
              <a
                href="https://www.pexels.com/video/a-bride-and-groom-walking-down-the-steps-to-the-garden-25751937/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Video pengantin di taman di Pexels
              </a>
            </li>
          </ul>
        </details>
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-labelledby="spring-photo-caption"
        onClose={() => setCurrent(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <form method="dialog">
          <button className="button outline" aria-label="Tutup galeri">
            <XMarkIcon className="size-5" />
          </button>
        </form>
        {photo && current !== null && (
          <figure>
            <Image
              src={photo.src}
              alt={photo.alt}
              width={800}
              height={1200}
              unoptimized
            />
            <figcaption id="spring-photo-caption">
              {photo.caption} · {current + 1}/{gallery.length}
            </figcaption>
          </figure>
        )}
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
