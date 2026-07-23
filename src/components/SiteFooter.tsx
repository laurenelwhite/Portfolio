import { ARTPRAXIS, SITE } from "@/lib/constants";
import { ExternalLink } from "./ExternalLink";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border bg-paper-elevated/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.2fr_1fr]">
        <div>
          <p className="font-serif text-2xl text-ink">{SITE.name}</p>
          <p className="mt-2 text-sm text-muted">{SITE.location}</p>
          <p className="mt-6 text-sm text-ink-soft">
            AI product, growth, and systems leadership—building experiences
            people understand, adopt, and return to.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              Connect
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-ink-soft transition-colors hover:text-accent"
                >
                  {SITE.email}
                </a>
              </li>
              {SITE.linkedin ? (
                <li>
                  <ExternalLink
                    href={SITE.linkedin}
                    className="inline-flex items-center gap-1 text-ink-soft transition-colors hover:text-accent"
                  >
                    LinkedIn
                  </ExternalLink>
                </li>
              ) : (
                <li className="text-muted">LinkedIn — link forthcoming</li>
              )}
              <li>
                <ExternalLink
                  href={SITE.github}
                  className="inline-flex items-center gap-1 text-ink-soft transition-colors hover:text-accent"
                >
                  GitHub
                </ExternalLink>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
              Product
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <ExternalLink
                  href={ARTPRAXIS.url}
                  className="inline-flex items-center gap-1 text-ink-soft transition-colors hover:text-accent"
                >
                  ArtPraxis
                </ExternalLink>
              </li>
              <li>
                <a
                  href="/work/artpraxis"
                  className="text-ink-soft transition-colors hover:text-accent"
                >
                  Case study
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {year} {SITE.name}
          </p>
          <p>Built for product, growth, and AI roles</p>
        </div>
      </div>
    </footer>
  );
}
