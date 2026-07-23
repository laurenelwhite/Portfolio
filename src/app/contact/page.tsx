import { Mail, MapPin } from "lucide-react";
import { ExternalLink } from "@/components/ExternalLink";
import { PageIntro } from "@/components/PageIntro";
import { ARTPRAXIS, SITE } from "@/lib/constants";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Contact",
  description:
    "Contact Lauren White for AI product, growth, PMM, product operations, and consulting conversations.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
      <PageIntro
        eyebrow="Contact"
        title="Let’s talk about AI product, growth, and systems work"
        description="Open to conversations about AI product management, growth product, product marketing, product operations, and selective consulting."
      />

      <div className="grid gap-10 py-12 lg:grid-cols-2">
        <div className="border border-border bg-paper-elevated p-6 sm:p-8">
          <h2 className="font-serif text-2xl text-ink">Email</h2>
          <p className="mt-3 text-ink-soft">
            The most direct way to reach me for roles, collaborations, or product
            conversations.
          </p>
          <a
            href={`mailto:${SITE.email}`}
            className="mt-6 inline-flex items-center gap-2 text-lg font-medium text-accent transition-colors hover:text-accent-hover"
          >
            <Mail className="size-5" aria-hidden />
            {SITE.email}
          </a>
          <p className="mt-8 flex items-start gap-2 text-sm text-muted">
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
            {SITE.location}
          </p>
        </div>

        <div className="space-y-6">
          <div className="border border-border p-6 sm:p-8">
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Elsewhere
            </h2>
            <ul className="mt-5 space-y-4">
              <li>
                <ExternalLink
                  href={SITE.github}
                  className="inline-flex items-center gap-1.5 text-ink transition-colors hover:text-accent"
                >
                  GitHub — laurenelwhite
                </ExternalLink>
              </li>
              <li>
                {SITE.linkedin ? (
                  <ExternalLink
                    href={SITE.linkedin}
                    className="inline-flex items-center gap-1.5 text-ink transition-colors hover:text-accent"
                  >
                    LinkedIn
                  </ExternalLink>
                ) : (
                  <span className="text-muted">
                    LinkedIn — placeholder until a confirmed URL is added in{" "}
                    <code className="text-xs">src/lib/constants.ts</code>
                  </span>
                )}
              </li>
              <li>
                <ExternalLink
                  href={ARTPRAXIS.url}
                  className="inline-flex items-center gap-1.5 text-ink transition-colors hover:text-accent"
                >
                  ArtPraxis — artpraxis.art
                </ExternalLink>
              </li>
            </ul>
          </div>

          <div className="border border-border bg-umber-soft/30 p-6 sm:p-8">
            <h2 className="font-serif text-xl text-ink">What I&apos;m exploring</h2>
            <p className="mt-3 text-sm text-ink-soft">
              Roles and projects where product judgment, growth systems, and AI
              orchestration meet—especially learning products, creative tools,
              and product-led experiences.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
