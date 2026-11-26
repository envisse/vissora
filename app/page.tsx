import { getAccountProfile } from "@/lib/auth/account";
import type { Metadata } from "next";
import Link from "next/link";

import { AppBar } from "@/src/components/layout/app-bar";
import { BottomBar } from "@/src/components/layout/bottom-bar";
import { Button } from "@/src/components/ui/button";
import { CheckIcon, HeartIcon, XMarkIcon } from "@/src/components/ui/heroicons";
import { SereneVowsPreviewCard } from "@/src/components/template/serene_vows/preview-card";
import { cn } from "@/lib/utils";

import styles from "./landing.module.css";
import { LandingReviews } from "./landing-reviews";

export const metadata: Metadata = {
  title: "Vissora | Undangan Nikah Digital",
  description:
    "Pilih tema, isi cerita kalian, dan bagikan undangan nikah digital dalam satu link.",
};

const pageWidth = "mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-5";
const badgeStyle =
  "inline-flex rounded-full px-6 py-2 text-xs text-brand-primary uppercase";
const primaryButton =
  "h-13 rounded-full bg-brand-primary px-7 text-sm font-semibold text-white hover:bg-brand-primary-hover focus-visible:ring-brand-primary sm:text-base";
const outlineButton =
  "h-13 rounded-full border-brand-line bg-white px-7 text-sm font-semibold text-brand-ink hover:bg-brand-mist hover:text-brand-primary focus-visible:ring-brand-primary sm:text-base";

const packages = [
  {
    name: "Simpel",
    description: "Yang penting kabar bahagianya sampai.",
    price: "Rp199.000",
    features: [
      "Pilihan tema basic",
      "Info acara & petunjuk lokasi",
      "Galeri sampai 8 foto",
      "Nama tamu di undangan",
      "RSVP & ucapan tamu",
    ],
  },
  {
    name: "Berkenang",
    description: "Biar cerita kalian terasa lebih dekat.",
    price: "Rp349.000",
    featured: true,
    features: [
      "Semua fitur paket Simpel",
      "Akses semua tema premium",
      "Galeri sampai 20 foto",
      "Musik & cerita perjalanan kalian",
      "Amplop digital & kelola tamu",
    ],
  },
  {
    name: "Istimewa",
    description: "Sentuhan ekstra untuk momen spesial.",
    price: "Rp499.000",
    features: [
      "Semua fitur paket Berkenang",
      "Galeri sampai 40 foto + video",
      "Ganti tema sebelum dibagikan",
      "Bantuan pengisian undangan",
      "Prioritas bantuan tim Vissora",
    ],
  },
];

type Theme = {
  id: string;
  name: string;
  couple: string;
  description: string;
  tone: "cloud" | "ivory" | "olive" | "rose" | "sand" | "sea";
  motif: "clouds" | "frame" | "sprigs" | "oval";
  tier: "Basic" | "Premium";
  badge?: string;
};

const oliveGarden: Theme = {
  id: "olive-garden",
  name: "Olive Garden",
  couple: "Alya & Raka",
  description: "Nuansa hijau yang hangat dan tenang.",
  tone: "olive",
  motif: "sprigs",
  tier: "Premium",
};

const themeGroups: { label: string; items: (Theme | "serene-vows")[] }[] = [
  {
    label: "Minimalis & modern",
    items: [
      "serene-vows",
      {
        id: "ivory-letter",
        name: "Ivory Letter",
        couple: "Keira & Dimas",
        description: "Sederhana, tapi tetap terasa istimewa.",
        tone: "ivory",
        motif: "frame",
        tier: "Basic",
      },
    ],
  },
  {
    label: "Floral & natural",
    items: [
      oliveGarden,
      {
        id: "blooming-love",
        name: "Blooming Love",
        couple: "Cinta & Bima",
        description: "Bunga kecil, bahagia yang besar.",
        tone: "rose",
        motif: "sprigs",
        tier: "Premium",
      },
    ],
  },
  {
    label: "Tradisional",
    items: [
      {
        id: "javanese-soul",
        name: "Javanese Soul",
        couple: "Sekar & Bagas",
        description: "Hangatnya tradisi dalam satu undangan.",
        tone: "sand",
        motif: "oval",
        tier: "Premium",
      },
      {
        id: "sagara",
        name: "Sagara",
        couple: "Laras & Aditya",
        description: "Sentuhan nusantara yang berkarakter.",
        tone: "sea",
        motif: "oval",
        tier: "Premium",
      },
    ],
  },
];

function Cloud({ className }: { className: string }) {
  return <span aria-hidden="true" className={cn(styles.cloud, className)} />;
}

