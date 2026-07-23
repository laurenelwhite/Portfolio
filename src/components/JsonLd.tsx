import { ARTPRAXIS, SITE } from "@/lib/constants";

type JsonLdProps = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    url: SITE.url,
    email: SITE.email,
    jobTitle: "AI Product & Growth Leader",
    address: {
      "@type": "PostalAddress",
      addressLocality: "San Francisco Bay Area",
      addressCountry: "US",
    },
    sameAs: [SITE.github, ARTPRAXIS.url].filter(Boolean),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${SITE.name} Portfolio`,
    url: SITE.url,
    description: SITE.description,
    author: {
      "@type": "Person",
      name: SITE.name,
    },
  };
}

export function artPraxisJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: ARTPRAXIS.name,
    url: ARTPRAXIS.url,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web",
    description: ARTPRAXIS.tagline,
    creator: {
      "@type": "Person",
      name: SITE.name,
    },
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InDevelopment",
    },
  };
}
