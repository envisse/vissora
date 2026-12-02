import type { CSSProperties } from "react";

const ornaments = {
  sampul: [
    ["fan", 9, 24, -26, 1.2],
    ["cloud", 89, 20, 8, 0.67],
    ["blossom", 92, 37, 14, 0.88],
    ["coin", 14, 54, 15, 0.48],
    ["cloud", 5, 69, -13, 0.74],
    ["lantern", 91, 73, 9, 0.76],
    ["blossom", 15, 90, 19, 0.63],
    ["pin", 17, 11, 0, 0.64],
    ["cloud", 76, 85, -6, 0.6],
    ["fan", 93, 94, 20, 0.84],
  ],
  awal: [
    ["lantern", 13, 16, -10, 0.93],
    ["cloud", 76, 12, 9, 1.05],
    ["blossom", 90, 28, 34, 0.9],
    ["fan", 12, 39, 11, 1.15],
    ["coin", 87, 48, 19, 0.62],
    ["cloud", 92, 69, -19, 0.72],
    ["blossom", 20, 90, -10, 1.04],
    ["pin", 8, 64, 11, 0.62],
    ["fan", 84, 86, -15, 0.83],
    ["blossom", 59, 8, 40, 0.55],
  ],
  kutipan: [
    ["fan", 76, 22, -19, 1.5],
    ["coin", 22, 16, 20, 0.61],
    ["blossom", 87, 38, 18, 0.92],
    ["cloud", 11, 54, -9, 0.71],
    ["lantern", 94, 59, 7, 0.73],
    ["cloud", 74, 79, 15, 1.06],
    ["blossom", 20, 84, -19, 1.2],
    ["blossom", 54, 12, 21, 0.56],
    ["cloud", 9, 27, -14, 0.74],
    ["fan", 88, 90, 31, 1.38],
  ],
  mempelai: [
    ["cloud", 18, 17, -14, 0.92],
    ["fan", 87, 23, 21, 1.28],
    ["coin", 91, 32, 24, 0.61],
    ["blossom", 8, 53, -16, 0.8],
    ["cloud", 89, 57, -12, 0.62],
    ["lantern", 11, 72, -9, 0.88],
    ["blossom", 78, 83, 26, 1.07],
    ["blossom", 67, 11, 32, 0.55],
    ["cloud", 11, 87, 13, 0.77],
    ["fan", 82, 94, 28, 1.1],
  ],
  acara: [
    ["cloud", 86, 13, 14, 0.85],
    ["blossom", 10, 19, -20, 0.92],
    ["fan", 95, 37, 31, 1.48],
    ["coin", 7, 45, 23, 0.59],
    ["lantern", 90, 62, 9, 0.74],
    ["cloud", 13, 79, -8, 0.88],
    ["blossom", 80, 85, 18, 1.02],
    ["pin", 22, 9, -7, 0.67],
    ["fan", 12, 92, -16, 1.16],
    ["blossom", 63, 96, 15, 0.64],
  ],
  rsvp: [
    ["fan", 13, 15, -19, 1.13],
    ["lantern", 87, 19, 12, 0.92],
    ["coin", 95, 39, 5, 0.46],
    ["blossom", 6, 49, -15, 0.6],
    ["cloud", 86, 62, -12, 0.8],
    ["blossom", 77, 83, -24, 0.99],
    ["cloud", 13, 85, 9, 0.88],
    ["pin", 29, 9, 19, 0.5],
    ["coin", 11, 68, -10, 0.51],
    ["fan", 91, 93, 28, 0.94],
  ],
  dompet: [
    ["blossom", 19, 15, 13, 1.07],
    ["cloud", 73, 19, 9, 1.11],
    ["lantern", 92, 33, 11, 0.85],
    ["coin", 8, 42, -15, 0.66],
    ["fan", 91, 65, 31, 1.27],
    ["cloud", 27, 79, -14, 0.85],
    ["blossom", 70, 87, 17, 0.63],
    ["pin", 49, 11, 18, 0.66],
    ["blossom", 90, 51, -18, 0.63],
    ["fan", 11, 90, -30, 1.29],
  ],
  kisah: [
    ["lantern", 13, 18, -8, 0.99],
    ["coin", 87, 18, 28, 0.62],
    ["fan", 91, 36, 32, 1.5],
    ["cloud", 9, 46, -11, 0.72],
    ["blossom", 93, 64, -14, 0.78],
    ["blossom", 27, 81, 18, 1.13],
    ["cloud", 75, 87, 12, 1.07],
    ["cloud", 29, 12, -11, 0.86],
    ["pin", 12, 66, -6, 0.68],
    ["fan", 92, 91, 18, 1.16],
  ],
  galeri: [
    ["fan", 83, 17, 16, 1.32],
    ["cloud", 19, 20, 8, 0.84],
    ["blossom", 10, 34, -16, 0.83],
    ["coin", 93, 44, 13, 0.56],
    ["lantern", 12, 66, -9, 0.77],
    ["cloud", 76, 82, -12, 1.03],
    ["blossom", 35, 89, 18, 0.67],
    ["coin", 60, 10, -13, 0.58],
    ["pin", 7, 80, 16, 0.66],
    ["fan", 91, 92, 15, 1.24],
  ],
  penutup: [
    ["cloud", 17, 14, -14, 0.94],
    ["lantern", 87, 20, 11, 0.94],
    ["blossom", 10, 33, -12, 0.76],
    ["coin", 87, 39, 24, 0.59],
    ["fan", 12, 54, -32, 1.27],
    ["cloud", 90, 67, 12, 0.78],
    ["blossom", 79, 84, 19, 1.18],
    ["pin", 64, 18, 8, 0.65],
    ["cloud", 6, 80, -19, 0.75],
    ["fan", 89, 93, 29, 1.03],
  ],
} as const;

export function Ornaments({ chapter }: { chapter: keyof typeof ornaments }) {
  return (
    <div className="ornament-scatter" aria-hidden="true">
      {ornaments[chapter].map(([motif, x, y, turn, size]) => (
        <i
          key={`${x}-${y}`}
          className={`motif ${motif}`}
          style={
            {
              "--x": `${x}%`,
              "--y": `${y}%`,
              "--turn": `${turn}deg`,
              "--size": size,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function Frame({ cover = false }: { cover?: boolean }) {
  return (
    <div
      className={`${cover ? "gate-border" : "chapter-ornament"} corners`}
      aria-hidden="true"
    >
      <i />
      <i />
      <i />
      <i />
      {!cover && (
        <>
          <b className="cloud-scroll" />
          <b className="cloud-scroll" />
        </>
      )}
    </div>
  );
}