function InvitationCover({
  theme,
  featured = false,
}: {
  theme: Theme;
  featured?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(styles.cover, featured && styles.featuredCover)}
      data-tone={theme.tone}
      data-motif={theme.motif}
    >
      {theme.motif === "clouds" && (
        <>
          <Cloud className="top-23 -left-3 w-2/5 text-white/75" />
          <Cloud className="right-5 bottom-23 w-2/5 text-white/80" />
        </>
      )}
      {theme.motif === "sprigs" && (
        <>
          <span className={styles.sprig} />
          <span className={cn(styles.sprig, styles.sprigRight)} />
        </>
      )}

      <span className={styles.coverMark}>
        {featured ? "We are getting married" : "The wedding of"}
      </span>
      <div className={styles.landscape}>
        <span className={styles.hill} />
        <span className={styles.foregroundHill} />
      </div>
      <span className={styles.coverNames}>{theme.couple}</span>
      {featured && (
        <span className={styles.coverMark}>Dua hati, satu cerita</span>
      )}
      <span className={styles.coverMark}>
        {featured ? "21 · 02 · 2027" : "21 Februari 2027"}
      </span>
      {featured && <span className={styles.mockupAction}>Buka undangan</span>}
    </div>
  );
}

export default async function Home() {
  const profile = await getAccountProfile();
  return (
    <div
      lang="id"
      data-landing-page
      className="min-h-svh bg-brand-page font-sans text-brand-ink"
    >
      <AppBar profile={profile} />

      <main>
        <section
          className={cn(
            styles.hero,
            "relative isolate flex flex-col justify-center overflow-hidden pt-28 pb-16 lg:min-h-220 lg:pt-32 lg:pb-28",
          )}
          aria-labelledby="hero-title"
        >
          <Cloud className="top-55 -left-32 w-82 text-white/45" />
          <Cloud className="top-38 -right-32 w-96 text-white/55" />
          <Cloud className="top-25 left-[37%] hidden w-36 text-white/30 lg:block" />
          <Cloud className="bottom-16 -left-24 w-md text-white/77" />
          <Cloud className="-right-24 bottom-10 w-108 text-white/80" />
          <Cloud className="bottom-22 left-[45%] hidden w-40 text-white/80 lg:block" />
          <div aria-hidden="true" className={styles.wave} />

          <div
            className={cn(
              pageWidth,
              "relative grid items-center gap-10 lg:grid-cols-[1.04fr_1fr] lg:gap-5",
            )}
          >
            <div className="relative z-10 motion-safe:animate-ui-enter">
              <p className={cn(badgeStyle, "bg-white/75 sm:px-10")}>
                Untuk hari paling berarti
              </p>
              <h1
                id="hero-title"
                className="mt-5 text-4xl leading-[1.14] font-normal tracking-tight text-brand-ink sm:text-6xl lg:text-[clamp(3.5rem,4.75vw,4.5rem)]"
              >
                Kabar bahagiamu,
                <br className="hidden sm:block" /> berawal dari sini.
              </h1>
              <div
                aria-hidden="true"
                className="mt-1 h-4 w-2/3 max-w-84 rounded-[50%] border-t-4 border-sky-700/30"
              />
              <p className="mt-4 max-w-md text-lg leading-relaxed text-brand-copy lg:text-xl">
                Bikin undangan nikah yang kamu banget.
                <br className="hidden sm:block" /> Pilih tema, isi cerita
                kalian, lalu bagikan.
                <br className="hidden sm:block" /> Simpel, cantik, dan nggak
                bikin pusing.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 lg:mt-9">
                <Button asChild className={cn(primaryButton, "sm:px-10")}>
                  <Link href="#tema">Cari tema favorit</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className={cn(outlineButton, "sm:px-9")}
                >
                  <Link href="#kenalan">Kenalan dulu</Link>
                </Button>
              </div>
              <p className="mt-5 flex items-center gap-2 text-sm text-brand-copy lg:mt-6">
                <HeartIcon className="size-3.5 shrink-0" />
                Dibuat pakai hati. Dibagikan dengan bahagia.
              </p>
            </div>

            <div
              aria-hidden="true"
              className={cn(
                styles.heroArt,
                "mx-auto motion-safe:animate-ui-enter",
              )}
            >
              <div className={cn(styles.mockup, styles.mockupBack)}>
                <Cloud className="top-15 -left-4 w-1/2 text-white/70" />
                <Cloud className="right-0 bottom-[28%] w-3/5 text-white/80" />
                <span className="relative text-[clamp(.35rem,1.6cqw,.65rem)] uppercase">
                  The wedding of
                </span>
                <span className={styles.mockupNames}>
                  Nara
                  <br />
                  &amp;
                  <br />
                  Arga
                </span>
                <span className="relative text-[clamp(.35rem,1.5cqw,.65rem)] uppercase">
                  21 Februari 2027
                </span>
                <span className="relative rounded-full bg-white/80 px-[17%] py-[5%] text-[clamp(.4rem,1.65cqw,.65rem)]">
                  Buka undangan
                </span>
              </div>
              <div className={cn(styles.mockup, styles.mockupFront)}>
                <InvitationCover theme={oliveGarden} featured />
              </div>
              <div className="absolute right-0 bottom-[1%] z-20 flex items-center gap-2 rounded-2xl bg-white px-3 py-2.5 sm:right-[1%] sm:gap-3 sm:px-4 sm:py-3">
                <span className="grid size-8 place-items-center rounded-full bg-[#e3f2e7] text-[#377b57] sm:size-10">
                  <CheckIcon className="size-4" />
                </span>
                <div>
                  <p className="text-[.65rem] font-bold sm:text-xs">
                    Undangan siap dibagikan!
                  </p>
                  <p className="mt-0.5 text-[.58rem] text-brand-muted sm:text-[.65rem]">
                    Tinggal kirim link-nya, deh.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="relative mt-9 px-5 text-center text-xs text-brand-muted uppercase lg:absolute lg:inset-x-0 lg:bottom-6 lg:mt-0">
            Dari cerita kalian, jadi undangan yang berkesan
          </p>
        </section>

        <div className={cn(pageWidth, "py-14 lg:pt-20 lg:pb-16")}>
          <section
            id="kenalan"
            className="grid scroll-mt-24 gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:gap-10"
            aria-labelledby="kenalan-title"
          >
            <div>
              <p className={cn(badgeStyle, "bg-brand-mist")}>
                Hai, kami Vissora
              </p>
              <h2
                id="kenalan-title"
                className="mt-4 text-3xl leading-tight font-normal sm:text-4xl xl:text-[3rem]"
              >
                Kalian siap bahagia.
                <br />
                Undangannya? Biar kami bantu.
              </h2>
            </div>
            <div className="max-w-md text-base leading-relaxed text-brand-muted lg:text-lg">
              <p>
                Vissora bantu kamu bikin undangan nikah digital tanpa harus jago
                desain. Cukup pilih tema, isi info acara, tambah foto, lalu
                bagikan link-nya.
              </p>
              <p className="mt-4 text-base text-brand-primary">
                Kamu urus momen bahagianya, kami urus tampilannya.
              </p>
            </div>
          </section>

          <section
            id="harga"
            className="mt-12 scroll-mt-24 lg:mt-14"
            aria-labelledby="harga-title"
          >
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2
                  id="harga-title"
                  className="text-2xl font-bold lg:text-[1.7rem]"
                >
                  Pilih yang pas buat hari kalian
                </h2>
                <p className="mt-1.5 text-brand-muted">
                  Sekali bayar, siap sebar. Tinggal sesuaikan dengan
                  kebutuhanmu.
                </p>
              </div>
              <p className={cn(badgeStyle, "bg-brand-mist text-brand-muted")}>
                Contoh harga paket
              </p>
            </div>

            <div className="mt-7 grid gap-5 md:grid-cols-3 lg:mt-10 lg:gap-7">
              {packages.map((offer) => (
                <article
                  key={offer.name}
                  className={cn(
                    "flex flex-col rounded-3xl border p-5 hover:shadow-sm motion-safe:transition-[box-shadow,translate] motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:-translate-y-0.5 xl:p-7",
                    offer.featured
                      ? "border-brand-primary/55 bg-brand-mist"
                      : "border-brand-line bg-white",
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-2">
                    <h3 className="text-2xl font-bold">{offer.name}</h3>
                    {offer.featured && (
                      <span className="rounded-full bg-brand-primary px-3 py-2 text-[.65rem] text-white uppercase">
                        Rekomendasi Vissora
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-brand-muted">
                    {offer.description}
                  </p>
                  <div className="mt-7">
                    <p className="text-sm text-brand-muted">Mulai dari</p>
                    <p className="mt-0.5 text-4xl font-bold tracking-tight">
                      {offer.price}
                    </p>
                    <p className="mt-2 text-xs text-brand-muted">
                      sekali bayar / undangan
                    </p>
                  </div>
                  <ul className="my-4 grid flex-1 content-start gap-2 border-t border-brand-line pt-4 text-sm text-brand-copy">
                    {offer.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <CheckIcon className="mt-0.5 size-4 shrink-0 text-brand-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button
                    asChild
                    variant={offer.featured ? "default" : "outline"}
                    className={offer.featured ? primaryButton : outlineButton}
                  >
                    <Link href="/signup">Pilih {offer.name}</Link>
                  </Button>
                </article>
              ))}
            </div>

            <p className="mt-6 text-center text-xs text-brand-muted">
              Harga dan isi paket adalah contoh untuk rancangan awal.
            </p>
          </section>
        </div>

        <section
          id="tema"
          className="scroll-mt-20 bg-brand-mist py-14 lg:py-16"
          aria-labelledby="tema-title"
        >
          <div className={pageWidth}>
            <div className="text-center">
              <p className={cn(badgeStyle, "bg-white")}>
                Satu cerita, banyak gaya
              </p>
              <h2
                id="tema-title"
                className="mt-3 text-3xl leading-tight font-normal sm:text-5xl xl:text-[3.4rem]"
              >
                Cari yang paling “kalian”.
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-brand-muted lg:text-lg">
                Suka yang simpel, penuh bunga, atau kental tradisi? Ada
                tempatnya di sini.
              </p>
            </div>

            <div
              id="katalog-tema"
              className="mt-10 grid scroll-mt-24 gap-8 lg:mt-16 lg:grid-cols-3"
            >
              {themeGroups.map((group) => (
                <div key={group.label}>
                  <h3 className="mb-5 text-lg font-bold lg:mb-8">
                    {group.label}
                  </h3>
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1 lg:gap-7">
                    {group.items.map((theme) => {
                      if (theme === "serene-vows") {
                        return <SereneVowsPreviewCard key={theme} />;
                      }

                      const previewId = `preview-${theme.id}`;

                      return (
                        <article
                          key={theme.id}
                          className="rounded-3xl border border-brand-line bg-white p-3 hover:shadow-sm motion-safe:transition-[box-shadow,translate] motion-safe:duration-200 motion-safe:ease-out motion-safe:hover:-translate-y-0.5"
                        >
                          <div className="relative">
                            <InvitationCover theme={theme} />
                            {theme.badge && (
                              <span className="absolute top-3 left-3 rounded-full bg-white px-4 py-1.5 text-xs text-brand-primary uppercase">
                                {theme.badge}
                              </span>
                            )}
                          </div>
                          <div className="px-3 pt-3 pb-2">
                            <h4 className="text-xl font-bold">{theme.name}</h4>
                            <p className="mt-1.5 text-sm text-brand-muted">
                              {theme.description}
                            </p>
                            <div className="mt-3 flex items-center justify-between gap-3">
                              <Button
                                type="button"
                                variant="link"
                                popoverTarget={previewId}
                                className="h-auto rounded-sm p-0 font-semibold text-brand-primary hover:text-brand-primary-hover focus-visible:ring-brand-primary"
                                aria-label={`Lihat tema ${theme.name}`}
                              >
                                Lihat tema
                              </Button>
                              <span className="text-xs text-brand-muted">
                                {theme.tier}
                              </span>
                            </div>
                          </div>

                          <div
                            id={previewId}
                            popover="auto"
                            data-ui-popover
                            role="dialog"
                            aria-labelledby={`${previewId}-title`}
                            className={cn(styles.preview, "p-4 sm:p-6")}
                          >
                            <div className="mb-4 flex items-center justify-between gap-3">
                              <h4
                                id={`${previewId}-title`}
                                className="text-xl font-bold"
                              >
                                {theme.name}
                              </h4>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon"
                                aria-label="Tutup pratinjau tema"
                                popoverTarget={previewId}
                                popoverTargetAction="hide"
                                className="rounded-full text-brand-ink hover:bg-brand-mist focus-visible:ring-brand-primary"
                              >
                                <XMarkIcon className="size-5" />
                              </Button>
                            </div>
                            <InvitationCover theme={theme} />
                            <p className="mt-4 text-brand-muted">
                              {theme.description}
                            </p>
                            <Button
                              asChild
                              className={cn(primaryButton, "mt-4 w-full")}
                            >
                              <Link href="/signup">Pakai tema ini</Link>
                            </Button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 text-center lg:mt-10">
              <Button
                asChild
                variant="outline"
                className={cn(outlineButton, "sm:min-w-64")}
              >
                <Link href="#katalog-tema">Lihat semua tema</Link>
              </Button>
            </div>
          </div>
        </section>

        <LandingReviews />

        <section
          className="mx-auto mt-3 max-w-336 px-5 sm:px-8 lg:mt-7"
          aria-labelledby="cta-title"
        >
          <div className="relative isolate overflow-hidden rounded-4xl bg-brand-ice px-5 py-14 text-center sm:px-10 lg:py-16">
            <Cloud className="bottom-10 -left-10 w-60 text-white/55 lg:bottom-12 lg:w-72" />
            <Cloud className="-right-7 top-16 w-52 text-white/65 lg:w-60" />
            <div className="relative">
              <h2
                id="cta-title"
                className="text-3xl leading-tight font-normal sm:text-4xl"
              >
                Tanggalnya udah ada. Tinggal undangannya.
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-brand-muted">
                Yuk, bikin satu link untuk semua kabar bahagia kalian.
              </p>
              <Button asChild className={cn(primaryButton, "mt-7 sm:px-9")}>
                <Link href="/signup">Bikin undangan, yuk</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <BottomBar />
    </div>
  );
}
