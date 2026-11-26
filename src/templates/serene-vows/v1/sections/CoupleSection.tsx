import Image from "next/image";
import { Button } from "@/src/components/ui/button";
import { cn } from "@/lib/utils";
import type { InvitationPerson } from "@/src/features/invitations/types";

import styles from "../styles.module.css";
import { Reveal } from "./Reveal";

export function CoupleSection({
  bride,
  groom,
}: {
  bride: InvitationPerson;
  groom: InvitationPerson;
}) {
  const people = [
    { person: bride, title: "The Bride", relation: "Putri Dari" },
    { person: groom, title: "The Groom", relation: "Putra Dari" },
  ];

  return (
    <section
      aria-label="Kedua mempelai"
      className="space-y-14 px-4 py-24 text-center"
    >
      {people.map(({ person, title, relation }) => (
        <article key={title} className="flex flex-col items-center">
          <Reveal>
            <h2
              className={cn(
                styles.manrope,
                "mb-10 text-xl font-semibold tracking-wide uppercase",
              )}
            >
              {title}
            </h2>
            <div className="relative h-72 w-60 overflow-hidden rounded-2xl shadow-xl sm:h-80 sm:w-72">
              <Image
                src={person.photo}
                alt={person.fullName}
                fill
                sizes="(min-width: 640px) 288px, 240px"
                unoptimized
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="my-4 space-y-3">
              <h3 className={cn(styles.script, "text-4xl sm:text-5xl")}>
                {person.fullName}
              </h3>
              <p className={cn(styles.manrope, "text-sm sm:text-base")}>
                {relation}
              </p>
              <p className="text-xs sm:text-sm">{person.family}</p>
            </div>
            {person.profileUrl && (
              <Button asChild className={cn(styles.darkButton, "mt-8")}>
                <a href={person.profileUrl} target="_blank" rel="noreferrer">
                  Instagram
                </a>
              </Button>
            )}
          </Reveal>
        </article>
      ))}
    </section>
  );
}
