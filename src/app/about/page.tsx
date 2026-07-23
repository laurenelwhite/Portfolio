import Link from "next/link";
import { PageIntro } from "@/components/PageIntro";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "About",
  description:
    "Lauren White is an AI product and growth leader based in the San Francisco Bay Area, with a background spanning systems, communication, behavior, and product adoption.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
      <PageIntro
        eyebrow="About"
        title="Systems, communication, behavior, and product adoption"
        description="Based in the San Francisco Bay Area."
      />

      <div className="grid gap-12 py-12 lg:grid-cols-[1.4fr_0.8fr] lg:gap-16">
        <div className="prose-portfolio space-y-5 text-base sm:text-lg">
          <p>
            Lauren White has spent more than a decade working at the intersection
            of systems, communication, behavior, and product adoption—helping
            people move through complex tools with clarity.
          </p>
          <p>
            Her background includes government and law alongside women&apos;s,
            gender, and sexuality studies, paired with a UX Design Specialist
            certificate from General Assembly. That combination shaped a durable
            instinct: translate technical systems into experiences people can
            understand and act on.
          </p>
          <p>
            Across nonprofit operations, consumer creative tools at Adobe, and
            healthcare professional growth at GoodRx, the throughline has been
            the same—find the behavioral leverage point, design the path, and
            operationalize what works.
          </p>
          <p>
            Today her focus is AI products, learning systems, and product-led
            growth. ArtPraxis is the clearest expression of that shift: building
            an AI product end-to-end with product judgment, UX direction, and
            orchestration discipline.
          </p>
        </div>

        <aside className="h-fit border border-border bg-paper-elevated p-6 sm:p-7">
          <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
            Focus areas
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-ink-soft">
            <li>AI Product Management</li>
            <li>Growth Product Management</li>
            <li>Product Marketing</li>
            <li>AI Product Design</li>
            <li>Technical Program Management</li>
            <li>Product Operations / Growth Systems</li>
            <li>Founder / product builder</li>
          </ul>
          <div className="mt-8 border-t border-border pt-6">
            <p className="text-sm text-muted">Next</p>
            <Link
              href="/contact"
              className="mt-2 inline-block font-medium text-accent transition-colors hover:text-accent-hover"
            >
              Start a conversation →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
