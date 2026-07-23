import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-center px-5 py-20 sm:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
        404
      </p>
      <h1 className="mt-4 max-w-xl font-serif text-4xl text-ink sm:text-5xl">
        This page is outside the composition.
      </h1>
      <p className="mt-5 max-w-lg text-lg text-ink-soft">
        The route you requested doesn&apos;t exist. Head back to the portfolio
        or open the ArtPraxis case study.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link
          href="/"
          className="inline-flex items-center bg-accent px-5 py-3 text-sm font-medium text-paper-elevated transition-colors hover:bg-accent-hover"
        >
          Back home
        </Link>
        <Link
          href="/work/artpraxis"
          className="inline-flex items-center border border-border-strong px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
        >
          ArtPraxis case study
        </Link>
      </div>
    </div>
  );
}
