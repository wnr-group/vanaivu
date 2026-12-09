import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Lato, Playfair_Display } from "next/font/google";
import "./globals.css";

const lato = Lato({ subsets: ["latin"], variable: "--font-lato", display: "swap", weight: ["300", "400", "700"], style: ["normal", "italic"] });
const cormorant = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-cormorant", display: "swap", style: ["normal", "italic"] });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap", style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: { default: "VANAIVU | Contemporary Women's Fashion", template: "%s | VANAIVU" },
  description: "Contemporary women's fashion with a personal virtual fitting room. Discover, try on and style pieces that reflect you.",
};
export const viewport: Viewport = { themeColor: "#f8f2ee" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${lato.variable} ${playfair.variable} ${cormorant.variable}`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
