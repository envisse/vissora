import type { KitetsuData } from "../demo";

function Person({
  person,
  bride,
}: {
  person: KitetsuData["bride"];
  bride?: boolean;
}) {
  const [givenName, ...familyName] = person.fullName?.split(/\s+/) ?? [
    person.name,
    person.surname,
  ];
  const surname = familyName.join(" ");

  return (
    <article>
      <span className="eyebrow">
        {bride ? "MEMPELAI WANITA" : "MEMPELAI PRIA"}
      </span>
      <h2>
        {givenName}
        {surname && (
          <>
            <br />
            <em>{surname}.</em>
          </>
        )}
      </h2>
      <p>
        {bride ? "Putri dari" : "Putra dari"}
        <br />
        {person.family}
      </p>
    </article>
  );
}

export function CoupleSection({ data }: { data: KitetsuData }) {
  return (
    <section className="couple pad" id="couple">
      <div className="section-top">
        <p className="eyebrow">THE TWO OF US</p>
        <span>
          <span lang="ja">ふたり</span> <span aria-hidden="true">/</span>{" "}
          {data.bride.name.toUpperCase()} &amp; {data.groom.name.toUpperCase()}
        </span>
      </div>
      <div className="couple-grid">
        <figure className="portrait">
          <img
            src={data.photos.portrait}
            alt="Ilustrasi pasangan pengantin menikmati hari pernikahan"
            loading="lazy"
          />
          <figcaption>THE PERSON. THE PLACE. THE FEELING.</figcaption>
        </figure>
        <div className="couple-names">
          <Person person={data.bride} bride />
          <div className="couple-divider" aria-hidden="true">
            <span />
            <em>&amp;</em>
            <span />
          </div>
          <Person person={data.groom} />
        </div>
      </div>
    </section>
  );
}
