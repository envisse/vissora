import { AtSymbolIcon } from "@/src/components/ui/heroicons";

import type { TeduhData } from "../demo";
import { VisualLayer } from "../Visual";

export function PersonSection({
  id,
  label,
  person,
}: {
  id: "pria" | "wanita";
  label: string;
  person: TeduhData["groom"];
}) {
  return (
    <section className="sec" id={id} aria-labelledby={`teduh-${id}-title`}>
      <VisualLayer visual={person.visual} uid={`teduh-${id}`} className="bg" />
      <span className="ghost" aria-hidden="true">
        {person.name.slice(0, 1)}
      </span>
      <span className="side">{label}</span>
      <div className="in">
        <h2 className="name rv" id={`teduh-${id}-title`}>
          {person.fullName}
        </h2>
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
