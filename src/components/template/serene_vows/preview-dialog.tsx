"use client";

import Image from "next/image";
import Link from "next/link";
import { type ReactNode, useId, useRef, useState } from "react";

import { cn } from "@/lib/utils";
import { Button } from "@/src/components/ui/button";
import { ArrowRightIcon, XMarkIcon } from "@/src/components/ui/heroicons";

type PreviewPanel = { label: string; content: ReactNode };

type PreviewDialogProps = {
  name: string;
  thumbnail: string;
  demoHref: string;
  description: string;
  panels: [PreviewPanel, ...PreviewPanel[]];
};

export function PreviewDialog({
  name,
  thumbnail,
  demoHref,
  description,
  panels,
}: PreviewDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const dialogId = useId();
  const [active, setActive] = useState(0);
  const panel = panels[active];

  function openPreview() {
    setActive(0);
    dialog.current?.showModal();
  }

  return (
    <article className="relative rounded-3xl border border-brand-line bg-white p-3 hover:shadow-sm motion-safe:transition-[box-shadow,translate] motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:-translate-y-0.5">
      <div className="relative aspect-11/10 overflow-hidden rounded-xl bg-brand-mist">
        <Image
          src={thumbnail}
          alt={`Foto sampul ${name}`}
          fill
          unoptimized
          sizes="(min-width: 1280px) 380px, (min-width: 640px) 40vw, 90vw"
          className="object-cover"
        />
        <span className="absolute top-3 left-3 rounded-full bg-white px-4 py-1.5 text-xs text-brand-primary uppercase">
          Baru
        </span>
      </div>
      <div className="px-3 pt-3 pb-2">
        <h4 className="text-xl font-bold">{name}</h4>
        <p className="mt-1.5 text-sm text-brand-muted">{description}</p>
        <div className="mt-3 flex items-center justify-between gap-3">
          <Button
            type="button"
            variant="link"
            aria-haspopup="dialog"
            aria-controls={dialogId}
            aria-label={`Lihat tema ${name}`}
            onClick={openPreview}
            className="h-auto rounded-sm p-0 font-semibold text-brand-primary after:absolute after:inset-0 after:z-10 after:rounded-3xl hover:text-brand-primary-hover focus-visible:ring-brand-primary"
          >
            Lihat tema
          </Button>
          <span className="text-xs text-brand-muted">Premium</span>
        </div>
      </div>
      <dialog
        id={dialogId}
        ref={dialog}
        aria-labelledby={`${dialogId}-title`}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-5xl overflow-y-auto overscroll-contain rounded-3xl border border-brand-line bg-white text-brand-ink shadow-2xl backdrop:bg-slate-950/65 motion-safe:open:animate-ui-enter"
      >
        <div className="relative grid md:grid-cols-[3fr_2fr]">
          <Button
            type="button"
            variant="outline"
            size="icon"
            aria-label="Tutup pratinjau tema"
            onClick={() => dialog.current?.close()}
            className="absolute top-3 right-3 z-10 rounded-full border-brand-line bg-white text-brand-ink focus-visible:ring-brand-primary"
          >
            <XMarkIcon aria-hidden="true" className="size-5" />
          </Button>
          <div className="min-w-0 bg-brand-mist p-3 sm:p-6">
            <div
              id={`${dialogId}-panel`}
              aria-label={panel.label}
              role="region"
              className="relative h-64 overflow-hidden rounded-2xl sm:h-80 md:h-88"
            >
              {panel.content}
            </div>
            <div
              className="mt-3 flex flex-wrap gap-2"
              role="group"
              aria-label="Cuplikan undangan"
            >
              {panels.map(({ label }, index) => (
                <Button
                  key={label}
                  type="button"
                  variant="outline"
                  size="sm"
                  aria-pressed={index === active}
                  aria-controls={`${dialogId}-panel`}
                  onClick={() => setActive(index)}
                  className={cn(
                    "rounded-full border-brand-line px-4 focus-visible:ring-brand-primary",
                    index === active &&
                      "border-brand-primary bg-brand-primary text-white hover:border-brand-primary-hover hover:bg-brand-primary-hover hover:text-white",
                  )}
                >
                  {label}
                </Button>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-center p-5 sm:p-8 md:p-9">
            <h2
              id={`${dialogId}-title`}
              className="text-2xl font-bold sm:text-3xl"
            >
              {name}
            </h2>
            <p className="mt-3 leading-relaxed text-brand-muted">
              {description} Tampilkan profil pasangan, jadwal dan hitung mundur
              acara, galeri foto, serta RSVP dan ucapan tamu dalam satu
              undangan.
            </p>
            <Button
              asChild
              className="mt-6 h-12 w-full rounded-full bg-brand-primary px-5 font-semibold text-white hover:bg-brand-primary-hover focus-visible:ring-brand-primary sm:w-fit"
            >
              <Link href={demoHref} prefetch={false}>
                Buka demo
                <ArrowRightIcon aria-hidden="true" className="size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </dialog>
    </article>
  );
}
