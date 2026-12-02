import type { IvoryLetterData } from "../demo";

function Person({
  person,
  bride,
}: {
  person: IvoryLetterData["bride"];
  bride: boolean;
}) {
  const [givenName, ...familyName] = person.fullName?.split(/\s+/) ?? [
    person.name,
    person.surname,
  ];
  const surname = familyName.join(" ");

  return (
    <div className="person">
      <span className="eyebrow">
        {bride ? "MEMPELAI WANITA" : "MEMPELAI PRIA"}
      </span>
      <h3>
        {givenName}
        {surname && (
          <>
            <br />
            <em>{surname}</em>
          </>
        )}
      </h3>
      <p>
        {bride ? "Putri dari" : "Putra dari"}
        <br />
        {person.family}
      </p>
      <span className="person-rule" />
      <p className="person-caption">{person.caption}</p>
    </div>
  );
}

export function CoupleSection({ data }: { data: IvoryLetterData }) {
  return (
    <section className="couple section-pad" id="couple">
      <div className="section-heading">
        <p className="eyebrow">THE TWO OF US</p>
        <h2>
          Senang bertemu.
          <br />
          <em>Selamanya bersama.</em>
        </h2>
      </div>
      <div className="couple-layout">
        <Person person={data.bride} bride />
        <figure className="couple-image">
          <img
            src={data.photos.portrait}
            alt="Ilustrasi potret pasangan pengantin"
            loading="lazy"
          />
          <figcaption>YOU FEEL LIKE HOME.</figcaption>
        </figure>
        <Person person={data.groom} bride={false} />
      </div>
    </section>
  );
}
