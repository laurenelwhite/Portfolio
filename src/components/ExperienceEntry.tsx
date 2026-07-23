type ExperienceEntryProps = {
  company: string;
  title: string;
  period: string;
  context: string;
  challenge: string;
  ownership: string;
  approach: string;
  impact: string[];
  tools: string[];
};

export function ExperienceEntry({
  company,
  title,
  period,
  context,
  challenge,
  ownership,
  approach,
  impact,
  tools,
}: ExperienceEntryProps) {
  return (
    <article className="border-t border-border py-12 first:border-t-0 first:pt-0">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <h2 className="font-serif text-3xl text-ink">{company}</h2>
          <p className="mt-1 text-base text-ink-soft">{title}</p>
        </div>
        <p className="text-sm font-medium tabular-nums text-muted">{period}</p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <div className="space-y-6 prose-portfolio">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Context
            </h3>
            <p className="mt-2">{context}</p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Challenge
            </h3>
            <p className="mt-2">{challenge}</p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Ownership
            </h3>
            <p className="mt-2">{ownership}</p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Approach
            </h3>
            <p className="mt-2 text-ink-soft">{approach}</p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Impact
            </h3>
            <ul className="mt-3 space-y-2">
              {impact.map((item) => (
                <li
                  key={item}
                  className="flex gap-3 text-sm text-ink-soft sm:text-base"
                >
                  <span
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-umber"
                    aria-hidden
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              Tools
            </h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {tools.map((tool) => (
                <li
                  key={tool}
                  className="border border-border bg-paper-elevated px-2.5 py-1 text-xs text-ink-soft"
                >
                  {tool}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}
