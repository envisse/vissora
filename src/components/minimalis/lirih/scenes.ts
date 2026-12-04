/**
 * Visual generatif Lirih: latar SVG bertekstur (senja, malam, bunga, kain,
 * cincin, lengkung, monogram) yang dipakai sebagai pengganti foto.
 * Hasilnya deterministik dari seed, jadi aman dirender di server dan klien.
 */

const tone = {
  deep: "#14110d",
  warm: "#8a735a",
  sand: "#c9b08e",
  ivory: "#efe6d6",
};
const W = 400;
const H = 860;

export const sceneKinds = [
  "dusk",
  "night",
  "bloom",
  "veil",
  "rings",
  "arch",
  "mono",
] as const;

type SceneKind = (typeof sceneKinds)[number];
type Random = () => number;

export const scenePattern = new RegExp(
  `^(${sceneKinds.join("|")}):\\d{1,4}(:[A-Za-z])?$`,
);

function rng(seed: number): Random {
  let state = seed;
  return () => (state = (state * 16807) % 2147483647) / 2147483647;
}

function wrap(id: string, body: string, defs = "") {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" width="100%" height="100%" aria-hidden="true" focusable="false"><defs>
    <filter id="gr${id}"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .94 0 0 0 0 .9 0 0 0 0 .84 0 0 0 .07 0"/></filter>
    <filter id="bl${id}"><feGaussianBlur stdDeviation="6"/></filter>
    <filter id="bb${id}"><feGaussianBlur stdDeviation="22"/></filter>${defs}</defs>${body}<rect width="${W}" height="${H}" filter="url(#gr${id})"/></svg>`;
}

function sky(id: string, a: string, b: string, c: string) {
  return `<linearGradient id="sk${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset=".62" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`;
}

function stars(r: Random, count: number, height: number) {
  return Array.from(
    { length: count },
    () =>
      `<circle cx="${(r() * W).toFixed(1)}" cy="${(r() * height).toFixed(1)}" r="${(r() * 1.1 + 0.2).toFixed(2)}" fill="${tone.ivory}" opacity="${(r() * 0.6 + 0.2).toFixed(2)}"/>`,
  ).join("");
}

/** Ranting baby's breath. */
function sprig(r: Random, x: number, y: number, h: number, lean: number) {
  let s = `<path d="M${x} ${y} Q${x + lean * 0.3} ${y - h * 0.6} ${x + lean} ${y - h}" stroke="${tone.sand}" stroke-width="1" fill="none" opacity=".55"/>`;
  for (let i = 0; i < 7; i++) {
    const t = 0.45 + r() * 0.55;
    const bx = x + lean * t * t;
    const by = y - h * t;
    const ex = bx + (r() - 0.5) * 70;
    const ey = by - r() * 60 - 10;
    s += `<path d="M${bx.toFixed(1)} ${by.toFixed(1)} Q${((bx + ex) / 2).toFixed(1)} ${(ey + 10).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" stroke="${tone.sand}" stroke-width=".7" fill="none" opacity=".45"/>`;
    for (let j = 0; j < 5; j++)
      s += `<circle cx="${(ex + (r() - 0.5) * 18).toFixed(1)}" cy="${(ey + (r() - 0.5) * 14).toFixed(1)}" r="${(r() * 2.6 + 1.2).toFixed(1)}" fill="${tone.ivory}" opacity="${(r() * 0.4 + 0.55).toFixed(2)}"/>`;
  }
  return s;
}

function mosque(y: number, color: string) {
  return `<g fill="${color}">
    <rect x="0" y="${y}" width="${W}" height="${H - y}"/>
    <path d="M120 ${y} v-70 a80 80 0 0 1 160 0 v70z"/>
    <path d="M200 ${y - 150} q-6 -10 0 -26 q6 16 0 26z"/><rect x="198.5" y="${y - 176}" width="3" height="30"/>
    <path d="M60 ${y} v-40 a36 36 0 0 1 72 0 v40z"/><path d="M268 ${y} v-40 a36 36 0 0 1 72 0 v40z"/>
    <rect x="28" y="${y - 210}" width="14" height="210"/><path d="M26 ${y - 210} l9 -40 l9 40z"/><rect x="24" y="${y - 160}" width="22" height="5"/>
    <rect x="358" y="${y - 210}" width="14" height="210"/><path d="M356 ${y - 210} l9 -40 l9 40z"/><rect x="354" y="${y - 160}" width="22" height="5"/></g>`;
}

const scenes: Record<
  SceneKind,
  (id: string, seed: number, letter: string) => string
