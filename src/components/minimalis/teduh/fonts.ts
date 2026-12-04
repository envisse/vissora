import { Amiri, Bodoni_Moda, Manrope } from "next/font/google";

const serif = Bodoni_Moda({
  weight: "400",
  style: ["normal", "italic"],
  variable: "--teduh-serif",
  preload: false,
});

const sans = Manrope({
  weight: ["300", "400", "500"],
  variable: "--teduh-sans",
  preload: false,
});

const arabic = Amiri({
  weight: "400",
  subsets: ["arabic"],
  variable: "--teduh-arabic",
  preload: false,
});

export const fontVariables = `${serif.variable} ${sans.variable} ${arabic.variable}`;

const family = (font: { style: { fontFamily: string } }) =>
  font.style.fontFamily.split(",")[0];

export const invitationFonts = [
  `400 16px ${family(serif)}`,
  `italic 400 16px ${family(serif)}`,
  ...[300, 400, 500].map((weight) => `${weight} 16px ${family(sans)}`),
  `400 16px ${family(arabic)}`,
];
