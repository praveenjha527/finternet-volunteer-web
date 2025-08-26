import localFont from "next/font/local";

export const ivyPresto = localFont({
  src: [
    {
      path: "../../../public/fonts/ivy-presto.otf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-ivy-presto",
});

export const avenir = localFont({
  src: [
    {
      path: "../../../public/fonts/avenir.ttf",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-avenir",
});
