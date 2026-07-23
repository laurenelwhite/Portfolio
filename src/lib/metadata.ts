import type { Metadata } from "next";
import { SITE } from "./constants";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? SITE.url;

export function createMetadata({
  title,
  description,
  path = "",
  ogImage,
}: {
  title?: string;
  description?: string;
  path?: string;
  ogImage?: string;
} = {}): Metadata {
  const pageTitle = title ?? SITE.title;
  const ogTitle = title ? `${title} — ${SITE.name}` : SITE.title;
  const desc = description ?? SITE.description;
  const url = `${baseUrl}${path}`;

  return {
    title: pageTitle,
    description: desc,
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: path || "/",
    },
    openGraph: {
      title: ogTitle,
      description: desc,
      url,
      siteName: SITE.name,
      locale: "en_US",
      type: "website",
      ...(ogImage ? { images: [{ url: ogImage }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: desc,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}
