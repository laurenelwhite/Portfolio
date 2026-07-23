import { ExperienceEntry } from "@/components/ExperienceEntry";
import { PageIntro } from "@/components/PageIntro";
import { CAREER_ARC, EXPERIENCE_ROLES } from "@/content/experience";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Experience",
  description:
    "Career narrative: systems implementation, lifecycle automation, product-led growth at Adobe and GoodRx, and AI product building with ArtPraxis.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 sm:px-8">
      <PageIntro
        eyebrow="Experience"
        title="From systems implementation to AI product building"
        description="A decade-plus arc across CRM platforms, lifecycle growth, and product-led activation—now applied to building AI products end-to-end."
      />

      <section className="py-14 sm:py-16" aria-labelledby="career-arc">
        <h2 id="career-arc" className="sr-only">
          Career progression
        </h2>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CAREER_ARC.map((stage, index) => (
            <li
              key={stage.label}
              className="relative border border-border bg-paper-elevated p-5"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-3 font-serif text-xl text-ink">{stage.label}</h3>
              <p className="mt-2 text-sm text-muted">{stage.detail}</p>
              {index < CAREER_ARC.length - 1 ? (
                <span
                  className="absolute -right-2 top-1/2 hidden translate-x-1/2 -translate-y-1/2 text-border-strong lg:block"
                  aria-hidden
                >
                  →
                </span>
              ) : null}
            </li>
          ))}
        </ol>
      </section>

      <section aria-label="Roles">
        {EXPERIENCE_ROLES.map((role) => (
          <ExperienceEntry key={role.company} {...role} />
        ))}
      </section>
    </div>
  );
}
