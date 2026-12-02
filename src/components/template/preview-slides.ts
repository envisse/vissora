import type { TemplateConfig } from "@/src/templates/types";

const sectionLabels = {
  cover: "Sampul",
  countdown: "Hitung mundur",
  events: "Jadwal",
  gallery: "Galeri",
  rsvp: "RSVP",
};

type PreviewSection = keyof typeof sectionLabels;
export type PreviewSlide = { label: string; image: string; alt: string };

export function getTemplatePreviewSlides(
  { slug, name }: Pick<TemplateConfig, "slug" | "name">,
  [first, ...rest]: readonly [PreviewSection, ...PreviewSection[]] = [
    "cover",
    "events",
    "gallery",
    "rsvp",
  ],
): [PreviewSlide, ...PreviewSlide[]] {
  function slide(section: PreviewSection): PreviewSlide {
    const label = sectionLabels[section];
    return {
      label,
      image: `/templates/${slug}/preview/${section}.webp`,
      alt: `Tampilan ${label.toLocaleLowerCase("id-ID")} pada template ${name}`,
    };
  }

  return [slide(first), ...rest.map(slide)];
}
