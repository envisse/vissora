/**
 * Visual generatif Teduh (bukit berkabut, dedaunan, jalan setapak, jendela,
 * gapura) — cadangan bila foto belum diisi. Deterministik dari seed sehingga
 * aman dirender di server. Versi `wide` (1400px) dipakai di layout web.
 */

const tone = {
  deep: "#0e110d",
  dark: "#1a2018",
  mid: "#2d362a",
  moss: "#55624e",
  sage: "#9caa8f",
  pale: "#e3e8d8",
};
const H = 860;

export const sceneKinds = ["hills", "leaves", "path", "window", "arch"] as const;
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

/** Bungkus elemen agar tetap di tengah pada kanvas lebar. */
function center({ o }: Ctx, body: string) {
  return o ? `<g transform="translate(${o} 0)">${body}</g>` : body;
}

function wrap({ i, W }: Ctx, body: string, defs = "") {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><defs>
    <filter id="gr${i}"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .89 0 0 0 0 .91 0 0 0 0 .85 0 0 0 .06 0"/></filter>
    <filter id="bl${i}"><feGaussianBlur stdDeviation="5"/></filter><filter id="bb${i}" x="-50%" y="-300%" width="200%" height="700%"><feGaussianBlur stdDeviation="24"/></filter>${defs}</defs>${body}<rect width="${W}" height="${H}" filter="url(#gr${i})"/></svg>`;
}

function sky(i: string, a: string, b: string, c: string) {
  return `<linearGradient id="sk${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".58" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
}

function ridge(
  { r, W }: Ctx,
  base: number,
  amp: number,
  color: string,
  opacity: number,
) {
  let d = `M0 ${base}`;
  const phase = r() * 6;
  const freq = 0.008 + r() * 0.01;
  for (let x = 0; x <= W; x += 20)
    d += ` L${x} ${f(base + Math.sin(x * freq + phase) * amp + Math.sin(x * freq * 2.7 + phase) * amp * 0.35)}`;
  return `<path d="${d} L${W} ${H} L0 ${H}z" fill="${color}" opacity="${opacity}"/>`;
}

function mist({ i, W }: Ctx, y: number, opacity: number) {
  return `<rect x="-40" y="${y}" width="${W + 80}" height="70" fill="${tone.pale}" opacity="${opacity}" filter="url(#bb${i})"/>`;
}

