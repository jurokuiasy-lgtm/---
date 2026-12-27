import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Көркөм Чатыр — кровля и стройматериалы",
    template: "%s · Көркөм Чатыр",
  },
  description:
    "Интернет-магазин кровли и строительных материалов в 7 странах. Калькулятор кровли, доставка длинномером, цены «Профи» для прорабов.",
};

export const viewport: Viewport = {
  themeColor: "#0F1F4B",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" className={`${inter.variable} ${manrope.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