> = {
  dusk(i, seed) {
    const r = rng(seed);
    return wrap(
      i,
      `<rect width="${W}" height="${H}" fill="url(#sk${i})"/>
      <circle cx="200" cy="560" r="150" fill="${tone.sand}" opacity=".35" filter="url(#bb${i})"/>
      <circle cx="200" cy="585" r="46" fill="${tone.ivory}" opacity=".55" filter="url(#bl${i})"/>
      ${stars(r, 40, 320)}${mosque(640, tone.deep)}`,
      sky(i, "#1b1712", "#5a4a3a", "#b3977a"),
    );
  },
  night(i, seed) {
    const r = rng(seed);
    return wrap(
      i,
      `<rect width="${W}" height="${H}" fill="url(#sk${i})"/>${stars(r, 140, 700)}
      <circle cx="270" cy="200" r="40" fill="${tone.ivory}" opacity=".9"/><circle cx="286" cy="190" r="38" fill="#1a1612"/>
      <circle cx="270" cy="200" r="90" fill="${tone.sand}" opacity=".12" filter="url(#bb${i})"/>`,
      sky(i, "#100e0b", "#1f1a15", "#3b3127"),
    );
  },
  bloom(i, seed) {
    const r = rng(seed);
    let s = "";
    for (let k = 0; k < 6; k++)
      s += sprig(r, 40 + r() * 320, H + 10, 380 + r() * 300, (r() - 0.5) * 160);
    return wrap(
      i,
      `<rect width="${W}" height="${H}" fill="url(#sk${i})"/><circle cx="${100 + r() * 200}" cy="300" r="160" fill="${tone.warm}" opacity=".25" filter="url(#bb${i})"/>${s}`,
      sky(i, "#1a1612", "#2a231c", "#3b3127"),
    );
  },
  veil(i, seed) {
    const r = rng(seed);
    let s = "";
    for (let k = 0; k < 9; k++) {
      const y = 120 + k * 70 + r() * 30;
      const a = (r() - 0.5) * 240;
      const end = y + (r() - 0.5) * 120;
      s += `<path d="M-40 ${y} C120 ${y + a} 260 ${y - a} 440 ${end} L440 ${H} L-40 ${H}z" fill="${tone.ivory}" opacity="${(0.03 + r() * 0.05).toFixed(3)}"/><path d="M-40 ${y} C120 ${y + a} 260 ${y - a} 440 ${end}" stroke="${tone.ivory}" stroke-width=".6" fill="none" opacity=".25"/>`;
    }
    return wrap(
      i,
      `<rect width="${W}" height="${H}" fill="url(#sk${i})"/>${s}`,
      sky(i, "#2b241c", "#4a3d30", "#1a1612"),
    );
  },
  rings(i, seed) {
    const r = rng(seed);
    return wrap(
      i,
      `<rect width="${W}" height="${H}" fill="url(#sk${i})"/>
      <circle cx="200" cy="360" r="170" fill="${tone.warm}" opacity=".22" filter="url(#bb${i})"/>
      <g fill="none" stroke-width="9"><circle cx="172" cy="360" r="62" stroke="url(#rg${i})"/><circle cx="232" cy="360" r="62" stroke="url(#rg${i})"/></g>
      <circle cx="150" cy="306" r="4" fill="${tone.ivory}"/><circle cx="150" cy="306" r="14" fill="${tone.ivory}" opacity=".3" filter="url(#bl${i})"/>${stars(r, 30, H)}`,
      sky(i, "#1a1612", "#2e261e", "#14110d") +
        `<linearGradient id="rg${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${tone.ivory}"/><stop offset=".5" stop-color="${tone.warm}"/><stop offset="1" stop-color="${tone.sand}"/></linearGradient>`,
    );
  },
  arch(i) {
    let beams = "";
    for (let k = 0; k < 3; k++) {
      const x = 110 + k * 90;
      beams += `<path d="M${x} 210 h40 L${x + 120} ${H} h-140z" fill="${tone.ivory}" opacity=".07"/><path d="M${x} 280 v-50 a20 20 0 0 1 40 0 v50z" fill="${tone.sand}" opacity=".75"/>`;
    }
    let rug = "";
    for (let k = 0; k < 6; k++)
      rug += `<rect x="${30 + k * 60}" y="${700 + (k % 2) * 8}" width="46" height="120" rx="4" fill="none" stroke="${tone.warm}" stroke-width="1" opacity=".5"/>`;
    return wrap(
      i,
      `<rect width="${W}" height="${H}" fill="url(#sk${i})"/>${beams}<rect y="660" width="${W}" height="200" fill="${tone.deep}" opacity=".55"/>${rug}`,
      sky(i, "#1d1813", "#2c241c", "#3a2f24"),
    );
  },
  mono(i, seed, letter) {
    const r = rng(seed);
    const s = sprig(r, 30, H + 10, 420, -40) + sprig(r, 370, H + 10, 460, 40);
    return wrap(
      i,
      `<rect width="${W}" height="${H}" fill="url(#sk${i})"/><circle cx="200" cy="330" r="150" fill="${tone.warm}" opacity=".25" filter="url(#bb${i})"/>
      <path d="M95 470 v-170 a105 105 0 0 1 210 0 v170z" fill="none" stroke="${tone.sand}" stroke-width="1" opacity=".55"/>
      <text x="200" y="430" text-anchor="middle" style="font-family:var(--lirih-serif),Georgia,serif" font-size="220" fill="${tone.ivory}" opacity=".9">${letter}</text>${s}`,
      sky(i, "#1a1612", "#2c241c", "#14110d"),
    );
  },
};

/**
 * Menggambar scene dari spesifikasi `jenis:seed[:huruf]`, misalnya `dusk:11`
 * atau `mono:21:R`. `uid` wajib unik per elemen agar id filter/gradien SVG
 * tidak bentrok saat scene yang sama tampil lebih dari sekali.
 */
export function drawScene(spec: string, uid: string) {
  const [kind, seed, letter = ""] = spec.split(":");
  const draw = scenes[kind as SceneKind] ?? scenes.veil;
  const id = uid.replace(/[^A-Za-z0-9_-]/g, "");
  return draw(id, Number(seed) || 7, letter.replace(/[^A-Za-z]/g, ""));
}

export function isScene(value: string) {
  return scenePattern.test(value);
}
