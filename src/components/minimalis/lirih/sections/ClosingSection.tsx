import type { LirihData } from "../demo";
import { VisualLayer } from "../Visual";

export function ClosingSection({
  closing,
  names,
}: {
  closing: LirihData["closing"];
  names: string;
}) {
  return (
    <section
      className="sec"
      id="terima-kasih"
      aria-labelledby="lirih-closing-title"
    >
      <div className="bg">
        <VisualLayer visual={closing.visual} uid="lirih-closing" />
      </div>
      <div className="in">
        <p className="kicker rv" id="lirih-closing-title">
          Terima Kasih
        </p>
        <p className="p rv closing">{closing.message}</p>
        <p className="it rv">{closing.salam}</p>
        <p className="name rv">{names}</p>
        <p className="credit rv">Vissora · Lirih</p>
      </div>
    </section>
  );
}
