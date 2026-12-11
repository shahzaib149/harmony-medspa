import { Cormorant_Garamond, Jost } from "next/font/google";

/** 12 Days of Christmas typefaces (approved design): Cormorant Garamond for numbers and titles, Jost for text. */
export const xmasSerif = Cormorant_Garamond({ subsets: ["latin"], weight: ["500", "600", "700"], display: "swap", variable: "--font-xmas-serif" });
export const xmasSans = Jost({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", variable: "--font-xmas-sans" });
