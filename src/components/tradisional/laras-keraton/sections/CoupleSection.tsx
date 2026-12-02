import Image from "next/image";
import type { LarasKeratonData } from "../demo";

export function CoupleSection({
  groom,
  bride,
}: Pick<LarasKeratonData, "groom" | "bride">) {
  return (
    <section
      className="scene profiles"
      id="mempelai"
      aria-labelledby="profile-title"
    >
      <div className="content">
        <header className="section-head" data-reveal="">
          <p className="kicker">Kedua mempelai</p>
          <h2 id="profile-title">
            {groom.name} <em>&amp;</em> {bride.name}
          </h2>
          <p>
            Dengan sukacita, kami mengundang Anda untuk hadir dan merayakan hari
            pernikahan kami.
          </p>
        </header>
        <div className="portraits">
          {[
            { person: groom, label: "Mempelai pria" },
            { person: bride, label: "Mempelai wanita" },
          ].map(({ person, label }) => (
            <figure key={label} data-reveal="">
              <Image
                src={person.photo.src}
                width={600}
                height={600}
                unoptimized
                alt={person.photo.alt}
              />
              <figcaption>
                <h3>{person.fullName ?? person.name}</h3>
                <p>{label}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
