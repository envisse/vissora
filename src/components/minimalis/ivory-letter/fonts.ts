import localFont from "next/font/local";

const serif = localFont({
  src: [
    {
      path: "../../../../public/templates/ivory-letter/fonts/cormorant-400.ttf",
      weight: "400",
    },
    {
      path: "../../../../public/templates/ivory-letter/fonts/cormorant-500.ttf",
      weight: "500",
    },
    {
      path: "../../../../public/templates/ivory-letter/fonts/cormorant-600.ttf",
      weight: "600",
    },
    {
      path: "../../../../public/templates/ivory-letter/fonts/cormorant-400-italic.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "../../../../public/templates/ivory-letter/fonts/cormorant-500-italic.ttf",
      weight: "500",
      style: "italic",
    },
  ],
  variable: "--ivory-serif",
  preload: false,
});

const sans = localFont({
  src: [
    {
      path: "../../../../public/templates/ivory-letter/fonts/dm-sans-400.ttf",
      weight: "400",
    },
    {
      path: "../../../../public/templates/ivory-letter/fonts/dm-sans-500.ttf",
      weight: "500",
    },
    {
      path: "../../../../public/templates/ivory-letter/fonts/dm-sans-600.ttf",
      weight: "600",
    },
    {
      path: "../../../../public/templates/ivory-letter/fonts/dm-sans-700.ttf",
      weight: "700",
    },
  ],
  variable: "--ivory-sans",
  preload: false,
});

export const fontVariables = `${serif.variable} ${sans.variable}`;

const serifFamily = serif.style.fontFamily.split(",")[0];
const sansFamily = sans.style.fontFamily.split(",")[0];

export const invitationFonts = [
  ...[400, 500, 600].map((weight) => `${weight} 16px ${serifFamily}`),
  ...[400, 500].map((weight) => `italic ${weight} 16px ${serifFamily}`),
  ...[400, 500, 600, 700].map((weight) => `${weight} 16px ${sansFamily}`),
];
