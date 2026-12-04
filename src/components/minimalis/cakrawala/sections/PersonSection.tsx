import { AtSymbolIcon } from "@/src/components/ui/heroicons";

import type { CakrawalaData } from "../demo";
import { VisualLayer } from "../Visual";

export function PersonSection({
  id,
  label,
  person,
}: {
  id: "pria" | "wanita";
  label: string;
  person: CakrawalaData["groom"];
}) {
  return (
    <section
      className="sec person"
      id={id}
      aria-labelledby={`cakrawala-${id}-title`}
    >
      <VisualLayer
        visual={person.visual}
        uid={`cakrawala-${id}`}
        className="bg"
      />
      <div className="in">
        <span className="ini" aria-hidden="true">
          {person.name.slice(0, 1)}
        </span>
        <p className="lbl rv">{label}</p>
        <h2 className="name rv" id={`cakrawala-${id}-title`}>
          {person.name}
          <span className="last">{person.fullName}</span>
        </h2>
        <span className="hz rv" aria-hidden="true" />
        <p className="p parent rv">
          {person.childOrder} dari
          <br />
          {person.parents[0]} &amp; {person.parents[1]}
        </p>
        {person.instagram && (
          <a
            className="link rv"
            href={`https://instagram.com/${encodeURIComponent(person.instagram)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <AtSymbolIcon className="i" />
            {person.instagram}
          </a>
        )}
      </div>
    </section>
  );
}
