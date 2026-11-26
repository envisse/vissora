import Image from "next/image";

import { cn } from "@/lib/utils";
import { config } from "@/src/templates/serene-vows/v1/config";
import { demo } from "@/src/templates/serene-vows/v1/demo";
import styles from "@/src/templates/serene-vows/v1/styles.module.css";

import { PreviewDialog } from "./preview-dialog";

const coverSizes = "(min-width: 1024px) 560px, 90vw";

export function SereneVowsPreviewCard() {
  return (
    <PreviewDialog
      name={config.name}
      thumbnail={config.thumbnail}
      demoHref={`/templates/${config.slug}/${config.version}`}
      description="Undangan foto bernuansa krem dan emas."
      panels={[
        {
          label: "Sampul",
          content: (
            <div className="relative isolate flex h-full flex-col items-center justify-between bg-black px-5 pt-7 pb-5 text-center text-white sm:pt-9 sm:pb-7">
              <Image
                src={demo.cover.landscape}
                alt=""
                fill
                unoptimized
                sizes={coverSizes}
                className={cn(styles.photo, "-z-10")}
              />
              <div>
                <p
                  className={cn(styles.manrope, "mb-2 text-xs tracking-wider")}
                >
                  Wedding Invitation
                </p>
                <p
                  className={cn(
                    styles.script,
                    "grid justify-items-center text-4xl sm:text-5xl",
                  )}
                >
                  <span>{demo.bride.name}</span>
                  <span>&amp;</span>
                  <span>{demo.groom.name}</span>
                </p>
              </div>
              <span className={styles.lightButton} aria-hidden="true">
                Open Invitation
              </span>
            </div>
          ),
        },
        {
          label: "Mempelai",
          content: (
            <div
              className={cn(
                styles.template,
                "flex h-full flex-col justify-center p-4 text-center sm:p-6",
              )}
            >
              <p className={cn(styles.script, "mb-3 text-4xl sm:text-5xl")}>
                Kedua Mempelai
              </p>
              <div className="mx-auto grid w-full max-w-sm grid-cols-2 gap-4">
                {[demo.bride, demo.groom].map((person, index) => (
                  <figure key={person.fullName} className="min-w-0">
                    <p
                      className={cn(
                        styles.manrope,
                        "mb-2 text-xs font-semibold tracking-wide uppercase",
                      )}
                    >
                      {index === 0 ? "The Bride" : "The Groom"}
                    </p>
                    <div className="relative mx-auto aspect-[4/5] w-full max-w-28 overflow-hidden rounded-2xl shadow-xl sm:max-w-36">
                      <Image
                        src={person.photo}
                        alt={person.fullName}
                        fill
                        unoptimized
                        sizes="144px"
                        className="object-cover"
                      />
                    </div>
                    <figcaption
                      className={cn(styles.script, "mt-2 text-2xl sm:text-3xl")}
                    >
                      {person.fullName}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ),
        },
        {
          label: "Galeri",
          content: (
            <div
              className={cn(
                styles.template,
                "flex h-full flex-col justify-center p-4 text-center sm:p-6",
              )}
            >
              <div className="mx-auto grid w-full max-w-36 grid-cols-2 gap-2 sm:max-w-48">
                {demo.gallery.slice(0, 4).map((photo) => (
                  <div
                    key={photo.src}
                    className="relative aspect-[3/4] overflow-hidden rounded-lg shadow-md"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      unoptimized
                      sizes="(min-width: 640px) 92px, 68px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          ),
        },
      ]}
    />
  );
}
