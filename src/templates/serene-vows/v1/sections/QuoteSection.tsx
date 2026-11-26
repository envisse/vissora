import Image from "next/image";
import { cn } from "@/lib/utils";
import type { InvitationData } from "@/src/features/invitations/types";

import styles from "../styles.module.css";
import { Reveal } from "./Reveal";

export function QuoteSection({
  couple,
  cover,
  date,
  quote,
}: {
  couple: string;
  cover: InvitationData["cover"];
  date: string;
  quote: InvitationData["quote"];
}) {
  return (
    <section
      aria-label="Kutipan pernikahan"
      className={cn(styles.photoSection, "min-h-svh")}
    >
      <picture className="absolute inset-0">
        <source media="(min-width: 1024px)" srcSet={cover.landscape} />
        <Image
          src={cover.portrait}
          alt=""
          fill
          unoptimized
          sizes="100vw"
          className={styles.photo}
        />
      </picture>
      <div
        className={cn(styles.photoFade, "absolute inset-0")}
        aria-hidden="true"
      />
      <div className="relative flex min-h-svh flex-col items-center justify-between gap-8 px-8 pt-12 pb-24 text-center">
        <Reveal>
          <p
            className={cn(
              styles.manrope,
              "mb-4 text-sm tracking-wider lg:text-2xl",
            )}
          >
            The Wedding Of
          </p>
          <h2 className={cn(styles.script, "text-4xl lg:text-6xl")}>
            {couple}
          </h2>
          <p className={cn(styles.manrope, "mt-2 text-sm sm:text-base")}>
            {date}
          </p>
        </Reveal>
        <Reveal delay={500}>
          <figure className={cn(styles.serif, "font-medium")}>
            <figcaption className="mb-4 text-base uppercase">
              {quote.attribution}
            </figcaption>
            <blockquote className="text-sm">“{quote.text}”</blockquote>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}
