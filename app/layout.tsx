import type { Metadata } from "next";
import { Oswald, Fraunces, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lib.brew — Your Cozy Corner for Better Focus",
  description:
    "A coworking space and study hub where great coffee meets quiet pages. Hand-pulled espresso, signature waffles, and a library of books. Open daily.",
  keywords: [
    "Lib.brew",
    "coworking space",
    "study cafe",
    "library cafe",
    "Philippines",
    "specialty coffee",
  ],
  openGraph: {
    title: "Lib.brew — Your Cozy Corner for Better Focus",
    description:
      "A coworking space and study hub where great coffee meets quiet pages.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${oswald.variable} ${fraunces.variable} ${interTight.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
