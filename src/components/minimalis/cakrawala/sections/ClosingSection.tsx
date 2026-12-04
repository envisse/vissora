import type { CakrawalaData } from "../demo";
import { VisualLayer } from "../Visual";

export function ClosingSection({
  closing,
  groom,
  bride,
}: {
  closing: CakrawalaData["closing"];
  groom: string;
  bride: string;
}) {
  return (
    <section
      className="sec"
      id="terima-kasih"
      aria-labelledby="cakrawala-closing-title"
    >
      <VisualLayer
        visual={closing.visual}
        uid="cakrawala-closing"
        className="bg"
      />
      <div className="in">
        <p className="p rv">{closing.message}</p>
        <span className="hz rv" aria-hidden="true" />
        <p className="lbl rv">Kami yang berbahagia</p>
        <h2 className="name row rv closing-name" id="cakrawala-closing-title">
          {groom} <span className="amp">&amp;</span> {bride}
        </h2>
        <p className="credit rv">Vissora · Cakrawala</p>
      </div>
    </section>
  );
}
