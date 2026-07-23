import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ExternalLink } from "./ExternalLink";

type ProjectCardProps = {
  name: string;
  statement: string;
  role: string;
  status: string;
  href: string;
  externalUrl: string;
};

export function ProjectCard({
  name,
  statement,
  role,
  status,
  href,
  externalUrl,
}: ProjectCardProps) {
  return (
    <article className="overflow-hidden border border-border bg-paper-elevated shadow-[var(--shadow-soft)]">
      <div className="atelier-placeholder relative aspect-[16/9] border-b border-border">
        {/* Replace with /public/images/artpraxis/hero.png when screenshots are ready */}
        <div className="absolute inset-0 flex flex-col justify-between p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <span className="rounded-sm bg-paper-elevated/90 px-2.5 py-1 text-xs font-medium uppercase tracking-wider text-umber">
              Flagship product
            </span>
            <span className="rounded-sm bg-ink/80 px-2.5 py-1 text-xs font-medium text-paper-elevated">
              {status}
            </span>
          </div>
          <div>
            <p className="font-serif text-3xl text-ink sm:text-4xl">{name}</p>
            <p className="mt-2 max-w-lg text-sm text-ink-soft sm:text-base">
              Reference → master target → progressive lesson
            </p>
          </div>
        </div>
        <div
          className="pointer-events-none absolute inset-x-8 bottom-0 top-1/3 opacity-40"
          aria-hidden
        >
          <div className="absolute left-[8%] top-[10%] h-[55%] w-[28%] border border-umber/30 bg-paper-elevated/40" />
          <div className="absolute left-[38%] top-[18%] h-[48%] w-[24%] border border-accent/25 bg-accent-wash/50" />
          <div className="absolute right-[10%] top-[8%] h-[58%] w-[26%] border border-ink/15 bg-paper-deep/50" />
        </div>
      </div>

      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.4fr_auto] lg:items-end">
        <div>
          <h3 className="font-serif text-2xl text-ink sm:text-3xl">{name}</h3>
          <p className="mt-3 max-w-2xl text-ink-soft">{statement}</p>
          <p className="mt-4 text-sm text-muted">{role}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <Link
            href={href}
            className="inline-flex items-center justify-center gap-2 bg-accent px-5 py-3 text-sm font-medium text-paper-elevated transition-colors hover:bg-accent-hover"
          >
            Read case study
            <ArrowRight className="size-4" aria-hidden />
          </Link>
          <ExternalLink
            href={externalUrl}
            className="inline-flex items-center justify-center gap-1.5 border border-border-strong px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Visit {name}
          </ExternalLink>
        </div>
      </div>
    </article>
  );
}
