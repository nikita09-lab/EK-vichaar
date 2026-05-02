import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import BreakingTicker from "@/components/layout/BreakingTicker";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Ek Vicharr — Digital Journalism with Traditional Gravity",
    template: "%s | Ek Vicharr",
  },
  description:
    "Ek Vicharr delivers rapid, reliable bilingual (Marathi/Hindi) news for a multi-generational audience. Politics, Sports, Entertainment, and more.",
  keywords: ["Ek Vicharr", "Marathi news", "Hindi news", "India news portal"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="hi" className={`${inter.variable} h-full`}>
      <head>
        {/* Google Fonts for Noto Sans Devanagari */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;600;700&family=Inter:wght@400;600;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#fff8f7] text-zinc-900 antialiased">
        <BreakingTicker />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
