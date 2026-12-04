import { Instrument_Sans } from "next/font/google";

const sans = Instrument_Sans({
  variable: "--jeda-sans",
  preload: false,
});

export const fontVariables = sans.variable;

const sansFamily = sans.style.fontFamily.split(",")[0];

export const invitationFonts = [400, 500, 600].map(
  (weight) => `${weight} 16px ${sansFamily}`,
);
