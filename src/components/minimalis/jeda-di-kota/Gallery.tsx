"use client";

import Image from "next/image";
import { type MouseEvent, useRef, useState } from "react";

import { useTemplateMediaSource } from "@/src/components/template/template-asset-gate";
import { PlayIcon, XMarkIcon } from "@/src/components/ui/heroicons";

import { ChapterEyebrow } from "./ChapterEyebrow";
import type { JedaData } from "./demo";
import { CloseDialog, closeBackdrop } from "./InvitationShell";

const credits = [
  [
    "https://www.pexels.com/@filipgrobgaard/",
    "Fotografi pernikahan · Filip Rankovic Grobgaard",
  ],
  [
    "https://www.pexels.com/video/a-narrow-road-made-of-cobblestones-7317624/",
    "Video sampul · MART PRODUCTION",
  ],
  [
    "https://www.pexels.com/video/tracking-shot-of-walls-of-buildings-11931975/",
    "Video hitung mundur · Kmeel.com Videos",
  ],
  [
    "https://www.pexels.com/video/a-bride-and-groom-walking-down-the-street-at-night-27101217/",
    "Video galeri · Alexander Mass",
  ],
  [
    "https://bimasislam.kemenag.go.id/al-quran/ar-rum",
    "Rujukan QS. Ar-Rum 30:21 · Kementerian Agama RI",
  ],
] as const;

function ModalClose({ label }: { label: string }) {
  return (
    <form method="dialog">
      <button className="close-button modal-close" aria-label={label}>
        <XMarkIcon className="size-5" />
      </button>
    </form>
  );
}

export function Gallery({ gallery, film }: Pick<JedaData, "gallery" | "film">) {
  const photo = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [index, setIndex] = useState(0);
  const current = gallery[index];
  const filmSource = useTemplateMediaSource(film.src);

  function move(direction: number) {
    setIndex((value) => (value + direction + gallery.length) % gallery.length);
  }

  function openFilm(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    video.current?.showModal();
    void player.current?.play().catch(() => {});
  }

  return (
    <div className="contained gallery-layout">
      <div className="section-heading gallery-head" data-fade="">
        <ChapterEyebrow id="galeri" label="Galeri" />
        <h2 id="gallery-title">Galeri &amp; video</h2>
      </div>
      <div className="gallery-grid bento">
        {gallery.map(({ full, ...thumbnail }, i) => (
          <a
            key={thumbnail.src}
            className="gallery-shot"
            href={full}
            aria-label={`Perbesar foto: ${thumbnail.alt}`}
            aria-haspopup="dialog"
            data-fade=""
            onClick={(event) => {
              event.preventDefault();
              setIndex(i);
              photo.current?.showModal();
            }}
          >
            <Image {...thumbnail} unoptimized />
          </a>
        ))}
      </div>
      <a
        className="film-card"
        href={film.src}
        aria-haspopup="dialog"
        onClick={openFilm}
        data-fade=""
      >
        <Image
          className="film-poster"
          src={film.poster}
          alt=""
          width={720}
          height={1280}
          unoptimized
        />
        <span className="film-play" aria-hidden="true">
          <PlayIcon className="size-5" />
        </span>
        <span className="film-text">
          <span className="eyebrow">Film pernikahan</span>
          <strong>Putar cuplikan</strong>
          <small>Kenangan singkat hari kami</small>
        </span>
      </a>

      <dialog
        ref={photo}
        className="media-dialog"
        aria-labelledby="photo-caption"
        onClick={closeBackdrop}
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }}
      >
        <ModalClose label="Tutup foto" />
        <figure>
          <Image
            src={current.full}
            alt={current.alt}
            width={current.width}
            height={current.height}
            unoptimized
          />
          <figcaption id="photo-caption">
            {index + 1} / {gallery.length} · {current.alt}
          </figcaption>
        </figure>
        <div className="photo-nav">
          <button type="button" onClick={() => move(-1)}>
            Sebelumnya
          </button>
          <button type="button" onClick={() => move(1)}>
            Berikutnya
          </button>
        </div>
      </dialog>
      <dialog
        ref={video}
        className="media-dialog"
        aria-label="Cuplikan pernikahan"
        onClick={closeBackdrop}
        onClose={() => player.current?.pause()}
      >
        <ModalClose label="Tutup video" />
        <video
          ref={player}
          controls
          playsInline
          src={filmSource}
          poster={film.poster}
          preload="none"
          aria-label="Cuplikan pernikahan"
        />
      </dialog>
    </div>
  );
}

export function MediaCredits() {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        className="text-link credit-link"
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        Kredit media
      </button>
      <dialog
        ref={dialog}
        className="menu-dialog"
        aria-labelledby="jeda-credits-title"
        onClick={closeBackdrop}
      >
        <div className="dialog-top">
          <h2 id="jeda-credits-title">Kredit media</h2>
          <CloseDialog label="Tutup kredit media" />
        </div>
        <p>Foto dan video stok untuk contoh undangan.</p>
        <ul className="media-credits">
          {credits.map(([href, name]) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noopener noreferrer">
                {name}
              </a>
            </li>
          ))}
        </ul>
        <p>
          <a
            className="text-link"
            href="https://www.pexels.com/license/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Lisensi Pexels
          </a>
        </p>
      </dialog>
    </>
  );
}
