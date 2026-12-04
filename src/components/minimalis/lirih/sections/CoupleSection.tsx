import { AtSymbolIcon } from "@/src/components/ui/heroicons";

import type { LirihData } from "../demo";
import { VisualLayer } from "../Visual";

export function PersonSection({
  id,
  label,
  person,
}: {
  id: "pria" | "wanita";
  label: string;
  person: LirihData["groom"];
}) {
  return (
    <section className="sec" id={id} aria-labelledby={`lirih-${id}-title`}>
      <div className="bg">
        <VisualLayer visual={person.visual} uid={`lirih-${id}`} />
      </div>
      <div className="in">
        <p className="kicker rv">{label}</p>
        <h2 className="name rv" id={`lirih-${id}-title`}>
          {person.fullName}
        </h2>
        <p className="p rv">
          {person.childOrder} dari
          <br />
          {person.parents[0]} &amp; {person.parents[1]}
        </p>
        {person.instagram && (
          <a
            className="btn ig rv"
            href={`https://instagram.com/${encodeURIComponent(person.instagram)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <AtSymbolIcon />
            {person.instagram}
          </a>
        )}
      </div>
    </section>
  );
}
