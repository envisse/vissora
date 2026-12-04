import { chapters } from "./config";

type ChapterId = (typeof chapters)[number]["id"];

/** Label "Bab 0X · Judul" bergaris ornamen untuk chapter berlatar kertas. */
export function ChapterEyebrow({ id, label }: { id: ChapterId; label: string }) {
  const number = chapters.findIndex((chapter) => chapter.id === id) + 1;
  return (
    <p className="chapter-eyebrow">
      <span>Bab {String(number).padStart(2, "0")}</span>
      {label}
    </p>
  );
}
