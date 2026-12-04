import { Amiri, Cormorant_Garamond, Jost } from "next/font/google";

const serif = Cormorant_Garamond({
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--lirih-serif",
  preload: false,
});

const sans = Jost({
  weight: ["300", "400", "500"],
  variable: "--lirih-sans",
  preload: false,
});

const arabic = Amiri({
  weight: "400",
  subsets: ["arabic"],
  variable: "--lirih-arabic",
  preload: false,
});

export const fontVariables = `${serif.variable} ${sans.variable} ${arabic.variable}`;

const serifFamily = serif.style.fontFamily.split(",")[0];
const sansFamily = sans.style.fontFamily.split(",")[0];
const arabicFamily = arabic.style.fontFamily.split(",")[0];

export const invitationFonts = [
  ...[400, 500].map((weight) => `${weight} 16px ${serifFamily}`),
  `italic 400 16px ${serifFamily}`,
  ...[300, 400, 500].map((weight) => `${weight} 16px ${sansFamily}`),
  `400 16px ${arabicFamily}`,
];
