import type { Metadata } from "next";
import { Playfair_Display, Inter, Caveat } from "next/font/google";
import Cursor from "@/components/Cursor";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Meidelline Surya — Full-Stack & AI Engineer",
  description:
    "Full-stack and AI engineer who builds AI features end to end and measures whether they actually help. Computing and Software Systems graduate, University of Melbourne.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${caveat.variable}`}
    >
      <body className="bg-warm-white text-ink antialiased overflow-x-hidden">
        <Cursor />
        {children}
      </body>
    </html>
  );
}
