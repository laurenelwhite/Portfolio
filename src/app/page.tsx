import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/FadeIn";
import { ImpactMetric } from "@/components/ImpactMetric";
import { ProcessSteps } from "@/components/ProcessSteps";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { HOW_I_WORK, SELECTED_IMPACT } from "@/content/impact";
import { ARTPRAXIS, SITE } from "@/lib/constants";
import { createMetadata } from "@/lib/metadata";

export const metadata = {
  ...createMetadata({
    path: "/",
  }),
  title: {
    absolute: SITE.title,
  },
};

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute inset-0 texture-grid opacity-40" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-14 sm:px-8 sm:pb-24 sm:pt-20">
          <FadeIn>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              AI Product · Growth · Product Strategy
            </p>
            <h1 className="mt-6 max-w-4xl font-serif text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.65rem]">
              I turn complex systems into products people understand, adopt, and
              return to.
            </h1>
            <p className="mt-7 max-w-2xl text-lg text-ink-soft sm:text-xl">
              Product strategy, lifecycle and growth systems, UX thinking, AI
              orchestration, experimentation, and hands-on execution—applied to
              learning products and product-led growth.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                href="/work/artpraxis"
                className="inline-flex items-center gap-2 bg-accent px-5 py-3 text-sm font-medium text-paper-elevated transition-colors hover:bg-accent-hover"
              >
                View ArtPraxis case study
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <Link
                href="/experience"
                className="inline-flex items-center border border-border-strong bg-paper-elevated/80 px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                Explore experience
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <FadeIn>
          <SectionHeading
            eyebrow="Featured work"
            title="ArtPraxis"
            description="An evolving platform for art educators—combining real photographic references, customizable lesson planning, and physical art practice."
          />
          <div className="mt-10">
            <ProjectCard
              name={ARTPRAXIS.name}
              statement={ARTPRAXIS.tagline}
              role={ARTPRAXIS.roles}
              status={ARTPRAXIS.status}
              href="/work/artpraxis"
              externalUrl={ARTPRAXIS.url}
            />
          </div>
        </FadeIn>
      </section>

      <section className="border-y border-border bg-paper-elevated/50">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <FadeIn>
            <SectionHeading
              eyebrow="Selected impact"
              title="Grounded results from growth and systems work"
              description="Activation, migration, and operational scale—measured where it mattered."
            />
            <div className="mt-12 grid gap-10 lg:grid-cols-3">
              {SELECTED_IMPACT.map((item) => (
                <ImpactMetric
                  key={item.company}
                  company={item.company}
                  product={item.product}
                  points={item.points}
                />
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <FadeIn>
          <SectionHeading
            eyebrow="How I work"
            title="A repeatable approach to product and growth problems"
            description="Understand the system, find leverage, design the experience, instrument the result, and operationalize what works."
          />
          <div className="mt-12">
            <ProcessSteps steps={HOW_I_WORK} />
          </div>
        </FadeIn>
      </section>

      <section className="border-t border-border bg-midnight text-paper-elevated">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:py-20">
          <div className="max-w-xl">
            <h2 className="font-serif text-3xl sm:text-4xl">
              Bringing clarity to ambitious ideas.
            </h2>
            <p className="mt-4 text-paper-deep/90">
              Open to AI product, growth, PMM, product operations, and consulting
              conversations.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 self-start border border-paper-deep/40 px-5 py-3 text-sm font-medium transition-colors hover:bg-paper-elevated hover:text-ink"
          >
            Get in touch
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>
    </div>
  );
}
