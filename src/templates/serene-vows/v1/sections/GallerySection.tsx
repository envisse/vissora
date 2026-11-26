"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import { Button } from "@/src/components/ui/button";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  XMarkIcon,
} from "@/src/components/ui/heroicons";
import type { InvitationPhoto } from "@/src/features/invitations/types";

import { Reveal } from "./Reveal";

const galleryControl =
  "absolute z-10 rounded-full text-stone-200 hover:bg-white/15 hover:text-white";

export function GallerySection({
  photos,
}: {
  photos: readonly InvitationPhoto[];
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const photo = index === null ? null : photos[index];

  function go(offset: number) {
    setIndex((current) =>
      current === null
        ? null
        : (current + offset + photos.length) % photos.length,
    );
  }

  if (!photos.length) return null;

  return (
    <section
      aria-label="Galeri foto"
      className="flex justify-center px-4 py-20"
    >
      <div className="grid grid-cols-2 gap-4">
        {photos.map((photo, position) => (
          <Reveal key={photo.src}>
            <button
              type="button"
              aria-haspopup="dialog"
              aria-label={photo.alt}
              className="relative block h-48 w-36 max-w-[calc(50vw-1.5rem)] cursor-pointer overflow-hidden rounded-lg shadow-lg outline-offset-4 hover:brightness-75 focus-visible:outline-2 focus-visible:outline-yellow-900 motion-safe:transition-[filter] motion-safe:duration-200 sm:h-60 sm:w-44"
              onClick={() => {
                setIndex(position);
                dialog.current?.showModal();
              }}
            >
              <Image
                src={photo.src}
                alt=""
                fill
                unoptimized
                sizes="(min-width: 640px) 176px, 144px"
                className="object-cover"
              />
            </button>
          </Reveal>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="Foto galeri"
        onClose={() => setIndex(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            go(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-black/70 text-stone-200 backdrop:bg-black/25"
      >
        <div className="relative flex h-full flex-col">
          <p className="p-4 text-xs sm:text-sm" aria-live="polite">
            {index !== null && `${index + 1} / ${photos.length}`}
          </p>
          <Button
            variant="ghost"
            type="button"
            size="icon"
            aria-label="Tutup foto"
            onClick={() => dialog.current?.close()}
            className={`${galleryControl} top-1 right-1`}
          >
            <XMarkIcon className="size-6" />
          </Button>
          {photo && (
            <div className="relative flex-1">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                unoptimized
                sizes="100vw"
                className="object-contain"
              />
            </div>
          )}
          {photos.length > 1 && (
            <>
              <Button
                variant="ghost"
                type="button"
                size="icon"
                aria-label="Foto sebelumnya"
                onClick={() => go(-1)}
                className={`${galleryControl} top-1/2 left-2 bg-black/40`}
              >
                <ArrowLeftIcon className="size-6" />
              </Button>
              <Button
                variant="ghost"
                type="button"
                size="icon"
                aria-label="Foto berikutnya"
                onClick={() => go(1)}
                className={`${galleryControl} top-1/2 right-2 bg-black/40`}
              >
                <ArrowRightIcon className="size-6" />
              </Button>
            </>
          )}
        </div>
      </dialog>
    </section>
  );
}
