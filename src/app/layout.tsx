import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import {
  JsonLd,
  personJsonLd,
  websiteJsonLd,
} from "@/components/JsonLd";
import { createMetadata } from "@/lib/metadata";
import "./globals.css";

const sourceSans = Source_Sans_3({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  ...createMetadata(),
  title: {
    default: "Lauren White — AI Product, Growth & Product Strategy",
    template: "%s — Lauren White",
  },
  authors: [{ name: "Lauren White" }],
  creator: "Lauren White",
  keywords: [
    "AI Product Manager",
    "Growth Product Manager",
    "Product Marketing",
    "ArtPraxis",
    "Lauren White",
    "Product Strategy",
    "Lifecycle Growth",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${sourceSans.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans text-ink">
        <JsonLd data={[personJsonLd(), websiteJsonLd()]} />
        <a
          href="#main"
          className="sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:inline-block focus:h-auto focus:w-auto focus:overflow-visible focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:text-paper-elevated focus:outline-none"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
