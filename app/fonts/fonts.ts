// app/fonts.ts
import { Funnel_Display, Funnel_Sans, Caveat } from "next/font/google";

export const funnelDisplay = Funnel_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

export const funnelSans = Funnel_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

// Accento "handwritten" (la nota tipo appunto a mano nella hero)
export const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-hand",
  display: "swap",
});
