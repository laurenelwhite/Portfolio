type ImpactMetricProps = {
  company: string;
  product?: string;
  points: string[];
};

export function ImpactMetric({ company, product, points }: ImpactMetricProps) {
  return (
    <article className="border-t border-border pt-8 first:border-t-0 first:pt-0 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-8 first:sm:border-l-0 first:sm:pl-0">
      <h3 className="font-serif text-2xl text-ink">{company}</h3>
      {product ? (
        <p className="mt-1 text-sm font-medium text-accent">{product}</p>
      ) : null}
      <ul className="mt-5 space-y-3">
        {points.map((point) => (
          <li key={point} className="flex gap-3 text-sm text-ink-soft sm:text-base">
            <span
              className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
              aria-hidden
            />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
