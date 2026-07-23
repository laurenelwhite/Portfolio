import Link from "next/link";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { ArtPraxisVisual } from "@/components/ArtPraxisVisual";
import { CaseStudyNav } from "@/components/CaseStudyNav";
import { ExternalLink } from "@/components/ExternalLink";
import {
  artPraxisJsonLd,
  JsonLd,
} from "@/components/JsonLd";
import { SectionHeading } from "@/components/SectionHeading";
import {
  ARTPRAXIS_FLOW,
  COMPOSITION_CONSTRAINTS,
  DEMONSTRATES,
  FOUNDER_OWNERSHIP,
  ITERATIONS,
  NEXT_PHASE,
  PRODUCT_DECISIONS,
} from "@/content/artpraxis";
import { ARTPRAXIS } from "@/lib/constants";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "ArtPraxis Case Study",
  description:
    "Case study: ArtPraxis — an AI art instructor that turns any reference image into a personalized, step-by-step painting lesson. Currently in active development.",
  path: "/work/artpraxis",
});

export default function ArtPraxisCaseStudyPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
      <JsonLd data={artPraxisJsonLd()} />

      <header className="border-b border-border pb-12 pt-10 sm:pb-16 sm:pt-14">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
          Case study · Work
        </p>
        <h1 className="mt-4 font-serif text-4xl tracking-tight text-ink sm:text-5xl lg:text-6xl">
          {ARTPRAXIS.name}
        </h1>
        <p className="mt-6 max-w-3xl text-xl text-ink-soft sm:text-2xl">
          {ARTPRAXIS.tagline}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          <p className="text-ink-soft">{ARTPRAXIS.roles}</p>
          <span className="hidden h-4 w-px bg-border sm:block" aria-hidden />
          <p className="font-medium text-umber">
            Currently in active development
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <ExternalLink
            href={ARTPRAXIS.url}
            className="inline-flex items-center gap-1.5 bg-accent px-5 py-3 text-sm font-medium text-paper-elevated transition-colors hover:bg-accent-hover"
          >
            Visit artpraxis.art
          </ExternalLink>
          <Link
            href="/contact"
            className="inline-flex items-center border border-border-strong px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Discuss this work
          </Link>
        </div>
        <div className="mt-12">
          <ArtPraxisVisual variant="hero" />
        </div>
      </header>

      <CaseStudyNav />

      <div className="space-y-20 sm:space-y-28">
        <section id="opportunity" className="scroll-mt-36">
          <SectionHeading
            eyebrow="01 · The opportunity"
            title="Tutorials teach someone else’s subject. Generators skip the lesson."
          />
          <div className="prose-portfolio mt-8 space-y-4 text-base sm:text-lg">
            <p>
              Generic art tutorials force learners to paint someone else’s
              subject. That works for technique demos—but it rarely matches the
              image someone actually wants to learn from.
            </p>
            <p>
              Image generators can produce attractive results, yet they typically
              ignore pedagogy, composition continuity, and how a painting
              develops over time. The result looks finished without teaching the
              path that got there.
            </p>
            <p>
              ArtPraxis sits between those extremes: learners bring their own
              reference, and the product builds a teachable progression around
              it.
            </p>
          </div>
        </section>

        <section id="thesis" className="scroll-mt-36">
          <SectionHeading
            eyebrow="02 · Product thesis"
            title="A lesson system, not a one-shot image"
          />
          <p className="mt-6 max-w-2xl text-ink-soft">
            ArtPraxis combines user-uploaded references with medium-aware
            instruction and a validated visual pipeline:
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              "User-uploaded references",
              "Medium-aware instruction",
              "A generated master target",
              "Progressive painting stages",
              "Composition locking",
              "Validation and retry logic",
              "Learning guidance",
              "Progress tracking",
            ].map((item) => (
              <li
                key={item}
                className="flex gap-3 border border-border bg-paper-elevated px-4 py-3 text-sm text-ink-soft"
              >
                <span
                  className="mt-1.5 size-1.5 shrink-0 rounded-full bg-accent"
                  aria-hidden
                />
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="flow" className="scroll-mt-36">
          <SectionHeading
            eyebrow="03 · Experience flow"
            title="From reference to revisitable lesson"
          />
          <ol className="mt-10 space-y-0">
            {ARTPRAXIS_FLOW.map((step, index) => (
              <li
                key={step}
                className="flex gap-4 border-l border-border py-3 pl-6 first:pt-0 last:pb-0"
              >
                <span className="relative -ml-[1.9rem] flex size-7 shrink-0 items-center justify-center rounded-full border border-border bg-paper-elevated text-xs font-semibold text-accent">
                  {index + 1}
                </span>
                <div className="pt-0.5">
                  <p className="font-medium text-ink">{step}</p>
                  {index < ARTPRAXIS_FLOW.length - 1 ? (
                    <p className="mt-1 text-xs uppercase tracking-wider text-muted">
                      then
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10">
            <ArtPraxisVisual variant="flow" />
          </div>
        </section>

        <section id="challenge" className="scroll-mt-36">
          <SectionHeading
            eyebrow="04 · Core product challenge"
            title="Preserve composition while making a painting teachable"
          />
          <p className="mt-6 max-w-2xl text-ink-soft">
            The hard problem is not generating a pretty image. It is transforming
            one reference into a teachable painting sequence while preserving:
          </p>
          <ul className="mt-8 flex flex-wrap gap-2">
            {COMPOSITION_CONSTRAINTS.map((item) => (
              <li
                key={item}
                className="border border-border-strong bg-umber-soft/40 px-3 py-1.5 text-sm text-ink-soft"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="orchestration" className="scroll-mt-36">
          <SectionHeading
            eyebrow="05 · AI orchestration"
            title="A pipeline designed for continuity and trust"
          />
          <p className="mt-6 max-w-2xl text-ink-soft">
            Generation is orchestrated as a deliberate sequence with validation
            gates—not a single prompt to finished art.
          </p>
          <div className="mt-10">
            <ArchitectureDiagram />
          </div>
        </section>

        <section id="decisions" className="scroll-mt-36">
          <SectionHeading
            eyebrow="06 · Product decisions"
            title="Choices that protect quality and user trust"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {PRODUCT_DECISIONS.map((decision) => (
              <article
                key={decision.title}
                className="border-t border-border pt-5"
              >
                <h3 className="font-serif text-xl text-ink">{decision.title}</h3>
                <p className="mt-2 text-sm text-ink-soft">{decision.detail}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="iteration" className="scroll-mt-36">
          <SectionHeading
            eyebrow="07 · Iteration story"
            title="Problems found in the product, fixed in the system"
          />
          <div className="mt-10 space-y-6">
            {ITERATIONS.map((item) => (
              <article
                key={item.problem}
                className="grid gap-4 border border-border bg-paper-elevated p-5 sm:grid-cols-2 sm:p-6"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-umber">
                    Problem
                  </p>
                  <p className="mt-2 text-ink-soft">{item.problem}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                    Response
                  </p>
                  <p className="mt-2 text-ink-soft">{item.response}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="ux" className="scroll-mt-36">
          <SectionHeading
            eyebrow="08 · UX system"
            title="An atelier interface for study and practice"
          />
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <ul className="space-y-3 text-ink-soft">
              {[
                "Study mode versus Paint mode",
                "Stage navigation across the progression",
                "Side-by-side and target/reference comparison",
                "Progressive disclosure of guidance",
                "Upload prompts for user work",
                "Generation status and loading guidance",
                "Accessible reduced-motion handling",
                "Responsive atelier layout",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
            <ArtPraxisVisual variant="atelier" />
          </div>
        </section>

        <section id="founder" className="scroll-mt-36">
          <SectionHeading
            eyebrow="09 · Founder role"
            title="Hands-on product direction across the full system"
          />
          <p className="mt-6 max-w-2xl text-ink-soft">
            Ownership spans vision through implementation coordination—product
            direction, systems design, iterative prototyping, testing, and
            AI-assisted implementation. The work is hands-on without claiming
            every line of code was written without tooling.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {FOUNDER_OWNERSHIP.map((item) => (
              <li
                key={item}
                className="border border-border bg-paper px-4 py-3 text-sm text-ink-soft"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="demonstrates" className="scroll-mt-36">
          <SectionHeading
            eyebrow="10 · What this demonstrates"
            title="Judgment at the intersection of AI, UX, and growth"
          />
          <ul className="mt-8 flex flex-wrap gap-2">
            {DEMONSTRATES.map((item) => (
              <li
                key={item}
                className="bg-accent-wash px-3 py-1.5 text-sm text-accent"
              >
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section id="next" className="scroll-mt-36">
          <SectionHeading
            eyebrow="11 · Next phase"
            title="Roadmap after the current development period"
          />
          <p className="mt-6 max-w-2xl text-ink-soft">
            These items are planned—not completed. The product remains in active
            development.
          </p>
          <ul className="mt-8 space-y-3">
            {NEXT_PHASE.map((item) => (
              <li
                key={item}
                className="flex gap-3 border-t border-border pt-3 text-ink-soft first:border-t-0 first:pt-0"
              >
                <span className="text-accent" aria-hidden>
                  →
                </span>
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <aside className="mt-20 border border-border bg-paper-elevated p-6 sm:p-8">
        <h2 className="font-serif text-2xl text-ink">
          Official product domain
        </h2>
        <p className="mt-3 text-ink-soft">
          ArtPraxis lives at{" "}
          <ExternalLink
            href={ARTPRAXIS.url}
            className="inline-flex items-center gap-1 font-medium text-accent"
          >
            artpraxis.art
          </ExternalLink>
          . The product is in active development.
        </p>
      </aside>
    </div>
  );
}
