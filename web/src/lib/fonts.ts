import { Playfair_Display } from "next/font/google";

/** The festive font of the first screen; the headings of the home page use it too. */
export const phrase = Playfair_Display({ subsets: ["latin", "cyrillic"], weight: "600", display: "swap", preload: false });
