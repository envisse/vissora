import type { TeduhData } from "../demo";
import { VisualLayer } from "../Visual";

export function ClosingSection({
  closing,
  groom,
  bride,
}: {
  closing: TeduhData["closing"];
  groom: string;
  bride: string;
}) {
  return (
    <section
      className="sec"
      id="terima-kasih"
      aria-labelledby="teduh-closing-title"
    >
      <VisualLayer visual={closing.visual} uid="teduh-closing" className="bg" />
      <div className="in">
        <p className="p rv">{closing.message}</p>
        <span className="tick rv" />
        <p className="lbl rv">Kami yang berbahagia</p>
        <h2 className="name rv closing-name" id="teduh-closing-title">
          {groom} <span className="amp">dan</span> {bride}
        </h2>
        <p className="credit rv">Vissora · Teduh</p>
      </div>
    </section>
  );
}
