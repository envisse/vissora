"use client";

import { useEffect, useRef, useState } from "react";

import { useTemplateMediaSource } from "@/src/components/template/template-asset-gate";
import { PlayIcon } from "@/src/components/ui/heroicons";

import type { LirihData } from "../demo";
import { GlowCanvas } from "../GlowCanvas";
import { VisualLayer } from "../Visual";

function Film({ film }: { film: LirihData["film"] }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const src = useTemplateMediaSource(film.src ?? "");

  return (
    <div className="vid" data-playing={playing || undefined}>
      {film.src ? (
        <>
          <video
            ref={video}
            src={src}
            poster={film.poster}
            playsInline
            controls={playing}
            preload="metadata"
            onPause={() => setPlaying(false)}
            onPlay={() => setPlaying(true)}
          />
          <button
            type="button"
            aria-label="Putar video"
            onClick={() => void video.current?.play().catch(() => {})}
          >
            <span>
              <PlayIcon />
            </span>
          </button>
        </>
      ) : (
        <>
          <VisualLayer visual={film.visual} uid="lirih-film" />
          <GlowCanvas />
          <p className="vcap it">Video prewedding tampil di sini</p>
        </>
      )}
    </div>
  );
}

export function GallerySection({
  gallery,
  film,
}: Pick<LirihData, "gallery" | "film">) {
  const track = useRef<HTMLDivElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const last = gallery.length - 1;

  function go(next: number, smooth = true) {
    const element = track.current;
    if (!element) return;
    element.scrollTo({
      left: Math.max(0, Math.min(last, next)) * element.clientWidth,
      behavior: smooth ? "smooth" : "instant",
    });
  }

  function show(next: number) {
    setIndex(next);
    setOpen(true);
    requestAnimationFrame(() => {
      go(next, false);
      close.current?.focus();
    });
  }

  useEffect(() => {
    if (!open) return;
    function key(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "ArrowRight") go(index + 1);
      if (event.key === "ArrowLeft") go(index - 1);
    }
    document.addEventListener("keydown", key);
    return () => document.removeEventListener("keydown", key);
  });

  return (
    <>
      <section
        className="sec tall"
        id="galeri"
        aria-labelledby="lirih-gallery-title"
      >
        <div className="in">
          <p className="kicker rv">Galeri</p>
          <h2 className="h2 rv" id="lirih-gallery-title">
            Momen Kami
          </h2>
          <div className="gal rv">
            <Film film={film} />
            <div className="grid">
              {gallery.map((visual, number) => (
                <button
                  key={number}
                  type="button"
                  className={number % 7 === 0 ? "w" : undefined}
                  aria-label={`Buka foto ${number + 1}`}
                  onClick={() => show(number)}
                >
                  <VisualLayer visual={visual} uid={`lirih-grid-${number}`} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div
        className="lb"
        role="dialog"
        aria-modal="true"
        aria-label="Galeri foto"
        hidden={!open}
      >
        <div
          ref={track}
          className="track"
          onScroll={(event) => {
            const element = event.currentTarget;
            if (element.clientWidth)
              setIndex(Math.round(element.scrollLeft / element.clientWidth));
          }}
        >
          {gallery.map((visual, number) => (
            <VisualLayer
              key={number}
              visual={visual}
              uid={`lirih-lightbox-${number}`}
            />
          ))}
        </div>
        <div className="bar">
          <button
            type="button"
            aria-label="Sebelumnya"
            onClick={() => go(index - 1)}
          >
            ‹
          </button>
          <span className="kicker">
            {index + 1} / {gallery.length}
          </span>
          <button
            type="button"
            aria-label="Berikutnya"
            onClick={() => go(index + 1)}
          >
            ›
          </button>
          <button ref={close} type="button" onClick={() => setOpen(false)}>
            Tutup
          </button>
        </div>
      </div>
    </>
  );
}
