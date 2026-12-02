"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";

import { cn, formatRupiah } from "@/lib/utils";
import { Button } from "@/src/components/ui/button";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  ComputerDesktopIcon,
  DevicePhoneMobileIcon,
  XMarkIcon,
} from "@/src/components/ui/heroicons";
import {
  templatePriceClasses,
  type TemplatePrice,
} from "@/src/templates/pricing";

import type { PreviewSlide } from "./preview-slides";

type PreviewDialogProps = {
  name: string;
  thumbnail: string;
  price: TemplatePrice;
  slug: string;
  description: string;
  details: string;
  styleLabel: string;
  features: { label: string; description: string }[];
  colors: { name: string; color: string; isDefault?: boolean }[];
  badge?: string;
  slides: [PreviewSlide, ...PreviewSlide[]];
};

const slideIntervalMs = 2_000;

export function PreviewDialog({
  name,
  thumbnail,
  price,
  slug,
  description,
  details,
  styleLabel,
  features,
  colors,
  badge,
  slides,
}: PreviewDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const dialogId = useId();
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [playing, setPlaying] = useState(true);
  const slideCount = slides.length;
  const hasCarousel = slideCount > 1;
  const slide = slides[active];
  const formattedPrice = formatRupiah(price);
  const priceClass = templatePriceClasses[price];

  useEffect(() => {
    if (!open || !playing || !hasCarousel) return;

    const timer = window.setTimeout(() => {
      setActive((index) => (index + 1) % slideCount);
    }, slideIntervalMs);

    return () => window.clearTimeout(timer);
  }, [active, hasCarousel, open, playing, slideCount]);

  function openPreview() {
    setActive(0);
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setOpen(true);
    dialog.current?.showModal();
  }

  function moveSlide(direction: number) {
    setActive((index) => (index + direction + slideCount) % slideCount);
  }

  return (
    <article className="relative flex flex-col rounded-2xl border border-brand-line bg-white p-2 hover:shadow-sm motion-safe:transition-[box-shadow,translate] motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:-translate-y-0.5">
      <div className="relative aspect-11/10 overflow-hidden rounded-xl bg-brand-mist">
        <Image
          src={thumbnail}
          alt={`Sampul ${name}`}
          fill
          unoptimized
          sizes="(min-width: 1280px) 280px, (min-width: 1024px) 25vw, (min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
        {badge && (
          <span className="absolute top-2 left-2 rounded-full bg-white px-2.5 py-1 text-xs text-brand-primary uppercase">
            {badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col px-2 pt-2 pb-1">
        <h4 className="text-base font-bold">{name}</h4>
        <p className="mt-1 text-sm text-brand-muted">{description}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1 pt-2">
          <p className="font-bold whitespace-nowrap text-brand-ink">
            {formattedPrice}
          </p>
          <p className="text-xs text-brand-muted">{priceClass}</p>
        </div>
      </div>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-controls={dialogId}
        aria-label={`Pratinjau ${name}`}
        onClick={openPreview}
        className="absolute inset-0 z-10 cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
      />
      <dialog
        id={dialogId}
        ref={dialog}
        aria-labelledby={`${dialogId}-title`}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="fixed inset-0 m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-7xl overflow-y-auto overscroll-contain rounded-3xl border border-brand-line bg-white text-brand-ink shadow-2xl backdrop:bg-slate-950/65 motion-safe:open:animate-ui-enter sm:max-h-[calc(100dvh-2rem)] sm:w-[calc(100%-2rem)]"
      >
        <header className="sticky top-0 z-20 flex items-center justify-between border-b border-brand-line bg-white px-4 py-1.5 sm:px-8">
          <p className="text-base font-bold">Detail template</p>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Tutup detail template"
            onClick={() => dialog.current?.close()}
            className="h-8 w-10 rounded-xl bg-brand-mist text-brand-ink focus-visible:ring-brand-primary"
          >
            <XMarkIcon className="size-5" />
          </Button>
        </header>
        <div className="grid lg:min-h-[min(44rem,calc(100dvh-5rem))] lg:grid-cols-[minmax(0,4fr)_minmax(0,3fr)]">
          <section
            aria-label={`Cuplikan ${name}`}
            aria-roledescription="karusel"
            className="min-w-0 bg-brand-mist/70 p-4 sm:p-8 lg:border-r lg:border-brand-line"
          >
            {open && (
              <>
                <div className="relative overflow-hidden rounded-2xl bg-white">
                  <div
                    id={`${dialogId}-slides`}
                    className="flex motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-in-out"
                    style={{ transform: `translateX(-${active * 100}%)` }}
                  >
                    {slides.map(({ label, image, alt }, index) => (
                      <figure
                        key={image}
                        aria-label={label}
                        aria-hidden={index !== active}
                        className="relative aspect-1440/779 w-full shrink-0"
                      >
                        <Image
                          src={image}
                          alt={alt}
                          fill
                          unoptimized
                          loading="eager"
                          sizes="(min-width: 1280px) 665px, (min-width: 1024px) 57vw, 95vw"
                          className="object-cover"
                        />
                      </figure>
                    ))}
                  </div>
                  {hasCarousel && (
                    <>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        aria-label="Cuplikan sebelumnya"
                        aria-controls={`${dialogId}-slides`}
                        onClick={() => moveSlide(-1)}
                        className="absolute top-1/2 left-2 -mt-4.5 size-9 rounded-full border-transparent bg-white/95 sm:-mt-5 sm:size-10"
                      >
                        <ArrowLeftIcon className="size-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon"
                        aria-label="Cuplikan berikutnya"
                        aria-controls={`${dialogId}-slides`}
                        onClick={() => moveSlide(1)}
                        className="absolute top-1/2 right-2 -mt-4.5 size-9 rounded-full border-transparent bg-white/95 sm:-mt-5 sm:size-10"
                      >
                        <ArrowRightIcon className="size-4" />
                      </Button>
                    </>
                  )}
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-bold text-brand-ink">
                    {slide.label}
                  </p>
                </div>
                {hasCarousel && (
                  <div
                    className="mt-3 grid auto-cols-fr grid-flow-col gap-2 sm:gap-3"
                    role="group"
                    aria-label="Pilih cuplikan"
                  >
                    {slides.map(({ label, image }, index) => (
                      <button
                        key={label}
                        type="button"
                        aria-pressed={index === active}
                        aria-controls={`${dialogId}-slides`}
                        onClick={() => setActive(index)}
                        className={cn(
                          "group grid min-w-0 cursor-pointer gap-1.5 rounded-xl text-center text-xs text-brand-muted outline-offset-2 hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-brand-primary sm:text-sm",
                          index === active &&
                            "font-semibold text-brand-primary",
                        )}
                      >
                        <span
                          className={cn(
                            "relative block aspect-1440/779 overflow-hidden rounded-xl border border-brand-line bg-white ring-inset group-hover:border-brand-primary",
                            index === active &&
                              "border-brand-primary ring-2 ring-brand-primary",
                          )}
                        >
                          <Image
                            src={image}
                            alt=""
                            fill
                            unoptimized
                            sizes="180px"
                            className="object-cover p-0.5"
                          />
                        </span>
                        <span>{label}</span>
                      </button>
                    ))}
                  </div>
                )}
                <p className="mt-6 flex items-center gap-2 border-t border-brand-line pt-4 text-sm text-brand-muted">
                  <ComputerDesktopIcon className="size-4 shrink-0 text-brand-primary" />
                  Pilih thumbnail untuk melihat bagian undangan lainnya.
                </p>
              </>
            )}
          </section>
          <div className="min-w-0 p-4 sm:p-8">
            <span className="inline-flex rounded-full bg-brand-mist px-4 py-1.5 text-xs font-bold text-brand-primary uppercase">
              {styleLabel}
            </span>
            <h2
              id={`${dialogId}-title`}
              className="mt-2 text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl"
            >
              {name}
            </h2>
            <p className="mt-2 leading-relaxed text-brand-muted sm:text-lg">
              {details}
            </p>
            <p className="mt-3 flex flex-wrap items-baseline gap-x-2 text-sm text-brand-muted">
              <strong className="text-2xl font-bold text-brand-ink">
                {formattedPrice}
              </strong>
              <span>{priceClass} · per undangan</span>
            </p>
            <p className="mt-4 flex items-center gap-1.5 text-sm text-brand-muted">
              <ComputerDesktopIcon className="size-4 text-brand-primary" />
              <DevicePhoneMobileIcon className="size-4 text-brand-primary" />
              <span>Tampilan desktop &amp; HP</span>
            </p>
            <div className="mt-4 border-t border-brand-line pt-4">
              <h3 className="text-base font-bold sm:text-lg">
                Isi undangannya
              </h3>
              <ul className="mt-4 grid gap-x-4 gap-y-4 sm:grid-cols-2">
                {features.map(({ label, description }) => (
                  <li key={label} className="flex gap-2">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-mist text-brand-primary">
                      <CheckIcon className="size-3.5" />
                    </span>
                    <div>
                      <p className="text-sm font-bold">{label}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-brand-muted">
                        {description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-5 rounded-xl bg-brand-mist p-3.5">
              <h3 className="text-sm font-bold">Bisa kamu sesuaikan</h3>
              <p className="mt-1 text-xs leading-relaxed text-brand-muted sm:text-sm">
                Nama mempelai, foto, teks, jadwal, dan lokasi acara.
              </p>
            </div>
            <div className="mt-3">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                <h3 className="text-sm font-bold">Pilihan warna tema</h3>
                <p className="text-xs text-brand-muted">
                  {colors.length > 1 ? "Bisa diganti di demo" : "Palet bawaan"}
                </p>
              </div>
              <ul className="mt-2 flex flex-wrap gap-2">
                {colors.map(({ name, color, isDefault }) => (
                  <li
                    key={name}
                    className={cn(
                      "flex min-h-9 flex-1 basis-24 items-center gap-2 rounded-lg border border-brand-line px-2.5 py-1.5 text-xs",
                      isDefault &&
                        "border-brand-primary bg-brand-mist font-semibold",
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className="size-4 shrink-0 rounded-full border border-brand-ink/20"
                      style={{ backgroundColor: color }}
                    />
                    <span>{name}</span>
                    {isDefault && (
                      <>
                        <span className="sr-only">Warna bawaan</span>
                        <CheckIcon className="ml-auto size-3.5 shrink-0 text-brand-primary" />
                      </>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-4 border-t border-brand-line pt-4">
              <div className="grid gap-2 sm:grid-cols-[2fr_3fr]">
                <Button
                  asChild
                  variant="outline"
                  className="h-11 rounded-xl border-auth-line bg-white text-auth-accent hover:bg-auth-line/30 hover:text-auth-accent focus-visible:ring-auth-accent"
                >
                  <Link href={`/templates/${slug}`} prefetch={false}>
                    Buka demo
                  </Link>
                </Button>
                <Button
                  asChild
                  className="h-11 rounded-xl bg-auth-accent font-semibold text-white hover:bg-auth-accent/90 focus-visible:ring-auth-accent"
                >
                  <Link
                    href={`/checkout/${slug}`}
                    prefetch={false}
                    onClick={() => dialog.current?.close()}
                  >
                    Pilih template ini
                    <ArrowRightIcon className="size-4 shrink-0" />
                  </Link>
                </Button>
              </div>
              <p className="mt-2 text-xs text-brand-muted">
                Lanjutkan ke detail pesanan.
              </p>
            </div>
          </div>
        </div>
      </dialog>
    </article>
  );
}
