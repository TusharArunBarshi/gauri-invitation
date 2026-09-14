import type { Metadata } from "next";
import { Noto_Serif_Devanagari, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

const serifDevanagari = Noto_Serif_Devanagari({
  variable: "--font-devanagari-serif",
  subsets: ["devanagari"],
  display: "swap",
});

const sansDevanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari-sans",
  subsets: ["devanagari"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "गौरी आगमन सोहळा",
  description: "गौरी आगमनाचे मंगल निमंत्रण",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mr">
      <body
        className={`${serifDevanagari.variable} ${sansDevanagari.variable}`}
      >
        {children}
      </body>
    </html>
  );
}