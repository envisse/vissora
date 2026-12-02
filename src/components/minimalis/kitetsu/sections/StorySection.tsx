import type { KitetsuData } from "../demo";

export function StorySection({ data }: { data: KitetsuData }) {
  return (
    <section className="story pad wood" id="story">
      <div className="section-top">
        <p className="eyebrow">OUR STORY, IN SEASONS</p>
        <span>A LITTLE OF US</span>
      </div>
      <div className="story-layout">
        <div>
          <h2>
            Tumbuh pelan.
            <br />
            Memilih <em>bersama.</em>
          </h2>
          <div className="story-items">
            {data.story.map((item) => (
              <article key={item.date}>
                <span>{item.date}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
        <figure>
          <img
            src={data.photos.story}
            alt="Ilustrasi pasangan di lanskap alam yang tenang"
            loading="lazy"
          />
          <figcaption>IN THE QUIET, WE FOUND EACH OTHER.</figcaption>
        </figure>
      </div>
    </section>
  );
}
