"use client";

import { useState } from "react";

import { Button } from "@/src/components/ui/button";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  StarIcon,
} from "@/src/components/ui/heroicons";
import { cn } from "@/lib/utils";

const reviews = [
  {
    quote:
      "Awalnya kira bakal ribet. Ternyata tinggal pilih tema, isi data, langsung jadi. Hasilnya juga kami banget!",
    initials: "AR",
    names: "Alya & Raka",
    description: "Tim simpel tapi berkesan",
    avatar: "bg-[#e9f1e6] text-[#4d7057]",
  },
  {
    quote:
      "Paling suka bisa kirim undangan pakai nama tamu. Kelihatan lebih personal, nggak perlu edit satu-satu.",
    initials: "NA",
    names: "Nara & Arga",
    description: "Tim serba praktis",
    avatar: "bg-brand-mist text-brand-primary",
  },
  {
    quote:
      "Tema yang kami pilih pas banget dengan suasana acaranya. Orang tua juga gampang buka undangannya dari ponsel.",
    initials: "SB",
    names: "Sekar & Bagas",
    description: "Tim hangat dan sederhana",
    avatar: "bg-[#f5ede2] text-[#785936]",
  },
];

function Stars({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn("inline-flex gap-0.5 text-brand-gold", className)}
    >
      {Array.from({ length: 5 }, (_, index) => (
        <StarIcon key={index} className="size-4" />
      ))}
    </span>
  );
}

export function LandingReviews() {
  const [firstReview, setFirstReview] = useState(0);
  const lastStart = reviews.length - 2;
  const visibleReviews = reviews.slice(firstReview, firstReview + 2);

  return (
    <section
      id="cerita"
      aria-labelledby="cerita-title"
      className="mx-auto grid max-w-7xl scroll-mt-24 gap-9 px-5 py-16 sm:px-8 lg:grid-cols-[1.12fr_1.8fr] lg:px-5 lg:py-20"
    >
      <div>
        <p className="inline-flex rounded-full bg-brand-mist px-6 py-2 text-xs text-brand-primary uppercase">
          Cerita setelah hari H
        </p>
        <h2
          id="cerita-title"
          className="mt-5 text-3xl leading-tight font-normal text-brand-ink sm:text-4xl xl:text-[2.65rem] xl:leading-[1.36]"
        >
          Mereka udah cerita.
          <br />
          Sekarang, giliran kalian.
        </h2>
        <p className="mt-4 max-w-sm leading-relaxed text-brand-muted">
          Sedikit cerita dari pasangan yang menikmati perjalanan menyiapkan hari
          bahagianya.
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-5 sm:gap-9">
          <span className="text-5xl text-brand-ink sm:text-6xl">5.0</span>
          <div className="grid gap-2">
            <Stars className="[&>svg]:size-5" />
            <p className="text-xs text-brand-muted">Contoh tampilan rating</p>
          </div>
        </div>

        <div className="mt-5 flex gap-3" aria-label="Kontrol contoh ulasan">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Ulasan sebelumnya"
            aria-controls="ulasan-vissora"
            disabled={firstReview === 0}
            onClick={() => setFirstReview((index) => Math.max(index - 1, 0))}
            className="rounded-full text-brand-primary hover:bg-brand-mist focus-visible:ring-brand-primary"
          >
            <ArrowLeftIcon className="size-6" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Ulasan berikutnya"
            aria-controls="ulasan-vissora"
            disabled={firstReview === lastStart}
            onClick={() =>
              setFirstReview((index) => Math.min(index + 1, lastStart))
            }
            className="rounded-full text-brand-primary hover:bg-brand-mist focus-visible:ring-brand-primary"
          >
            <ArrowRightIcon className="size-6" />
          </Button>
        </div>
      </div>

      <div
        id="ulasan-vissora"
        aria-live="polite"
        className="grid items-start gap-6 sm:grid-cols-2"
      >
        {visibleReviews.map((review, index) => (
          <figure
            key={`${firstReview}:${review.names}`}
            className={cn(
              "flex min-h-84 flex-col rounded-3xl border border-brand-line bg-white p-6 motion-safe:animate-ui-enter lg:min-h-92 xl:p-7",
              index === 1 && "lg:mt-12",
            )}
          >
            <div className="flex items-start justify-between">
              <Stars />
              <span
                aria-hidden="true"
                className="-mt-2 text-6xl leading-none text-brand-line"
              >
                “
              </span>
            </div>
            <blockquote className="mt-5 flex-1 text-lg leading-relaxed text-brand-copy">
              “{review.quote}”
            </blockquote>
            <figcaption className="mt-7 border-t border-brand-line pt-5">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className={cn(
                    "grid size-11 shrink-0 place-items-center rounded-full text-xs font-bold",
                    review.avatar,
                  )}
                >
                  {review.initials}
                </span>
                <div>
                  <p className="text-sm font-bold text-brand-ink">
                    {review.names}
                  </p>
                  <p className="mt-1 text-xs text-brand-muted">
                    {review.description}
                  </p>
                </div>
              </div>
              <p className="mt-5 text-xs text-brand-muted">Contoh ulasan</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
