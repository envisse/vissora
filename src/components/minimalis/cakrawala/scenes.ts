/**
 * Visual generatif Cakrawala (bukit, laut, awan, padang) — cadangan bila
 * foto belum diisi — serta lapisan awan dekoratif sampul. Deterministik dari
 * seed sehingga aman dirender di server. Versi `wide` dipakai di layout web.
 */

const tone = {
  deep: "#07131f",
  navy: "#0d2740",
  mid: "#1f4f7a",
  sky: "#4f8fc4",
  pale: "#a9d0ee",
  white: "#f1f7fd",
};
const H = 860;

export const sceneKinds = ["hill", "sea", "cloud", "field"] as const;
type SceneKind = (typeof sceneKinds)[number];
type Random = () => number;
type Ctx = { i: string; r: Random; W: number; o: number };

export const scenePattern = new RegExp(
  `^(${sceneKinds.join("|")}):\\d{1,4}(:[cmf])?$`,
);

const f = (value: number) => value.toFixed(1);

function rng(seed: number): Random {
  let state = seed;
  return () => (state = (state * 16807) % 2147483647) / 2147483647;
}

function center({ o }: Ctx, body: string) {
  return o ? `<g transform="translate(${o} 0)">${body}</g>` : body;
}

function wrap({ i, W }: Ctx, body: string, defs = "") {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs>
    <filter id="gr${i}"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .9 0 0 0 0 .95 0 0 0 0 1 0 0 0 .06 0"/></filter>
    <filter id="bl${i}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7"/></filter><filter id="bb${i}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="30"/></filter>${defs}</defs>${body}<rect width="${W}" height="${H}" filter="url(#gr${i})"/></svg>`;
}

function sky(i: string, a: string, b: string, c: string) {
  return `<linearGradient id="sk${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
}

const daySky = (i: string) => sky(i, "#1b5389", "#5b9bd2", "#d4e9f8");

/** Awan: kumpulan elips lembut. */
function cloud(
  r: Random,
  i: string,
  x: number,
  y: number,
  s: number,
  opacity: number,
) {
  let p = "";
  const k = 7 + Math.floor(r() * 5);
  for (let j = 0; j < k; j++) {
    const dx = (j / (k - 1) - 0.5) * s * 2.4;
    const rx = s * (0.35 + r() * 0.45);
    const ry = rx * (0.55 + r() * 0.25);
    const dy =
      -Math.cos((j / (k - 1) - 0.5) * 3) * s * 0.35 + r() * s * 0.15;
    p += `<ellipse cx="${f(x + dx)}" cy="${f(y + dy)}" rx="${f(rx)}" ry="${f(ry)}" fill="${tone.white}"/>`;
  }
  p += `<ellipse cx="${f(x)}" cy="${f(y + s * 0.22)}" rx="${f(s * 1.5)}" ry="${f(s * 0.22)}" fill="#c9dff1"/>`;
  return `<g opacity="${f(opacity)}" filter="url(#bl${i})">${p}</g>`;
}

function clouds(
  { r, i, W }: Ctx,
  count: number,
  y0: number,
  y1: number,
  min: number,
  max: number,
  opacity: number,
) {
  let s = "";
  for (let k = 0; k < count; k++) {
    const x = r() * W;
    const y = y0 + r() * (y1 - y0);
    const size = min + r() * (max - min);
    const o = opacity * (0.5 + r() * 0.5);
    s += cloud(r, i, x, y, size, o);
  }
  return s;
}

function hill(
  { r, W }: Ctx,
  base: number,
  amp: number,
  color: string,
  opacity: number,
) {
  let d = `M0 ${base}`;
  let x = 0;
  while (x < W) {
    const nx = x + 140 + r() * 180;
    const ny = base + (r() - 0.5) * amp * 2;
    d += ` Q${f(x + (nx - x) / 2)} ${f(Math.min(base, ny) - amp * (0.4 + r() * 0.8))} ${f(nx)} ${f(ny)}`;
    x = nx;
  }
  return `<path d="${d} L${f(x)} ${H} L0 ${H}z" fill="${color}" opacity="${opacity}"/>`;
}

function groom(x: number, y: number, s: number) {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="${tone.deep}"><circle cx="0" cy="-64" r="7"/><path d="M-11 -54 Q0 -57 11 -54 L9 -22 L6 0 L1.5 0 L0 -20 L-1.5 0 L-6 0 L-9 -22z"/></g>`;
}

function bride(x: number, y: number, s: number) {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="${tone.deep}"><path d="M1 -66 Q20 -40 34 -1 L14 0 Q8 -30 -2 -56z" opacity=".75"/><circle cx="0" cy="-60" r="6.5"/><path d="M-7 -51 Q0 -54 7 -51 L9 -31 L22 0 L-22 0 L-9 -31z"/></g>`;
}

function people({ o }: Ctx, who: string, x: number, y: number, s: number) {
  const shift = o
    ? who === "f"
      ? 340
      : who === "c"
        ? -420
        : -340
    : who === "f"
      ? 90
      : who === "m"
        ? -90
        : -140;
  const body =
    who === "c"
      ? groom(x - 13 * s, y, s) + bride(x + 13 * s, y, s)
      : who === "m"
        ? groom(x, y, s)
        : who === "f"
          ? bride(x, y, s)
          : "";
  return body ? `<g transform="translate(${o + shift} 0)">${body}</g>` : "";
}

function grass({ r, W }: Ctx, y0: number, count: number, color: string) {
  let s = "";
  for (let k = 0; k < count; k++) {
    const x = r() * W;
    const h = 30 + r() * 90;
    const b = (r() - 0.5) * 34;
    s += `<path d="M${f(x)} ${y0 + 8} Q${f(x + b * 0.3)} ${f(y0 - h * 0.5)} ${f(x + b)} ${f(y0 - h)}" stroke="${color}" stroke-width="1.4" fill="none"/>`;
    if (r() > 0.8)
      s += `<circle cx="${f(x + b)}" cy="${f(y0 - h)}" r="3" fill="${tone.pale}" opacity=".7"/>`;
  }
  return s;
}

function sun(i: string, x: string | number, y: number) {
  return `<circle cx="${x}" cy="${y}" r="190" fill="#ffffff" opacity=".28" filter="url(#bb${i})"/><circle cx="${x}" cy="${y}" r="38" fill="#ffffff" opacity=".85" filter="url(#bl${i})"/>`;
}

const scenes: Record<SceneKind, (ctx: Ctx, who: string) => string> = {
  hill(ctx, who) {
    const { i, r, W, o } = ctx;
    let s = `<rect width="${W}" height="${H}" fill="url(#sk${i})"/>`;
    s += center(ctx, sun(i, f(120 + r() * 160), 250));
    s += clouds(ctx, o ? 9 : 4, 90, 420, 40, 80, 0.9);
    s += hill(ctx, 520, 30, "#8fb6d6", 0.9) + hill(ctx, 575, 26, tone.sky, 0.9);
    if (who === "c") s += people(ctx, who, 200, 600, 0.75);
    s += hill(ctx, 610, 30, tone.mid, 1);
    if (who && who !== "c") s += people(ctx, who, 200, 655, 1.2);
    s += hill(ctx, 650, 16, tone.navy, 1) + hill(ctx, 730, 12, tone.deep, 1);
    if (who) s += grass(ctx, H, o ? 160 : 60, tone.deep);
    return wrap(ctx, s, daySky(i));
  },
  sea(ctx, who) {
    const { i, r, W, o } = ctx;
    let s = `<rect width="${W}" height="${H}" fill="url(#sk${i})"/>`;
    s += center(ctx, sun(i, 200, 300));
    s += clouds(ctx, o ? 10 : 5, 80, 470, 36, 76, 0.95);
    s += `<rect y="540" width="${W}" height="${H - 540}" fill="url(#wt${i})"/>`;
    for (let k = 0; k < (o ? 120 : 46); k++) {
      const y = 546 + r() * 150;
      const w = 6 + r() * 40 * (1 - (y - 540) / 240);
      const x = o + 200 + (r() - 0.5) * (80 + (y - 540) * 1.4);
      s += `<rect x="${f(x - w / 2)}" y="${f(y)}" width="${f(w)}" height="1.3" fill="#ffffff" opacity="${f(0.2 + r() * 0.5)}"/>`;
    }
    s += `<path d="M0 705 Q${W * 0.3} 688 ${W * 0.55} 712 T${W} 700 V${H} H0z" fill="${tone.navy}"/><path d="M0 765 Q${W * 0.4} 745 ${W} 775 V${H} H0z" fill="${tone.deep}"/>`;
    if (who) s += people(ctx, who, 200, 716, who === "c" ? 1.1 : 1.3);
    return wrap(
      ctx,
      s,
      daySky(i) +
        `<linearGradient id="wt${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb0d8"/><stop offset="1" stop-color="${tone.mid}"/></linearGradient>`,
    );
  },
  cloud(ctx) {
    const { i, r, W, o } = ctx;
    let s = `<rect width="${W}" height="${H}" fill="url(#sk${i})"/>`;
    s += center(ctx, sun(i, f(100 + r() * 200), 180));
    s +=
      clouds(ctx, o ? 12 : 5, 120, 380, 30, 60, 0.7) +
      clouds(ctx, o ? 14 : 6, 430, 600, 60, 110, 0.95);
    s += `<rect y="560" width="${W}" height="${H - 560}" fill="url(#lo${i})"/>`;
    s += clouds(ctx, o ? 14 : 6, 600, 760, 80, 130, 0.55);
    for (let k = 0; k < 3; k++) {
      const x = o + 90 + r() * 220;
      const y = 200 + r() * 160;
      s += `<path d="M${f(x - 7)} ${f(y)} q7 -5 7 0 q0 -5 7 0" stroke="${tone.navy}" stroke-width="1.3" fill="none" opacity=".6"/>`;
    }
    return wrap(
      ctx,
      s,
      sky(i, "#164a7f", "#4f8fc4", "#9fc7e8") +
        `<linearGradient id="lo${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${tone.mid}" stop-opacity="0"/><stop offset="1" stop-color="${tone.navy}"/></linearGradient>`,
    );
  },
  field(ctx, who) {
    const { i, r, W, o } = ctx;
    let s = `<rect width="${W}" height="${H}" fill="url(#sk${i})"/>`;
    s += center(ctx, sun(i, f(220 + r() * 100), 330));
    s += clouds(ctx, o ? 10 : 4, 100, 460, 40, 90, 0.9);
    s += hill(ctx, 590, 14, "#8fb6d6", 0.9);
    if (who) s += people(ctx, who, 200, 640, who === "c" ? 0.95 : 1.25);
    s +=
      hill(ctx, 640, 10, tone.mid, 1) +
      `<rect y="690" width="${W}" height="${H - 690}" fill="${tone.navy}"/>`;
    s +=
      grass(ctx, 700, o ? 220 : 80, tone.mid) +
      grass(ctx, H, o ? 260 : 110, tone.deep);
    return wrap(ctx, s, sky(i, "#235f97", "#6aa6d8", "#dcedf9"));
  },
};

/**
 * Menggambar scene dari `jenis:seed[:c|m|f]`. `uid` wajib unik per elemen
 * agar id filter/gradien SVG tidak bentrok.
 */
export function drawScene(spec: string, uid: string, wide = false) {
  const [kind, seed, who = ""] = spec.split(":");
  const draw = scenes[kind as SceneKind] ?? scenes.hill;
  const W = wide ? 1400 : 400;
  return draw(
    {
      i: uid.replace(/[^A-Za-z0-9_-]/g, "") + (wide ? "w" : ""),
      r: rng(Number(seed) || 7),
      W,
      o: (W - 400) / 2,
    },
    who,
  );
}

/** Lapisan awan dekoratif di bagian bawah sampul pembuka. */
export function drawCloudBand(seed: number, uid: string, wide = false) {
  const W = wide ? 1800 : 700;
  const i = uid.replace(/[^A-Za-z0-9_-]/g, "") + (wide ? "w" : "");
  const r = rng(seed);
  let s = "";
  for (let k = 0; k < (wide ? 22 : 10); k++) {
    const x = r() * W;
    const y = 170 + r() * 120;
    const size = 60 + r() * 70;
    s += cloud(r, i, x, y, size, 0.9);
  }
  s += `<rect y="250" width="${W}" height="120" fill="${tone.white}" opacity=".9" filter="url(#bl${i})"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 360" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false"><defs><filter id="bl${i}" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="10"/></filter></defs>${s}</svg>`;
}

export function isScene(value: string) {
  return scenePattern.test(value);
}
