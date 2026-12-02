"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { useTemplateMediaSource } from "@/src/components/template/template-asset-gate";
import { Close } from "./InvitationShell";

import type { GapuraData } from "./demo";

export function Gallery({
  gallery,
  video,
}: Pick<GapuraData, "gallery" | "video">) {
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
      <div className="gallery-grid" role="group" aria-label="Foto pernikahan">
        {gallery.map(({ src, alt, width, height }, i) => (
          <button
            key={src}
            className="photo"
            data-fade=""
            type="button"
            aria-label={`Perbesar foto: ${alt}`}
            aria-haspopup="dialog"
            onClick={() => {
              setPosition(i);
              photoDialog.current?.showModal();
            }}
          >
            <Image src={src} alt="" width={width} height={height} unoptimized />
          </button>
        ))}
      </div>
      <div className="gallery-footer">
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
            <i aria-hidden="true" />
            Putar video
          </span>
        </button>
        <button
          type="button"
          className="text-control"
          aria-haspopup="dialog"
          onClick={() => creditsDialog.current?.showModal()}
        >
          Kredit media
        </button>
      </div>
      <dialog
        id="photo-dialog"
        ref={photoDialog}
        className="media-dialog"
        aria-labelledby="photo-title"
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
      >
        <div className="dialog-head">
          <p id="photo-title">{current.alt}</p>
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
        <div className="media-nav">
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
        </div>
      </dialog>
      <dialog
        id="film-dialog"
        ref={filmDialog}
        className="media-dialog"
        aria-labelledby="film-title"
        onClose={() => player.current?.pause()}
      >
        <div className="dialog-head">
          <h2 id="film-title">Video pernikahan</h2>
          <Close label="Tutup video" />
        </div>
        <video
          ref={player}
          id="player"
          src={film}
          poster={video.poster.src}
          playsInline
          controls
          preload="none"
        >
          <a href={video.src}>Buka video</a>
        </video>
      </dialog>
      <dialog
        id="credits-dialog"
        ref={creditsDialog}
        aria-labelledby="credits-title"
      >
        <div className="dialog-head">
          <h2 id="credits-title">Kredit media</h2>
          <Close label="Tutup kredit" />
        </div>
        <ul id="credits">
          <li>
            <a
              href="https://www.pexels.com/photo/traditional-balinese-wedding-couple-portrait-34932592/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Seri foto pasangan · Ricky S, Pexels
            </a>
          </li>
          <li>
            <a
              href="https://www.pexels.com/photo/intricate-vintage-balinese-door-design-32675948/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ukiran medali pintu · Didi Lecatompessy, Pexels
            </a>
          </li>
          <li>
            <a
              href="https://www.pexels.com/photo/ornate-historical-door-5656636/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Pahatan bingkai pintu · Julia Volk, Pexels
            </a>
          </li>
          <li>
            <a
              href="https://www.pexels.com/video/traditional-wedding-couple-in-forest-setting-30935440/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Video pernikahan · Agung Pandit Wiguna, Pexels
            </a>
          </li>
        </ul>
        <p className="note">
          Nama, tanggal, dan tempat acara merupakan data demo.
        </p>{" "}
      </dialog>
    </div>
  );
}
