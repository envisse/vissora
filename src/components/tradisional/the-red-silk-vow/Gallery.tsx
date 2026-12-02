"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { useTemplateMediaSource } from "@/src/components/template/template-asset-gate";
import { XMarkIcon } from "@/src/components/ui/heroicons";

import type { SilkData } from "./demo";

function Close({ label }: { label: string }) {
  return (
    <form method="dialog">
      <button className="dialog-close" aria-label={label}>
        <XMarkIcon className="size-5" />
      </button>
    </form>
  );
}

export function Gallery({
  gallery,
  video,
}: Pick<SilkData, "gallery" | "video">) {
  const photoDialog = useRef<HTMLDialogElement>(null);
  const filmDialog = useRef<HTMLDialogElement>(null);
  const creditsDialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [position, setPosition] = useState(0);
  const current = gallery[position];
  const film = useTemplateMediaSource(video.src);

  function move(step: number) {
    setPosition((value) => (value + step + gallery.length) % gallery.length);
  }

  return (
    <div className="wrap gallery-wrap reveal">
      <h2 id="gallery-title">Galeri</h2>
      <div className="gallery-menu">
        <div className="contact-sheet">
          {gallery.map(({ src, alt, width, height }, i) => (
            <button
              key={src}
              className="gallery-photo"
              data-fade=""
              type="button"
              aria-label={`Perbesar foto: ${alt}`}
              aria-haspopup="dialog"
              onClick={() => {
                setPosition(i);
                photoDialog.current?.showModal();
              }}
            >
              <Image
                src={src}
                alt=""
                width={width}
                height={height}
                unoptimized
              />
            </button>
          ))}
        </div>
        <button
          type="button"
          className="film"
          data-fade=""
          aria-haspopup="dialog"
          onClick={() => {
            filmDialog.current?.showModal();
            void player.current?.play().catch(() => {});
          }}
        >
          <Image {...video.poster} unoptimized />
          <span>
            Putar video
            <span aria-hidden="true" className="play-symbol" />
          </span>
        </button>
      </div>
      <button
        type="button"
        className="quiet text-link"
        aria-haspopup="dialog"
        onClick={() => creditsDialog.current?.showModal()}
      >
        Kredit foto dan video
      </button>
      <dialog
        ref={photoDialog}
        className="media-dialog"
        aria-labelledby="photo-caption"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <div className="dialog-head">
          <p id="photo-caption">{current.alt}</p>
          <Close label="Tutup foto" />
        </div>
        <Image
          id="large-photo"
          src={current.full ?? current.src}
          alt={current.alt}
          width={current.width}
          height={current.height}
          unoptimized
        />
        <div className="media-actions">
          <button
            type="button"
            className="button slim"
            onClick={() => move(-1)}
          >
            Sebelumnya
          </button>
          <button type="button" className="button slim" onClick={() => move(1)}>
            Berikutnya
          </button>
        </div>
      </dialog>
      <dialog
        ref={filmDialog}
        className="media-dialog"
        aria-labelledby="film-title"
        onClose={() => player.current?.pause()}
      >
        <div className="dialog-head">
          <h2 id="film-title">Video nuansa Tionghoa</h2>
          <Close label="Tutup video" />
        </div>
        <video
          ref={player}
          id="film-player"
          src={film}
          poster={video.poster.src}
          playsInline
          controls
          preload="none"
        >
          <a href={video.src}>Buka video</a>
        </video>
      </dialog>
      <dialog ref={creditsDialog} aria-labelledby="credits-title">
        <div className="dialog-head">
          <h2 id="credits-title">Kredit media</h2>
          <Close label="Tutup kredit" />
        </div>
        <ul className="credits-list">
          <li>
            <a
              className="underline"
              href="https://www.pexels.com/photo/elegant-traditional-chinese-wedding-portrait-34521967/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Foto pernikahan adat Tionghoa · vdre, Pexels
            </a>
          </li>
          <li>
            <a
              className="underline"
              href="https://www.pexels.com/video/couple-wearing-traditional-chinese-clothing-7596092/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Video busana Tionghoa · cottonbro studio, Pexels
            </a>
          </li>
        </ul>
      </dialog>
    </div>
  );
}
