import type { IvoryLetterData } from "../demo";

export function StorySection({ data }: { data: IvoryLetterData }) {
  return (
    <section className="story section-pad" id="story">
      <div className="story-grid">
        <div className="story-photo">
          <img
            src={data.photos.story}
            alt="Ilustrasi suasana perayaan pernikahan yang hangat"
            loading="lazy"
          />
          <span>A STORY WORTH KEEPING</span>
        </div>
        <div className="story-content">
          <p className="eyebrow">HOW WE GOT HERE</p>
          <h2>
            Berawal dari sapa.
            <br />
            Berakhir di <em>kita.</em>
          </h2>
          {data.story.map((story) => (
            <article key={story.date}>
              <span>{story.date.toUpperCase()}</span>
              <h3>{story.title}</h3>
              <p>{story.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