function groom(x: number, y: number, s: number) {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="${tone.deep}"><circle cx="0" cy="-64" r="7"/><path d="M-11 -54 Q0 -57 11 -54 L9 -22 L6 0 L1.5 0 L0 -20 L-1.5 0 L-6 0 L-9 -22z"/></g>`;
}

function bride(x: number, y: number, s: number) {
  return `<g transform="translate(${x} ${y}) scale(${s})" fill="${tone.deep}"><path d="M1 -66 Q16 -40 26 -1 L14 0 Q8 -30 -2 -56z" opacity=".75"/><circle cx="0" cy="-60" r="6.5"/><path d="M-7 -51 Q0 -54 7 -51 L9 -31 L21 0 L-21 0 L-9 -31z"/></g>`;
}

function branch(
  { r, i }: Ctx,
  [x0, y0, x1, y1, cx, cy]: number[],
  color: string,
  opacity: number,
  size: number,
  blur = false,
) {
  let s = `<path d="M${x0} ${y0} Q${cx} ${cy} ${x1} ${y1}" stroke="${color}" stroke-width="1.4" fill="none" opacity="${opacity}"/>`;
  for (let k = 0; k < 14; k++) {
    const t = 0.08 + k / 15;
    const u = 1 - t;
    const px = u * u * x0 + 2 * u * t * cx + t * t * x1;
    const py = u * u * y0 + 2 * u * t * cy + t * t * y1;
    const tx = 2 * u * (cx - x0) + 2 * t * (x1 - cx);
    const ty = 2 * u * (cy - y0) + 2 * t * (y1 - cy);
    const angle = Math.atan2(ty, tx) * 57.3;
    const side = k % 2 ? 1 : -1;
    const sz = size * (1 - t * 0.45) * (0.8 + r() * 0.4);
    s += `<ellipse cx="${f(px)}" cy="${f(py)}" rx="${f(sz)}" ry="${f(sz * 0.72)}" transform="rotate(${f(angle + side * 60)} ${f(px)} ${f(py)}) translate(${f(sz * 0.9)} 0)" fill="${color}" opacity="${f(opacity * (0.7 + r() * 0.3))}"/>`;
  }
  return blur ? `<g filter="url(#bl${i})">${s}</g>` : s;
}

function corners(ctx: Ctx) {
  const { W } = ctx;
  return (
    branch(ctx, [-10, -10, 150, 260, 30, 160], tone.deep, 0.95, 20, true) +
    branch(ctx, [W + 10, -10, W - 110, 210, W - 20, 140], tone.deep, 0.9, 17)
  );
}

const scenes: Record<SceneKind, (ctx: Ctx, who: string) => string> = {
  hills(ctx, who) {
    const { i, r, W, o } = ctx;
    let s =
      `<rect width="${W}" height="${H}" fill="url(#sk${i})"/>` +
      center(
        ctx,
        `<circle cx="${f(130 + r() * 140)}" cy="420" r="170" fill="${tone.pale}" opacity=".22" filter="url(#bb${i})"/><circle cx="200" cy="440" r="38" fill="${tone.pale}" opacity=".5" filter="url(#bl${i})"/>`,
      );
    s +=
      ridge(ctx, 460, 34, tone.sage, 0.55) +
      mist(ctx, 460, 0.28) +
      ridge(ctx, 515, 30, tone.moss, 0.8) +
      mist(ctx, 525, 0.22) +
      ridge(ctx, 580, 26, tone.mid, 1) +
      ridge(ctx, 648, 14, tone.dark, 1);
    const figure = (body: string) =>
      o
        ? `<g transform="translate(${o + (who === "f" ? -330 : 330)} 0)">${body}</g>`
        : body;
    if (who === "c")
      s += figure(
        groom(186, 652, 1.05) +
          bride(214, 652, 1.05) +
          `<path d="M195 622 Q200 626 205 622" stroke="${tone.deep}" stroke-width="2.4" fill="none"/>`,
      );
    if (who === "m") s += figure(groom(200, 654, 1.25));
    if (who === "f") s += figure(bride(200, 654, 1.25));
    if (who) s += corners(ctx);
    return wrap(ctx, s, sky(i, "#141912", "#4b5744", "#a7b29a"));
  },
  leaves(ctx) {
    const { i, r, W, o } = ctx;
    let s =
      `<rect width="${W}" height="${H}" fill="url(#sk${i})"/>` +
      center(
        ctx,
        `<circle cx="${f(100 + r() * 200)}" cy="${f(260 + r() * 200)}" r="190" fill="${tone.sage}" opacity=".3" filter="url(#bb${i})"/>`,
      );
    for (let k = 0; k < (o ? 9 : 4); k++) {
      const x0 = r() * W;
      s += branch(
        ctx,
        [x0, -20, x0 + (r() - 0.5) * 240, 300 + r() * 420, x0 + (r() - 0.5) * 200, 200],
        tone.sage,
        0.45,
        15 + r() * 8,
        k < 2,
      );
    }
    s +=
      branch(ctx, [-20, 880, 260, 420, 40, 560], tone.deep, 0.95, 24) +
      branch(ctx, [W + 20, 900, W - 190, 520, W - 20, 620], tone.dark, 0.95, 20, true);
    return wrap(ctx, s, sky(i, "#26301f", "#3c4836", "#151a13"));
  },
  path(ctx) {
    const { i, r, W, o } = ctx;
    let s =
      `<rect width="${W}" height="${H}" fill="url(#sk${i})"/>` +
      center(
        ctx,
        `<circle cx="200" cy="470" r="140" fill="${tone.pale}" opacity=".25" filter="url(#bb${i})"/>`,
      );
    s +=
      ridge(ctx, 500, 22, tone.sage, 0.5) +
      mist(ctx, 495, 0.25) +
      `<path d="M0 520 L${W} 520 L${W} ${H} L0 ${H}z" fill="${tone.mid}"/>`;
    s += center(
      ctx,
      `<path d="M196 522 C214 580 150 620 170 690 C190 760 300 800 330 ${H} L40 ${H} C90 790 120 740 150 690 C130 620 190 580 192 522z" fill="${tone.sage}" opacity=".35"/>`,
    );
    for (let k = 0; k < (o ? 480 : 160); k++) {
      const y = 530 + r() * 330;
      const x = r() * W;
      const h = 6 + (y - 520) * 0.06;
      s += `<path d="M${f(x)} ${f(y)} l${f((r() - 0.5) * 4)} ${f(-h)}" stroke="${tone.dark}" stroke-width="1.2" opacity=".7"/>`;
    }
    s += center(ctx, groom(194, 530, 0.3) + bride(202, 530, 0.3));
    return wrap(ctx, s, sky(i, "#181e16", "#4f5b48", "#9aa68c"));
  },
  window(ctx) {
    const { i, W } = ctx;
    let s =
      `<rect width="${W}" height="${H}" fill="url(#sk${i})"/>` +
      center(
        ctx,
        `<g transform="skewX(-14)"><path d="M180 130 h170 v420 h-170z" fill="${tone.pale}" opacity=".16" filter="url(#bl${i})"/><path d="M262 130 v420 M180 340 h170" stroke="${tone.dark}" stroke-width="10" opacity=".8" filter="url(#bl${i})"/></g>`,
      );
    s += center(
      ctx,
      `<g filter="url(#bl${i})">` +
        branch(ctx, [420, 90, 150, 420, 300, 140], tone.dark, 0.7, 18) +
        `</g>`,
    );
    s +=
      `<rect y="660" width="${W}" height="200" fill="${tone.deep}" opacity=".6"/>` +
      center(
        ctx,
        `<path d="M80 660 q-6 -70 10 -120 h30 q16 50 10 120z" fill="${tone.dark}"/>` +
          branch(ctx, [100, 550, 40, 380, 50, 470], tone.sage, 0.55, 12) +
          branch(ctx, [106, 550, 170, 400, 160, 480], tone.sage, 0.5, 11),
      );
    return wrap(ctx, s, sky(i, "#2a3326", "#3b4636", "#1c2219"));
  },
  arch(ctx) {
    const { i, W, o } = ctx;
    let s =
      `<rect width="${W}" height="${H}" fill="url(#sk${i})"/>` +
      center(
        ctx,
        `<circle cx="200" cy="470" r="160" fill="${tone.pale}" opacity=".28" filter="url(#bb${i})"/>`,
      );
    s +=
      ridge(ctx, 520, 26, tone.sage, 0.5) +
      mist(ctx, 520, 0.25) +
      ridge(ctx, 580, 20, tone.moss, 0.9) +
      ridge(ctx, 640, 16, tone.mid, 1);
    const a = `M${o + 60} ${H} V300 A140 140 0 0 1 ${o + 340} 300 V${H}`;
    s += `<path fill-rule="evenodd" fill="${tone.deep}" d="M0 0 H${W} V${H} H0z ${a}z"/><path d="${a}" fill="none" stroke="${tone.sage}" stroke-width="1" opacity=".5"/>`;
    s += center(
      ctx,
      branch(ctx, [120, 170, 20, 420, 40, 230], tone.dark, 0.95, 16) +
        branch(ctx, [290, 170, 380, 380, 370, 220], tone.mid, 0.9, 14, true),
    );
    return wrap(ctx, s, sky(i, "#1a2018", "#55624e", "#b3bea6"));
  },
};

/**
 * Menggambar scene dari `jenis:seed[:c|m|f]`. `uid` wajib unik per elemen
 * agar id filter/gradien SVG tidak bentrok.
 */
export function drawScene(spec: string, uid: string, wide = false) {
  const [kind, seed, who = ""] = spec.split(":");
  const draw = scenes[kind as SceneKind] ?? scenes.hills;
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

export function isScene(value: string) {
  return scenePattern.test(value);
}
