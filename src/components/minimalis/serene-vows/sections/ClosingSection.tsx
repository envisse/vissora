import Image from "next/image";

import type { InvitationData } from "@/src/features/invitations/types";
import { cn } from "@/lib/utils";

import styles from "../styles.module.css";
import { Reveal } from "./Reveal";

export function ClosingSection({
  closing,
  couple,
}: {
  closing: InvitationData["closing"];
  couple: string;
}) {
  return (
    <section
      aria-labelledby="closing-title"
      className={cn(styles.photoSection, "min-h-svh text-center")}
    >
      <picture className="absolute inset-0">
        <source media="(min-width: 1024px)" srcSet={closing.landscape} />
        <Image
          src={closing.portrait}
          alt=""
          fill
          sizes="100vw"
          unoptimized
          className={styles.dimPhoto}
        />
      </picture>
      <div className="relative flex min-h-svh flex-col items-center justify-between gap-10 px-6 pt-20 pb-6 font-light">
        <div>
          <Reveal>
            <h2
              id="closing-title"
              className={cn(styles.script, "text-5xl sm:text-6xl")}
            >
              Thank You
            </h2>
          </Reveal>
          <Reveal delay={300}>
            <p
              className={cn(
                styles.manrope,
                "mx-auto mt-5 max-w-64 text-xs sm:text-sm",
              )}
            >
              Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila
              Bapak, Ibu, dan Saudara berkenan hadir untuk memberikan doa dan
              restu kepada kedua mempelai.
            </p>
            <p className={cn(styles.serif, "mt-6 text-lg sm:text-xl")}>
              {couple}
            </p>
          </Reveal>
        </div>
        <p
          className={cn(
            styles.manrope,
            "text-xs font-extralight tracking-widest uppercase",
          )}
        >
          Created by Vissora
        </p>
      </div>
    </section>
  );
}
