import { Amiri, Outfit, Playfair_Display } from "next/font/google";

const display = Playfair_Display({
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--cakrawala-display",
  preload: false,
});

const sans = Outfit({
  weight: ["300", "400", "500"],
  variable: "--cakrawala-sans",
  preload: false,
});

const arabic = Amiri({
  weight: "400",
  subsets: ["arabic"],
  variable: "--cakrawala-arabic",
  preload: false,
});

export const fontVariables = `${display.variable} ${sans.variable} ${arabic.variable}`;

const family = (font: { style: { fontFamily: string } }) =>
  font.style.fontFamily.split(",")[0];

export const invitationFonts = [
  `400 16px ${family(display)}`,
  `italic 400 16px ${family(display)}`,
  ...[300, 400, 500].map((weight) => `${weight} 16px ${family(sans)}`),
  `400 16px ${family(arabic)}`,
];
